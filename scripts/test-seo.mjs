import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';

const ROOT_DIR = path.resolve(import.meta.dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');

function parseRedirects(filePath) {
  const lines = fs.readFileSync(filePath, 'utf-8').split(/\r?\n/);
  const rules = [];
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const parts = line.split(/\s+/);
    if (parts.length >= 3) {
      rules.push({ from: parts[0], to: parts[1], status: Number(parts[2]) });
    }
  }
  return rules;
}

function getContentType(filePath) {
  if (filePath.endsWith('.html')) return 'text/html; charset=utf-8';
  if (filePath.endsWith('.js')) return 'application/javascript; charset=utf-8';
  if (filePath.endsWith('.css')) return 'text/css; charset=utf-8';
  if (filePath.endsWith('.xml')) return 'application/xml; charset=utf-8';
  if (filePath.endsWith('.txt')) return 'text/plain; charset=utf-8';
  if (filePath.endsWith('.webp')) return 'image/webp';
  if (filePath.endsWith('.jpg')) return 'image/jpeg';
  if (filePath.endsWith('.svg')) return 'image/svg+xml';
  return 'application/octet-stream';
}

function startStaticServer() {
  const redirects = parseRedirects(path.join(DIST_DIR, '_redirects'));
  const server = http.createServer((req, res) => {
    const reqUrl = new URL(req.url ?? '/', 'http://localhost');
    const pathname = decodeURIComponent(reqUrl.pathname);

    // 1. Direct static asset or prerendered directory/index.html
    const candidateFile =
      pathname === '/'
        ? path.join(DIST_DIR, 'index.html')
        : path.join(DIST_DIR, pathname.replace(/^\//, ''));
    const dirIndexFile = path.join(candidateFile, 'index.html');

    if (fs.existsSync(candidateFile) && fs.statSync(candidateFile).isFile()) {
      res.writeHead(200, { 'Content-Type': getContentType(candidateFile) });
      fs.createReadStream(candidateFile).pipe(res);
      return;
    }
    if (fs.existsSync(dirIndexFile) && fs.statSync(dirIndexFile).isFile()) {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      fs.createReadStream(dirIndexFile).pipe(res);
      return;
    }

    // 2. Explicit 301 redirect rules (including Netlify-style /* splats)
    for (const rule of redirects) {
      if (rule.from === '/*') continue;
      if (rule.from === pathname) {
        res.writeHead(rule.status, { Location: rule.to });
        res.end();
        return;
      }
      if (rule.from.endsWith('/*')) {
        const prefix = rule.from.slice(0, -1); // keeps trailing '/'
        if (pathname.startsWith(prefix)) {
          const splat = pathname.slice(prefix.length);
          const target = rule.to.replace(':splat', splat);
          res.writeHead(rule.status, { Location: target });
          res.end();
          return;
        }
      }
    }

    // 3. Genuine 404 fallback
    const notFoundFile = path.join(DIST_DIR, '404.html');
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    fs.createReadStream(notFoundFile).pipe(res);
  });

  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, baseUrl: `http://127.0.0.1:${addr.port}` });
    });
  });
}

async function runTests() {
  const { server, baseUrl } = await startStaticServer();
  const failures = [];
  let passed = 0;

  async function expectHttp(pathname, expectedStatus, bodyChecks = []) {
    const res = await fetch(`${baseUrl}${pathname}`, { redirect: 'manual' });
    if (res.status !== expectedStatus) {
      failures.push(`${pathname}: expected HTTP ${expectedStatus}, got ${res.status}`);
      return null;
    }
    const text = await res.text();
    for (const check of bodyChecks) {
      if (!check.test(text)) {
        failures.push(`${pathname}: failed content check ${check}`);
      }
    }
    passed += 1;
    return { res, text };
  }

  try {
    // Indexable English pages -> HTTP 200 + real SSR HTML content (no loading skeletons, Arabic hidden while disabled)
    const homeResInit = await expectHttp('/', 200, [
      /<h1[^>]*>/i,
      /<link rel="canonical" href="https:\/\/maazhubelectronics\.com\/"/i,
      /\/products\/sony-alpha-7-iv/,
    ]);
    if (homeResInit?.text.includes('aria-label="Loading products"')) {
      failures.push('/: expected SSR Featured Equipment cards instead of Loading products skeleton');
    } else {
      passed += 1;
    }

    const catalogRes = await expectHttp('/products', 200, [
      /<article\b/i,
      /\/products\/sony-alpha-7-iv/,
    ]);
    if (catalogRes?.text.includes('aria-label="Loading products"')) {
      failures.push('/products: expected SSR product cards instead of Loading products skeleton');
    } else {
      passed += 1;
    }
    await expectHttp('/products/sony-alpha-7-iv', 200, [
      /<title>Sony Alpha 7 IV.* \| Maaz Hub<\/title>/i,
      /Sony Alpha 7 IV Full-Frame Mirrorless Camera/i,
      /<link rel="canonical" href="https:\/\/maazhubelectronics\.com\/products\/sony-alpha-7-iv"/i,
    ]);
    await expectHttp('/brands/sony', 200, [/Sony Equipment in Dubai/i]);
    await expectHttp('/categories/cameras', 200, [/Cameras in Dubai/i]);
    await expectHttp('/dubai', 200, [/Deira, Dubai/i]);
    await expectHttp('/uae-gcc', 200, [/UAE &amp; GCC Electronics Supply/i]);
    await expectHttp('/guides/best-mirrorless-cameras-uae', 200, [/"@type":"Article"/i]);
    await expectHttp('/service', 200, [
      /After-Sales/i,
      /<link rel="canonical" href="https:\/\/maazhubelectronics\.com\/service"/i,
    ]);

    // Arabic switcher button & footer link removed from public HTML, and /ar routes redirect 301 -> English
    const homeResForAr = await expectHttp('/', 200);
    if (homeResForAr) {
      if (homeResForAr.text.includes('العربية')) {
        failures.push('/: expected Arabic button/link to be hidden, found العربية in HTML');
      }
      if (homeResForAr.text.includes('hreflang="ar-AE"')) {
        failures.push('/: expected hreflang="ar-AE" to be hidden while Arabic is disabled');
      }
      passed += 2;
    }

    const arHomeRedirect = await expectHttp('/ar', 301);
    if (arHomeRedirect && arHomeRedirect.res.headers.get('location') !== '/') {
      failures.push(`/ar redirect mismatch: ${arHomeRedirect.res.headers.get('location')}`);
    }
    const arProdRedirect = await expectHttp('/ar/products/sony-alpha-7-iv', 301);
    if (
      arProdRedirect &&
      arProdRedirect.res.headers.get('location') !== '/products/sony-alpha-7-iv'
    ) {
      failures.push(
        `/ar/products/sony-alpha-7-iv redirect mismatch: ${arProdRedirect.res.headers.get('location')}`,
      );
    }

    // Legacy 301 redirects
    const legacyProd = await expectHttp('/products/mh-cam-sony-a7iv', 301);
    if (
      legacyProd &&
      legacyProd.res.headers.get('location') !== '/products/sony-alpha-7-iv'
    ) {
      failures.push(
        `Legacy redirect location mismatch: ${legacyProd.res.headers.get('location')}`,
      );
    }
    const legacyCart = await expectHttp('/cart', 301);
    if (legacyCart && legacyCart.res.headers.get('location') !== '/products') {
      failures.push(`Legacy /cart redirect mismatch`);
    }

    // Genuine HTTP 404 (not soft 200)
    await expectHttp('/non-existent-route-seo-test', 404, [
      /<meta name="robots" content="noindex, nofollow"/i,
    ]);

    // Old /admin path returns 404, while hidden /iamadmin stays non-indexable
    await expectHttp('/admin', 404, [
      /<meta name="robots" content="noindex, nofollow"/i,
    ]);
    await expectHttp('/iamadmin', 200, [
      /<meta name="robots" content="noindex, nofollow"/i,
    ]);

    // Sitemap & robots.txt
    const sitemapRes = await expectHttp('/sitemap.xml', 200, [
      /https:\/\/maazhubelectronics\.com\/products\/sony-alpha-7-iv/,
    ]);
    if (sitemapRes) {
      if (/https:\/\/maazhubelectronics\.com\/ar\b/.test(sitemapRes.text)) {
        failures.push('/sitemap.xml: expected zero /ar URLs while Arabic is hidden');
      } else {
        passed += 1;
      }
      const locs = [...sitemapRes.text.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
      for (const loc of locs) {
        const p = loc.replace('https://maazhubelectronics.com', '') || '/';
        await expectHttp(p, 200);
      }
    }

    await expectHttp('/robots.txt', 200, [
      /Sitemap: https:\/\/maazhubelectronics\.com\/sitemap\.xml/,
    ]);

    // Verify internal anchor links extracted from key pages resolve without 404
    const homeRes = await fetch(`${baseUrl}/`);
    const homeHtml = await homeRes.text();
    const internalHrefs = [
      ...new Set(
        [...homeHtml.matchAll(/<a[^>]+href="(\/[^"#?]*)/g)].map((m) => m[1]),
      ),
    ];
    for (const href of internalHrefs) {
      const res = await fetch(`${baseUrl}${href}`, { redirect: 'manual' });
      if (res.status !== 200 && res.status !== 301) {
        failures.push(`Broken internal link from /: ${href} returned HTTP ${res.status}`);
      } else {
        passed += 1;
      }
    }
  } finally {
    server.close();
  }

  if (failures.length > 0) {
    console.error('\nSEO HTTP & Routing Tests Failed:');
    for (const f of failures) console.error(`  [FAIL] ${f}`);
    process.exit(1);
  }

  console.log(`SEO HTTP & routing test suite passed: ${passed} assertions passed.`);
}

await runTests();
