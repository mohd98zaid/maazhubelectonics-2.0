# Google Search Console, GA4, Bing & Google Business Setup Guide

All external webmaster integrations are pre-wired in code using Vite environment variables (zero credentials hardcoded in Git). Configure these tokens in **Netlify > Site configuration > Environment variables** when connecting live accounts:

## 1. Environment Variables to Configure

| Variable | Where to Get It | Purpose |
|---|---|---|
| `VITE_GA_MEASUREMENT_ID` | Google Analytics 4 > Admin > Data Streams (`G-XXXXXXXXXX`) | Enables `src/lib/analytics.ts` tracking (`view_product`, `whatsapp_click`, `request_quote`, `contact_form_submit`, `search_product`) |
| `VITE_GSC_VERIFICATION` | Google Search Console > Ownership Verification (HTML meta tag `content`) | Injects `<meta name="google-site-verification" ...>` cleanly via `PageMeta` |
| `VITE_BING_VERIFICATION` | Bing Webmaster Tools > Meta Tag Verification (`content`) | Injects `<meta name="msvalidate.01" ...>` cleanly via `PageMeta` |
| `VITE_ADMIN_PASSCODE` | Owner chosen strong passphrase | Replaces local default passcode for `/admin` |
| `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY` | Optional Supabase Project Settings > API | Enables live shared catalog sync in `src/lib/catalogRepository.ts` |

## 2. Google Search Console Submission

1. Add property `https://maazhubelectonics.com` (prefer **Domain property** via DNS TXT verification on your registrar, or URL prefix using `VITE_GSC_VERIFICATION`).
2. Ensure DNS / Netlify redirects `https://www.maazhubelectonics.com/*` -> `https://maazhubelectonics.com/:splat` (`301`).
3. Open **Sitemaps** -> submit `https://maazhubelectonics.com/sitemap.xml`.
4. Use **URL Inspection > Test Live URL** on:
   - `https://maazhubelectonics.com/`
   - `https://maazhubelectonics.com/products/sony-alpha-7-iv`
   - `https://maazhubelectonics.com/ar/products/sony-alpha-7-iv`
   - `https://maazhubelectonics.com/brands/sony`
   - `https://maazhubelectonics.com/dubai`

## 3. Google Business Profile (Local Deira SEO)

Keep NAP details identical everywhere:
- **Business Name:** Maaz Hub Electronics Trading LLC
- **Address:** Al Ain Ahlia Insurance Building, Office 403, Deira, Dubai, UAE
- **Primary Phone:** `+971 4 553 8510` / `(04) 553 8510`
- **Website:** `https://maazhubelectonics.com/`
- **Primary Category:** Electronics store / Camera store
- **Hours:** Mon - Sat, 10:00 AM - 8:00 PM GST

## 4. Bing Webmaster Tools

Import verified properties directly from Google Search Console or set `VITE_BING_VERIFICATION` and submit `https://maazhubelectonics.com/sitemap.xml`.
