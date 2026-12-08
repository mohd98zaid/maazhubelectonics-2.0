import baseProductsData from '@/data/products.json';
import type { Product } from '@/types/store';

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-{2,}/g, '-');
}

export function getProductSlug(
  product: Pick<Product, 'id' | 'name' | 'slug'>,
): string {
  if (product.slug && product.slug.trim().length > 0) {
    return slugify(product.slug);
  }
  const fromName = slugify(product.name);
  return fromName || slugify(product.id);
}

export function getBrandSlug(brandName: string): string {
  return slugify(brandName);
}

export function getCategorySlug(categoryName: string): string {
  return slugify(categoryName);
}

const baseProducts = baseProductsData as Product[];

export const LEGACY_PRODUCT_ID_TO_SLUG: Record<string, string> =
  Object.fromEntries(
    baseProducts.map((item) => [item.id, getProductSlug(item)]),
  );

export function resolveProductSlug(
  paramOrId: string,
  catalogProducts: Product[] = baseProducts,
): string | null {
  const normalized = slugify(paramOrId);
  const direct = catalogProducts.find(
    (item) =>
      getProductSlug(item) === normalized ||
      item.id.toLowerCase() === paramOrId.toLowerCase(),
  );
  if (direct) return getProductSlug(direct);
  return LEGACY_PRODUCT_ID_TO_SLUG[paramOrId] ?? null;
}
