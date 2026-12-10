import fs from 'node:fs';
import path from 'node:path';

const ROOT_DIR = path.resolve(import.meta.dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const SITE_ORIGIN = 'https://maazhubelectronics.com';

function fail(errors) {
  console.error('\nSEO validation failed:');
  for (const err of errors) {
    console.error(`  [ERROR] ${err}`);
  }
  process.exit(1);
}

function resolveDistFileForUrlPath(urlPath) {
  if (urlPath === '/') return path.join(DIST_DIR, 'index.html');
  return path.join(DIST_DIR, urlPath.replace(/^\//, ''), 'index.html');
}

function getTagAttr(html, regex) {
  const m = html.match(regex);
  return m?.[1] ?? null;
}

function collectHtmlFiles(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const results = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectHtmlFiles(full));
    } else if (entry.name.endsWith('.html')) {
      results.push(full);
    }
  }
  return results;
}

const errors = [];

// 1. Validate products catalog JSON directly
const products = JSON.parse(
  fs.readFileSync(path.join(ROOT_DIR, 'src/data/products.json'), 'utf-8'),
);
const seenSlugs = new Set();
const seenIds = new Set();

for (const product of products) {
  if (!product.slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(product.slug)) {
    errors.push(`Invalid slug "${product.slug}" on product "${product.id}"`);
  }
  if (seenSlugs.has(product.slug)) {
    errors.push(`Duplicate slug "${product.slug}"`);
  }
  if (seenIds.has(product.id)) {
    errors.push(`Duplicate product id "${product.id}"`);
  }
  seenSlugs.add(product.slug);
  seenIds.add(product.id);

  if (product.published !== false) {
    const prodFile = resolveDistFileForUrlPath(`/products/${product.slug}`);
    if (!fs.existsSync(prodFile)) {
      errors.push(`Missing prerendered HTML for product /products/${product.slug}`);
    }
    const localImg = product.images?.[0];
    if (!localImg || !localImg.startsWith('/images/')) {
      errors.push(`Product "${product.slug}" image is not localized under /images/: ${localImg}`);
    } else {
      const distImg = path.join(DIST_DIR, localImg.replace(/^\//, ''));
      if (!fs.existsSync(distImg)) {
        errors.push(`Missing built product image asset: ${localImg}`);
      }
    }
  }
}

// 2. Validate sitemap.xml
const sitemapPath = path.join(DIST_DIR, 'sitemap.xml');
if (!fs.existsSync(sitemapPath)) {
  errors.push('Missing dist/sitemap.xml');
} else {
  const sitemapXml = fs.readFileSync(sitemapPath, 'utf-8');
  const locMatches = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  if (locMatches.length < 30) {
    errors.push(`Expected >= 30 URLs in sitemap.xml, found ${locMatches.length}`);
  }
  const seenLocs = new Set();
  for (const loc of locMatches) {
    if (loc.includes('#')) errors.push(`Sitemap URL contains fragment: ${loc}`);
    if (loc.includes('/iamadmin') || loc.includes('/admin') || loc.includes('/404')) {
      errors.push(`Non-indexable URL leaked into sitemap: ${loc}`);
    }
    if (!loc.startsWith(SITE_ORIGIN)) {
      errors.push(`Sitemap URL does not match canonical domain: ${loc}`);
    }
    if (seenLocs.has(loc)) errors.push(`Duplicate URL in sitemap: ${loc}`);
    seenLocs.add(loc);

    const pathname = loc.slice(SITE_ORIGIN.length) || '/';
    const fileOnDisk = resolveDistFileForUrlPath(pathname);
    if (!fs.existsSync(fileOnDisk)) {
      errors.push(`Sitemap URL has no prerendered HTML on disk: ${loc}`);
    }
  }
}

// 3. Validate all generated HTML files
const seenTitles = new Map();
const htmlFiles = collectHtmlFiles(DIST_DIR);

for (const filePath of htmlFiles) {
  const relPath = '/' + path.relative(DIST_DIR, filePath).replace(/\\/g, '/');
  const routePath =
    relPath === '/index.html'
      ? '/'
      : relPath === '/404.html'
        ? '/404'
        : relPath.replace(/\/index\.html$/, '');
  const html = fs.readFileSync(filePath, 'utf-8');

  if (/%SITE_[A-Z_]+%/.test(html)) {
    errors.push(`Unreplaced template placeholder in ${relPath}`);
  }
  if (html.includes('<div id="root"></div>')) {
    errors.push(`Empty root container (not prerendered) in ${relPath}`);
  }

  const title = getTagAttr(html, /<title>([^<]+)<\/title>/i);
  const desc = getTagAttr(html, /<meta\s+name="description"\s+content="([^"]*)"/i);
  const canonical = getTagAttr(html, /<link\s+rel="canonical"\s+href="([^"]*)"/i);
  const robots = getTagAttr(html, /<meta\s+name="robots"\s+content="([^"]*)"/i);
  const h1Match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);

  if (!title || title.trim().length < 5) {
    errors.push(`Missing or empty <title> in ${routePath}`);
  }
  if (!desc || desc.trim().length < 25) {
    errors.push(`Missing or too short meta description in ${routePath}`);
  }
  if (!h1Match) {
    errors.push(`Missing <h1> heading in ${routePath}`);
  }

  if (routePath === '/iamadmin' || routePath === '/404') {
    if (!robots || !robots.includes('noindex')) {
      errors.push(`Expected noindex robots meta on ${routePath}, found "${robots}"`);
    }
  } else {
    const expectedCanonical =
      routePath === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${routePath}`;
    if (canonical !== expectedCanonical) {
      errors.push(
        `Incorrect canonical in ${routePath}: expected "${expectedCanonical}", found "${canonical}"`,
      );
    }
    if (!robots || robots.includes('noindex')) {
      errors.push(`Indexable page ${routePath} carries noindex: "${robots}"`);
    }
    if (title) {
      if (seenTitles.has(title)) {
        errors.push(`Duplicate title "${title}" on ${routePath} and ${seenTitles.get(title)}`);
      }
      seenTitles.set(title, routePath);
    }
  }

  // Validate JSON-LD scripts inside head & ensure no fake zero Offer prices
  const jsonLdMatches = [
    ...html.matchAll(
      /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi,
    ),
  ];
  for (const m of jsonLdMatches) {
    try {
      const parsed = JSON.parse(m[1]);
      const serialized = JSON.stringify(parsed);
      if (/"price"\s*:\s*"?0"?\b/i.test(serialized)) {
        errors.push(`Fake zero price emitted in JSON-LD on ${routePath}`);
      }
      if (/"@type"\s*:\s*"Offer"/i.test(serialized) && !/"price"/i.test(serialized)) {
        errors.push(`Incomplete Offer without price in JSON-LD on ${routePath}`);
      }
      if (
        /"@type"\s*:\s*"ElectronicsStore"/i.test(serialized) &&
        /"aggregateRating"/i.test(serialized)
      ) {
        errors.push(`Self-serving aggregateRating on ElectronicsStore on ${routePath}`);
      }
    } catch (e) {
      errors.push(`Invalid JSON-LD on ${routePath}: ${e.message}`);
    }
  }
}

// 4. Validate robots.txt & Netlify _redirects
const robotsTxt = fs.readFileSync(path.join(DIST_DIR, 'robots.txt'), 'utf-8');
if (!robotsTxt.includes('Sitemap: https://maazhubelectronics.com/sitemap.xml')) {
  errors.push('dist/robots.txt missing canonical Sitemap directive');
}
const redirectsPath = path.join(DIST_DIR, '_redirects');
if (!fs.existsSync(redirectsPath)) {
  errors.push('Missing dist/_redirects');
} else {
  const redirects = fs.readFileSync(redirectsPath, 'utf-8');
  if (!redirects.includes('/* /404.html 404')) {
    errors.push('dist/_redirects missing genuine HTTP 404 fallback');
  }
  for (const p of products) {
    if (!redirects.includes(`/products/${p.id} /products/${p.slug} 301`)) {
      errors.push(`Missing 301 legacy redirect for /products/${p.id}`);
    }
  }
}

const htaccessPath = path.join(DIST_DIR, '.htaccess');
if (!fs.existsSync(htaccessPath)) {
  errors.push('Missing dist/.htaccess for Apache / GoDaddy hosting');
} else {
  const htaccess = fs.readFileSync(htaccessPath, 'utf-8');
  if (!htaccess.includes('ErrorDocument 404 /404.html')) {
    errors.push('dist/.htaccess missing genuine HTTP 404 ErrorDocument');
  }
  if (!htaccess.includes('RewriteRule ^cart/?$ /products [R=301,L]')) {
    errors.push('dist/.htaccess missing /cart 301 rule');
  }
}

if (errors.length > 0) {
  fail(errors);
}

console.log(
  `SEO validation passed: ${htmlFiles.length} prerendered HTML files, ${products.length} products, unique titles/canonicals, valid JSON-LD, valid sitemap.xml, and 301/404 rules verified.`,
);
