import { SEO_CONFIG } from './config';
import { getEligibleBrands } from '@/data/brandDetails';
import { CATEGORY_DEFINITIONS, getCategoryProducts } from '@/data/categories';
import { BUYING_GUIDES } from '@/data/guides';
import baseProductsData from '@/data/products.json';
import { ADMIN_PATH } from '@/lib/site';
import type { Product } from '@/types/store';
import { getProductSlug } from './slug';

export interface IndexableRouteEntry {
  path: string;
  changefreq: 'daily' | 'weekly' | 'monthly' | 'yearly';
  priority: string;
  lastmod: string;
  includeArabicAlternate: boolean;
  kind:
    | 'home'
    | 'catalog'
    | 'static'
    | 'product'
    | 'brand'
    | 'category'
    | 'region'
    | 'guide'
    | 'arabic';
}

const DEFAULT_LASTMOD = '2026-12-08';

export function getIndexableRoutes(
  catalogProducts: Product[] = baseProductsData as Product[],
): IndexableRouteEntry[] {
  const publishedProducts = catalogProducts.filter(
    (item) => item.published !== false,
  );
  const eligibleBrands = getEligibleBrands(publishedProducts);
  const eligibleCategories = CATEGORY_DEFINITIONS.filter(
    (cat) => getCategoryProducts(cat, publishedProducts).length > 0,
  );

  const routes: IndexableRouteEntry[] = [
    {
      path: '/',
      changefreq: 'weekly',
      priority: '1.0',
      lastmod: DEFAULT_LASTMOD,
      includeArabicAlternate: true,
      kind: 'home',
    },
    {
      path: '/products',
      changefreq: 'daily',
      priority: '0.95',
      lastmod: DEFAULT_LASTMOD,
      includeArabicAlternate: true,
      kind: 'catalog',
    },
    {
      path: '/brands',
      changefreq: 'weekly',
      priority: '0.90',
      lastmod: DEFAULT_LASTMOD,
      includeArabicAlternate: true,
      kind: 'static',
    },
    {
      path: '/categories',
      changefreq: 'weekly',
      priority: '0.85',
      lastmod: DEFAULT_LASTMOD,
      includeArabicAlternate: true,
      kind: 'static',
    },
    {
      path: '/dubai',
      changefreq: 'monthly',
      priority: '0.85',
      lastmod: DEFAULT_LASTMOD,
      includeArabicAlternate: true,
      kind: 'region',
    },
    {
      path: '/uae-gcc',
      changefreq: 'monthly',
      priority: '0.85',
      lastmod: DEFAULT_LASTMOD,
      includeArabicAlternate: true,
      kind: 'region',
    },
    {
      path: '/guides',
      changefreq: 'weekly',
      priority: '0.85',
      lastmod: DEFAULT_LASTMOD,
      includeArabicAlternate: true,
      kind: 'static',
    },
    {
      path: '/about',
      changefreq: 'monthly',
      priority: '0.80',
      lastmod: DEFAULT_LASTMOD,
      includeArabicAlternate: true,
      kind: 'static',
    },
    {
      path: '/contact',
      changefreq: 'monthly',
      priority: '0.80',
      lastmod: DEFAULT_LASTMOD,
      includeArabicAlternate: true,
      kind: 'static',
    },
    {
      path: '/service',
      changefreq: 'monthly',
      priority: '0.80',
      lastmod: DEFAULT_LASTMOD,
      includeArabicAlternate: false,
      kind: 'static',
    },
    {
      path: '/terms',
      changefreq: 'yearly',
      priority: '0.40',
      lastmod: DEFAULT_LASTMOD,
      includeArabicAlternate: false,
      kind: 'static',
    },
    {
      path: '/returns',
      changefreq: 'yearly',
      priority: '0.40',
      lastmod: DEFAULT_LASTMOD,
      includeArabicAlternate: false,
      kind: 'static',
    },
  ];

  for (const product of publishedProducts) {
    const mod = (product.updatedAt ?? product.createdAt).slice(0, 10);
    routes.push({
      path: `/products/${getProductSlug(product)}`,
      changefreq: 'weekly',
      priority: '0.90',
      lastmod: mod || DEFAULT_LASTMOD,
      includeArabicAlternate: true,
      kind: 'product',
    });
  }

  for (const brand of eligibleBrands) {
    routes.push({
      path: `/brands/${brand.slug}`,
      changefreq: 'weekly',
      priority: '0.85',
      lastmod: DEFAULT_LASTMOD,
      includeArabicAlternate: true,
      kind: 'brand',
    });
  }

  for (const category of eligibleCategories) {
    routes.push({
      path: `/categories/${category.slug}`,
      changefreq: 'weekly',
      priority: '0.85',
      lastmod: DEFAULT_LASTMOD,
      includeArabicAlternate: true,
      kind: 'category',
    });
  }

  for (const guide of BUYING_GUIDES) {
    routes.push({
      path: `/guides/${guide.slug}`,
      changefreq: 'monthly',
      priority: '0.80',
      lastmod: guide.dateModified,
      includeArabicAlternate: true,
      kind: 'guide',
    });
  }

  if (!SEO_CONFIG.enableArabicRoutes) {
    return routes;
  }

  // Arabic mirror routes for every translated bilingual page
  const arabicCounterparts = routes
    .filter((entry) => entry.includeArabicAlternate)
    .map((entry): IndexableRouteEntry => ({
      ...entry,
      path: entry.path === '/' ? '/ar' : `/ar${entry.path}`,
      priority:
        entry.kind === 'home'
          ? '0.95'
          : (Math.max(0.5, Number(entry.priority) - 0.05)).toFixed(2),
      kind: 'arabic',
    }));

  return [...routes, ...arabicCounterparts];
}

export function getAllPrerenderPaths(
  catalogProducts: Product[] = baseProductsData as Product[],
): string[] {
  const indexable = getIndexableRoutes(catalogProducts).map((r) => r.path);
  return [...indexable, ADMIN_PATH, '/404'];
}
