import { PORTFOLIO_BRANDS } from '@/data/brands';
import type { Product } from '@/types/store';

export const UAE_GCC_LOCATION_OPTIONS: readonly string[] = [
  'Dubai, UAE',
  'Abu Dhabi, UAE',
  'Sharjah, UAE',
  'Ajman, UAE',
  'Al Ain, UAE',
  'Ras Al Khaimah, UAE',
  'Fujairah, UAE',
  'Umm Al Quwain, UAE',
  'Riyadh, Saudi Arabia',
  'Jeddah, Saudi Arabia',
  'Dammam, Saudi Arabia',
  'Doha, Qatar',
  'Kuwait City, Kuwait',
  'Muscat, Oman',
  'Manama, Bahrain',
] as const;

export const PORTFOLIO_BRAND_OPTIONS: readonly string[] = Array.from(
  new Set(PORTFOLIO_BRANDS.map((brand) => brand.name)),
);

/**
 * Returns catalog model options, placing products matching the selected brand first.
 */
export function getProductModelOptions(
  products: readonly Product[],
  selectedBrand?: string,
): string[] {
  const brandNeedle = selectedBrand?.trim().toLowerCase() ?? '';
  const matching: string[] = [];
  const remaining: string[] = [];

  for (const product of products) {
    const matchesBrand =
      brandNeedle.length > 0 &&
      product.brand.toLowerCase().includes(brandNeedle);
    if (matchesBrand) {
      matching.push(product.name);
    } else {
      remaining.push(product.name);
    }
  }

  return Array.from(new Set([...matching, ...remaining]));
}
