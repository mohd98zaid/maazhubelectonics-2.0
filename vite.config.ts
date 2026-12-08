import path from 'node:path';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, type Plugin } from 'vite';
import { siteMeta } from './src/lib/siteMeta.ts';

function siteMetaHtmlPlugin(): Plugin {
  return {
    name: 'site-meta-html',
    transformIndexHtml(html) {
      return html
        .replaceAll('%SITE_TITLE%', `${siteMeta.name} — ${siteMeta.tagline}`)
        .replaceAll('%SITE_DESCRIPTION%', siteMeta.description)
        .replaceAll('%SITE_KEYWORDS%', siteMeta.keywords)
        .replaceAll('%SITE_URL%', siteMeta.siteUrl)
        .replaceAll('%SITE_PHONE%', siteMeta.landlineTel)
        .replaceAll('%SITE_STREET_ADDRESS%', siteMeta.streetAddress);
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss(), siteMetaHtmlPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
});
