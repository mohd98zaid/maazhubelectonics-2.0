import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppRoutes } from '@/AppRoutes';
import { ToastProvider } from '@/components/common';
import baseProductsData from '@/data/products.json';
import {
  generateSitemapXml,
  getAllPrerenderPaths,
  getIndexableRoutes,
  LEGACY_PRODUCT_ID_TO_SLUG,
  SEO_CONFIG,
  SeoCollectorContext,
  type CapturedSeoHead,
  validateCatalogForSeo,
} from '@/lib/seo';
import { AdminPage } from '@/pages/AdminPage';
import type { Product } from '@/types/store';

export interface PrerenderResult {
  appHtml: string;
  head: CapturedSeoHead | null;
}

export function renderRoute(urlPath: string): PrerenderResult {
  let capturedHead: CapturedSeoHead | null = null;
  const appHtml = renderToString(
    <StrictMode>
      <SeoCollectorContext.Provider
        value={{
          onCollect: (head) => {
            capturedHead = head;
          },
        }}
      >
        <ToastProvider>
          <StaticRouter location={urlPath}>
            <AppRoutes adminElement={<AdminPage />} />
          </StaticRouter>
        </ToastProvider>
      </SeoCollectorContext.Provider>
    </StrictMode>,
  );
  return { appHtml, head: capturedHead };
}

export const seoBuildContext = {
  config: SEO_CONFIG,
  products: baseProductsData as Product[],
  getAllPrerenderPaths: () => getAllPrerenderPaths(),
  getIndexableRoutes: () => getIndexableRoutes(),
  generateSitemapXml: () => generateSitemapXml(),
  validateCatalog: () => validateCatalogForSeo(baseProductsData as Product[]),
  legacyProductMap: LEGACY_PRODUCT_ID_TO_SLUG,
};
