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
        .replaceAll('%SITE_TITLE%', `${siteMeta.name} - ${siteMeta.tagline}`)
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
  build: {
    rolldownOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined;
          if (id.includes('lucide-react')) return 'vendor-icons';
          if (id.includes('react-router')) return 'vendor-router';
          if (id.includes('radix-ui')) return 'vendor-radix';
          if (id.includes('react-dom') || id.includes('/react/')) {
            return 'vendor-react';
          }
          return 'vendor-misc';
        },
      },
    },
  },
});
