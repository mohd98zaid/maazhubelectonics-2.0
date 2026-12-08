# Technical SEO Audit Baseline - Maaz Hub Electronics Trading LLC

**Domain:** `https://maazhubelectonics.com`  
**Repository:** `maazhubelectonics-2.0` (Vite + React + TypeScript + Tailwind CSS + Netlify)  
**Audit Date:** 2026-12-08  
**Business Model:** UAE & GCC electronics supplier (cameras, lenses, gaming hardware, audio, and accessories) using WhatsApp quotes, `Price on request`, and `Product on demand`.

---

## Executive Summary

Inspected the complete codebase (`index.html`, `vite.config.ts`, `netlify.toml`, `src/App.tsx`, `src/main.tsx`, `src/components/common/PageMeta.tsx`, `src/pages/*`, `src/data/*`, `src/lib/*`, `public/robots.txt`, `public/sitemap.xml`, and `package.json`) before architecture upgrades.

Ten critical/high-impact technical SEO deficiencies were verified in the baseline repository that prevented search engines and AI search systems from independently indexing products, brands, categories, UAE/GCC landing pages, and Arabic equivalents.

---

## Verified Findings

| # | Severity | Issue | Verified Evidence in Baseline | Resolution Plan |
|---|---|---|---|---|
| 1 | **Critical** | Hash-based URL routing (`HashRouter`) | `src/App.tsx:L18` uses `<HashRouter>`, producing URLs such as `/#/products/mh-cam-dji-pocket4` whose fragment identifiers are ignored by search crawlers. | Migrate to `BrowserRouter` (`StaticRouter` during SSG) with clean slug URLs (`/products/<slug>`, `/brands/<slug>`, `/categories/<slug>`) plus legacy redirect maps and client hash migration. |
| 2 | **Critical** | Pure Client-Side Rendering (CSR) HTML shell | `dist/index.html` ships only `<div id="root"></div>` and JS bundles. Non-JS or timeout-limited crawlers see identical empty body HTML on all URLs. | Implement build-time static prerendering (`vite build --ssr src/entry-server.tsx` + Node SSG script) generating full HTML with `<h1>`, body content, links, meta tags, and JSON-LD for every public route. |
| 3 | **Critical** | Canonical tag locked to homepage | `index.html:L7` sets `<link rel="canonical" href="%SITE_URL%/" />` statically, and `src/components/common/PageMeta.tsx` never updates `link[rel="canonical"]` on navigation. | Create centralized `src/lib/seo/canonical.ts` and update `PageMeta` + SSR HTML output so every route emits its exact self-referencing canonical URL and reciprocal `hreflang` links. |
| 4 | **Critical** | Sitemap uses hash URLs & omits products, brands, and categories | `public/sitemap.xml` lists only 7 hardcoded `#/...` URLs and excludes all 31 products, brands, categories, guides, regional pages, and Arabic pages. | Generate `dist/sitemap.xml` dynamically during build from verified indexable routes in `src/lib/seo/routes.ts` and exclude `/admin`, queries, legacy redirects, and 404 routes. |
| 5 | **High** | Soft HTTP 404 responses for unknown URLs | `netlify.toml:L8-L11` rewrites `/*` to `/index.html` with `status = 200`, turning unknown paths into soft 404s. | Prerender static `dist/<route>/index.html` for every valid route and `dist/404.html` (`noindex, nofollow`), then configure Netlify fallback `/* -> /404.html` with `status = 404` plus `301` legacy product redirects. |
| 6 | **High** | Invalid `Offer` schema & self-serving `aggregateRating` | `index.html:L64-L69` places self-serving `aggregateRating` on `LocalBusiness`/`Organization`; `src/pages/ProductDetailPage.tsx:L101-L112` emits `Offer` with `priceCurrency: 'AED'` and no `price`. | Remove self-serving business `aggregateRating`, omit commercial `Offer` when pricing is `Price on request` (avoiding fake zero prices), and emit accurate `Product`, `Brand`, `CollectionPage`, `ItemList`, `Article`, `BreadcrumbList`, and `LocalBusiness` JSON-LD. |
| 7 | **High** | No dedicated brand, category, regional, guide, or Arabic landing pages | `src/pages/BrandsPage.tsx` and `src/pages/ProductsPage.tsx` use query strings/local state only, leaving brand/category/UAE-GCC/Arabic queries unserved as dedicated indexable pages. | Build dedicated SSR/static landing templates for eligible brands (`/brands/:slug`), non-empty categories (`/categories/:slug`), `/dubai` & `/uae-gcc`, buying guides (`/guides/:slug`), and RTL Arabic pages (`/ar/...`). |
| 8 | **Medium** | External hotlinked product images (`f.nooncdn.com`) | All 31 items in `src/data/products.json` reference external third-party image URLs without descriptive filenames or verified image sitemaps/dimensions. | Localize all 31 images into `/public/images/products/<slug>.webp` (optimized WebP), record dimensions, enforce descriptive `alt` tags, lazy-load below-the-fold images, and prioritize the LCP hero image. |
| 9 | **Medium** | Browser-only catalog edits (`localStorage`) | `src/lib/productService.ts` writes admin changes only to `maazhub_seller_products_v1` in browser `localStorage`, invisible to search bots and other visitors. | Add a shared catalog repository module supporting env-configured Supabase REST API reads/writes alongside Git-backed JSON export workflow (`src/data/products.json`), plus documented publication hooks that trigger build/sitemap regeneration. |
| 10 | **Low** | No automated SEO validation gate in build/CI | `package.json` runs `oxlint` and `vite build` only; broken canonicals, duplicate slugs, missing `<h1>`, fake prices, or soft 404s are not tested automatically. | Add `npm run seo:validate` and `npm run test:seo` into `package.json` and `netlify.toml` build pipeline so failed SEO invariants block deployment. |

---

## Architecture Principles Enforced

1. **Preserve Design & Funnel:** Keep the exact dark theme tokens (`#0B0B0B`, `#151515`, `#C6F135`), typography, `Est. 2013` lockup, WhatsApp quotation flow (`+971 55 634 7555`), Deira landline `(04) 553 8510`, office address (`Al Ain Ahlia Insurance Building, Office 403, Deira, Dubai, UAE`), `info@maazhubelectonics.com`, `Price on request`, and `Product on demand`.
2. **Factual Integrity Only:** Never fabricate SKU/GTIN numbers, numeric prices, third-party partnership claims, or fake customer reviews.
3. **Strict Anti-Thin / Anti-Doorway Rules:** Only publish brand and category pages backed by real catalog items; keep regional pages genuinely distinct (`Dubai/Deira Pickup & Same-Day Courier` vs `UAE & GCC Regional Logistics & Trade Quoting`); publish only complete RTL Arabic routes with reciprocal `hreflang`.
