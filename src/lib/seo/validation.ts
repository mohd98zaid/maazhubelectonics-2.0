import { getEligibleBrands } from '@/data/brandDetails';
import { CATEGORY_DEFINITIONS, getCategoryProducts } from '@/data/categories';
import type { Product } from '@/types/store';
import { getProductSlug } from './slug';

export interface CatalogValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

export function validateCatalogForSeo(
  products: Product[],
): CatalogValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  const seenSlugs = new Set<string>();
  const seenIds = new Set<string>();

  for (const product of products) {
    if (!product.id || !product.name || !product.brand || !product.category) {
      errors.push(`Product missing required fields: ${JSON.stringify(product.id)}`);
      continue;
    }

    if (seenIds.has(product.id)) {
      errors.push(`Duplicate product id: ${product.id}`);
    }
    seenIds.add(product.id);

    const slug = getProductSlug(product);
    if (!slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
      errors.push(`Invalid product slug "${slug}" for ${product.id}`);
    }
    if (seenSlugs.has(slug)) {
      errors.push(`Duplicate product slug "${slug}"`);
    }
    seenSlugs.add(slug);

    if (product.published !== false) {
      if (!product.description || product.description.trim().length < 25) {
        errors.push(`Published product "${slug}" has too short description`);
      }
      if (!product.images || product.images.length === 0) {
        errors.push(`Published product "${slug}" has no image`);
      } else {
        for (const img of product.images) {
          if (img.includes('nooncdn.com')) {
            errors.push(`Product "${slug}" still links external hotlink image ${img}`);
          }
        }
      }
    }
  }

  const eligibleBrands = getEligibleBrands(products);
  if (eligibleBrands.length === 0) {
    errors.push('No eligible brand pages found.');
  }

  const nonEmptyCategories = CATEGORY_DEFINITIONS.filter(
    (cat) => getCategoryProducts(cat, products).length > 0,
  );
  if (nonEmptyCategories.length < 4) {
    warnings.push('Fewer than 4 populated category pages found.');
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
  };
}
