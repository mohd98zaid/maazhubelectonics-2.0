import baseProductsData from '@/data/products.json';
import type { Product } from '@/types/store';
import { buildCanonicalUrl, getHreflangLinks } from './canonical';
import { getIndexableRoutes } from './routes';

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

export function generateSitemapXml(
  catalogProducts: Product[] = baseProductsData as Product[],
): string {
  const routes = getIndexableRoutes(catalogProducts);
  const urlBlocks = routes.map((route) => {
    const loc = buildCanonicalUrl(route.path);
    const alternates = route.includeArabicAlternate
      ? getHreflangLinks(route.path, true)
      : [];
    const altXml = alternates
      .map(
        (alt) =>
          `    <xhtml:link rel="alternate" hreflang="${alt.hreflang}" href="${escapeXml(alt.href)}" />`,
      )
      .join('\n');

    return [
      '  <url>',
      `    <loc>${escapeXml(loc)}</loc>`,
      `    <lastmod>${escapeXml(route.lastmod)}</lastmod>`,
      `    <changefreq>${route.changefreq}</changefreq>`,
      `    <priority>${route.priority}</priority>`,
      altXml,
      '  </url>',
    ]
      .filter(Boolean)
      .join('\n');
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urlBlocks,
    '</urlset>',
    '',
  ].join('\n');
}
