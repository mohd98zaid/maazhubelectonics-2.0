# SEO Architecture - Maaz Hub Electronics Trading LLC

**Canonical Domain:** `https://maazhubelectonics.com`  
**Stack:** React 19 + TypeScript + Vite 8 (Client + SSR Bundle) + Tailwind CSS + Netlify Static Hosting

---

## High-Level Pipeline

```text
src/data/{products.json, brands.ts, brandDetails.ts, categories.ts, guides.ts, regions.ts}
        |
        v
src/lib/seo/ (config, slug, canonical, metadata, structuredData, routes, sitemap, validation)
        |
        +---> Client Runtime (BrowserRouter + hydrateRoot + dynamic PageMeta)
        |
        +---> Build Pipeline (npm run build)
                1. tsc -b && vite build                -> dist/assets/* (vendor-split JS/CSS)
                2. vite build --ssr src/entry-server   -> dist-server/entry-server.js
                3. node scripts/prerender.mjs          -> 160 static dist/*/index.html + 404.html
                                                       -> dist/sitemap.xml & public/sitemap.xml
                                                       -> dist/_redirects (301 legacy + 404 fallback)
                4. node scripts/validate-seo.mjs       -> Fails build on any broken SEO invariant
```

## Centralized SEO Engine (`src/lib/seo/`)

| Module | Responsibility |
|---|---|
| `config.ts` | Canonical business NAP (`Al Ain Ahlia Insurance Building, Office 403, Deira, Dubai, UAE`), UAE/GCC `areaServed`, analytics & webmaster verification env vars, non-indexable prefixes |
| `slug.ts` | Lowercase alphanumeric slug generation (`getProductSlug`, `getBrandSlug`, `getCategorySlug`) + deterministic `LEGACY_PRODUCT_ID_TO_SLUG` mapping |
| `canonical.ts` | Trailing-slash normalization, self-referencing `buildCanonicalUrl`, EN/AR route conversion, and reciprocal `hreflang` generator (`en-AE`, `ar-AE`, `x-default`) |
| `collector.ts` | React context bridge collecting resolved `<PageMeta>` head payloads during Node `renderToString` SSR prerendering |
| `metadata.ts` | Route metadata generators (`buildHomeMeta`, `buildProductMeta`, `buildBrandMeta`, `buildCategoryMeta`, `buildRegionMeta`, `buildGuideMeta`, `buildStaticPageMeta`) |
| `structuredData.ts` | Schema.org JSON-LD builders (`Organization`, `ElectronicsStore`, `WebSite`, `ItemPage` + `Product`, `CollectionPage` + `ItemList`, `Brand`, `Article`, `FAQPage`, `BreadcrumbList`, `ContactPage`) |
| `routes.ts` | Discovers all indexable EN & AR routes plus `/admin` and `/404` for prerendering |
| `sitemap.ts` | Generates `sitemap.xml` with `lastmod`, `changefreq`, `priority`, and `<xhtml:link rel="alternate" hreflang=...>` |
| `validation.ts` | Validates slug uniqueness, local image paths, minimum content length, and absence of external hotlinks |

## Routing & HTTP Status Strategy (`dist/_redirects` + `netlify.toml`)

1. Every indexable English & Arabic URL (`158` indexable routes) has a physical `dist/<path>/index.html` served directly by Netlify with HTTP `200`.
2. Legacy non-hash product URLs (`/products/mh-cam-sony-a7iv`) and retired cart paths (`/cart`, `/checkout`) return permanent HTTP `301` redirects in `dist/_redirects`.
3. Legacy hash fragments (`/#/products/...`) redirect cleanly client-side via `LegacyHashMigrator` in `src/App.tsx`.
4. Unmatched public URLs fall through to `/* /404.html 404`, returning a genuine HTTP `404` status and `<meta name="robots" content="noindex, nofollow" />`.
5. `/admin` is prerendered with `noindex, nofollow` and excluded from `sitemap.xml`.
