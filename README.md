# Maaz Hub Electronics Trading LLC (v2.0)

Simple B2B electronics & imaging hardware showcase for **Maaz Hub Electronics Trading LLC** (Dubai, UAE).

## Key Features
- Corporate brand header & identity (**Maaz Hub Electronics Trading LLC**)
- **About Us** overview & 3-step Quality Assurance workflow (`Direct Sourcing`, `Serial & Optics Verification`, `Sealed B2B Logistics`)
- Clean product catalog & Quick View multi-image slider (`Price on request` — zero public prices or checkout cart clutter)
- Direct WhatsApp quotation & 24-hour Wholesale RFQ form

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Vercel Deployment

Configured with `base: '/'` in `vite.config.ts` and SPA rewrite rules in `vercel.json`:

```bash
npm run lint
npm run build
```

Deploy directly on [Vercel](https://vercel.com/) with framework preset **Vite**, build command `npm run build`, and output directory `dist`.
