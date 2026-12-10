import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT_DIR = path.resolve(import.meta.dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const SSR_DIR = path.join(ROOT_DIR, 'dist-server');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');

function escapeHtmlAttr(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function escapeHtmlText(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function escapeScriptJson(jsonStr) {
  return jsonStr.replaceAll('<', '\\u003c');
}

function buildHtmlDocument(template, appHtml, head) {
  let html = template;

  if (head) {
    html = html.replace(
      /<html[^>]*>/i,
      `<html lang="${escapeHtmlAttr(head.lang)}" dir="${escapeHtmlAttr(head.dir)}" class="dark">`,
    );
    html = html.replace(
      /<title>[\s\S]*?<\/title>/i,
      `<title>${escapeHtmlText(head.title)}</title>`,
    );
    html = html.replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="description" content="${escapeHtmlAttr(head.description)}" />`,
    );
    html = html.replace(
      /<meta\s+name="keywords"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="keywords" content="${escapeHtmlAttr(head.keywords)}" />`,
    );
    html = html.replace(
      /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="robots" content="${escapeHtmlAttr(head.robots)}" />`,
    );
    html = html.replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
      `<link rel="canonical" href="${escapeHtmlAttr(head.canonical)}" />`,
    );
    html = html.replace(
      /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:type" content="${escapeHtmlAttr(head.ogType)}" />`,
    );
    html = html.replace(
      /<meta\s+property="og:locale"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:locale" content="${escapeHtmlAttr(head.ogLocale)}" />`,
    );
    html = html.replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:title" content="${escapeHtmlAttr(head.title)}" />`,
    );
    html = html.replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:description" content="${escapeHtmlAttr(head.description)}" />`,
    );
    html = html.replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:url" content="${escapeHtmlAttr(head.canonical)}" />`,
    );
    html = html.replace(
      /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:image" content="${escapeHtmlAttr(head.ogImage)}" />`,
    );
    html = html.replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:title" content="${escapeHtmlAttr(head.title)}" />`,
    );
    html = html.replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:description" content="${escapeHtmlAttr(head.description)}" />`,
    );
    html = html.replace(
      /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:image" content="${escapeHtmlAttr(head.ogImage)}" />`,
    );

    const alternateTags = (head.alternates ?? [])
      .map(
        (alt) =>
          `    <link rel="alternate" hreflang="${escapeHtmlAttr(alt.hreflang)}" href="${escapeHtmlAttr(alt.href)}" />`,
      )
      .join('\n');

    if (alternateTags) {
      html = html.replace(
        /(<link\s+rel="canonical"[^>]*>)/i,
        `$1\n${alternateTags}`,
      );
    }

    if (head.jsonLd) {
      html = html.replace(
        /<script\s+id="route-seo-jsonld"\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
        `<script id="route-seo-jsonld" type="application/ld+json">${escapeScriptJson(head.jsonLd)}</script>`,
      );
    } else {
      html = html.replace(
        /<script\s+id="route-seo-jsonld"\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
        '',
      );
    }
  }

  return html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
}

async function run() {
  const serverEntry = pathToFileURL(path.join(SSR_DIR, 'entry-server.js')).href;
  const { renderRoute, seoBuildContext } = await import(serverEntry);

  const catalogValidation = seoBuildContext.validateCatalog();
  if (!catalogValidation.valid) {
    console.error('Catalog SEO validation failed before prerender:');
    for (const err of catalogValidation.errors) {
      console.error('  -', err);
    }
    process.exit(1);
  }

  const template = fs.readFileSync(path.join(DIST_DIR, 'index.html'), 'utf-8');
  const routePaths = seoBuildContext.getAllPrerenderPaths();

  for (const routePath of routePaths) {
    const { appHtml, head } = renderRoute(routePath);
    const fullHtml = buildHtmlDocument(template, appHtml, head);

    if (routePath === '/') {
      fs.writeFileSync(path.join(DIST_DIR, 'index.html'), fullHtml, 'utf-8');
    } else if (routePath === '/404') {
      fs.writeFileSync(path.join(DIST_DIR, '404.html'), fullHtml, 'utf-8');
    } else {
      const targetDir = path.join(DIST_DIR, routePath.replace(/^\//, ''));
      fs.mkdirSync(targetDir, { recursive: true });
      fs.writeFileSync(path.join(targetDir, 'index.html'), fullHtml, 'utf-8');
    }
  }

  // Generate XML sitemap into dist/sitemap.xml & public/sitemap.xml
  const sitemapXml = seoBuildContext.generateSitemapXml();
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');
  fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');

  const arEnabled = Boolean(seoBuildContext.config?.enableArabicRoutes);

  // Generate Netlify _redirects with 301 legacy migrations + genuine 404 fallback
  const redirectLines = [
    '# Permanent 301 legacy product ID redirects',
    ...Object.entries(seoBuildContext.legacyProductMap).flatMap(([id, slug]) =>
      arEnabled
        ? [
            `/products/${id} /products/${slug} 301`,
            `/ar/products/${id} /ar/products/${slug} 301`,
          ]
        : [
            `/products/${id} /products/${slug} 301`,
            `/ar/products/${id} /products/${slug} 301`,
          ],
    ),
    ...(!arEnabled
      ? [
          '',
          '# Redirect Arabic routes to English while Arabic version is hidden',
          '/ar / 301',
          '/ar/* /:splat 301',
        ]
      : []),
    '',
    '# Legacy retired cart/checkout routes',
    '/cart /products 301',
    '/checkout /products 301',
    '',
    '# Genuine HTTP 404 for unknown routes (static prerendered files above still serve 200)',
    '/* /404.html 404',
    '',
  ];
  fs.writeFileSync(path.join(DIST_DIR, '_redirects'), redirectLines.join('\n'), 'utf-8');

  // Generate GoDaddy / Apache .htaccess matching Netlify redirects, headers, and genuine 404
  const htaccessLines = [
    '# GoDaddy / Apache static SEO configuration for Maaz Hub Electronics Trading LLC',
    'Options -Indexes',
    'DirectoryIndex index.html',
    'DirectorySlash Off',
    'ErrorDocument 404 /404.html',
    '',
    '<IfModule mod_rewrite.c>',
    '  RewriteEngine On',
    '',
    '  # Force HTTPS and non-www canonical host (skip localhost)',
    '  RewriteCond %{HTTP_HOST} !^localhost [NC]',
    '  RewriteCond %{HTTP_HOST} !^127\\.0\\.0\\.1 [NC]',
    '  RewriteCond %{HTTPS} !=on [OR]',
    '  RewriteCond %{HTTP_HOST} ^www\\. [NC]',
    '  RewriteRule ^ https://maazhubelectronics.com%{REQUEST_URI} [R=301,L]',
    '',
    '  # Legacy product ID 301 redirects',
    ...Object.entries(seoBuildContext.legacyProductMap).flatMap(([id, slug]) =>
      arEnabled
        ? [
            `  RewriteRule ^products/${id}/?$ /products/${slug} [R=301,L]`,
            `  RewriteRule ^ar/products/${id}/?$ /ar/products/${slug} [R=301,L]`,
          ]
        : [
            `  RewriteRule ^products/${id}/?$ /products/${slug} [R=301,L]`,
            `  RewriteRule ^ar/products/${id}/?$ /products/${slug} [R=301,L]`,
          ],
    ),
    ...(!arEnabled
      ? [
          '',
          '  # Redirect Arabic routes to English while Arabic localization is hidden',
          '  RewriteRule ^ar/?$ / [R=301,L]',
          '  RewriteRule ^ar/(.*)$ /$1 [R=301,L]',
        ]
      : []),
    '',
    '  # Legacy retired cart/checkout routes',
    '  RewriteRule ^cart/?$ /products [R=301,L]',
    '  RewriteRule ^checkout/?$ /products [R=301,L]',
    '',
    '  # Serve prerendered directory/index.html cleanly without trailing-slash redirect',
    '  RewriteCond %{REQUEST_FILENAME} -d',
    '  RewriteCond %{REQUEST_FILENAME}/index.html -f',
    '  RewriteRule ^(.+?)/?$ $1/index.html [L]',
    '</IfModule>',
    '',
    '<IfModule mod_headers.c>',
    '  Header always set X-Content-Type-Options "nosniff"',
    '  Header always set X-Frame-Options "DENY"',
    '  Header always set Referrer-Policy "strict-origin-when-cross-origin"',
    '  Header always set Permissions-Policy "camera=(), microphone=(), geolocation=()"',
    '',
    '  <FilesMatch "\\.(js|css|woff2)$">',
    '    Header set Cache-Control "public, max-age=31536000, immutable"',
    '  </FilesMatch>',
    '  <FilesMatch "\\.(webp|png|jpg|jpeg|svg)$">',
    '    Header set Cache-Control "public, max-age=604800"',
    '  </FilesMatch>',
    '</IfModule>',
    '',
  ];
  fs.writeFileSync(path.join(DIST_DIR, '.htaccess'), htaccessLines.join('\n'), 'utf-8');

  // Clean up temporary SSR bundle artifacts
  fs.rmSync(SSR_DIR, { recursive: true, force: true });

  console.log(
    `Prerendered ${routePaths.length} static routes, generated sitemap.xml, and built Netlify _redirects.`,
  );
}

await run();
