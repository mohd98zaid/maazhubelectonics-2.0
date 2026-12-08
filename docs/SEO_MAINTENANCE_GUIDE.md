# SEO Maintenance & Publishing Guide - Maaz Hub Electronics

## Adding or Updating Products

### Option A: Git-Backed Static Publication (Default, Zero External Cost)
1. Open `/admin`, unlock, add or edit products, upload `.webp`/`.jpg` product photos, verify slug/model number, and click **Export Products** (`products.json`).
2. Save new optimized `.webp` images under `public/images/products/<slug>.webp` when adding new SKUs permanently.
3. Replace `src/data/products.json` and run:
   ```bash
   npm run lint
   npm run build
   npm run test:seo
   ```
4. Every published product automatically receives a prerendered `/products/<slug>` and `/ar/products/<slug>` HTML page, JSON-LD `Product` schema, image sitemap discovery, and entry in `sitemap.xml`.

### Option B: Shared Database Publication (Optional Supabase)
1. Provision a `products` table matching `Product` in `src/types/store.ts` (`id`, `slug`, `name`, `brand`, `category`, `description`, `shortSpecs`, `modelNumber`, `sku`, `gtin`, `images`, `stockStatus`, `warranty`, `published`, `updatedAt`).
2. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in Netlify environment variables and configure a Netlify Build Hook triggered by Supabase Database Webhooks on `products` publish events so static HTML & `sitemap.xml` rebuild automatically.

## Monthly Technical SEO Checklist

- [ ] Run `npm run lint && npm run build && npm run test:seo` cleanly (`0` errors).
- [ ] Review Google Search Console **Indexing > Pages** for any `404` or `Excluded by noindex` anomalies.
- [ ] Verify `/sitemap.xml` processed URL count matches live published catalog + brands + categories + guides.
- [ ] Check broken image requests and mobile usability in Chrome DevTools / Lighthouse.
- [ ] Audit stock status (`In Stock`, `Pre Order`, `Out of Stock`) across active SKUs before high-season UAE/GCC campaigns.
