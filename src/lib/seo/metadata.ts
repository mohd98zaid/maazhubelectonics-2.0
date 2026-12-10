import type { EligibleBrandPageData } from '@/data/brandDetails';
import type { CategoryDefinition } from '@/data/categories';
import type { BuyingGuideArticle } from '@/data/guides';
import type { RegionPageData } from '@/data/regions';
import { AR_STRINGS } from '@/lib/i18n/ar';
import type { Product } from '@/types/store';
import { buildCanonicalUrl, getHreflangLinks, type HreflangLink } from './canonical';
import { SEO_CONFIG } from './config';
import { getProductSlug } from './slug';

export interface RouteSeoMetadata {
  title: string;
  description: string;
  keywords: string;
  canonical: string;
  robots: string;
  lang: 'en-AE' | 'ar-AE';
  dir: 'ltr' | 'rtl';
  ogLocale: 'en_AE' | 'ar_AE';
  ogType: 'website' | 'product' | 'article';
  ogImage: string;
  alternates: HreflangLink[];
}

function clampText(text: string, maxLen: number): string {
  if (text.length <= maxLen) return text;
  const sliced = text.slice(0, maxLen - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  let trimmed = lastSpace > 24 ? sliced.slice(0, lastSpace) : sliced;
  // Strip incomplete parenthetical group left behind by slicing mid-phrase
  const openParen = trimmed.lastIndexOf('(');
  if (openParen > 10 && trimmed.indexOf(')', openParen) === -1) {
    trimmed = trimmed.slice(0, openParen);
  }
  return trimmed.replace(/[,:;.\-\s]+$/, '');
}

function formatConciseProductTitle(product: Product): string {
  if (product.seoTitle && product.seoTitle.length <= 60) {
    return product.seoTitle;
  }
  const fullDubai = `${product.name} in Dubai, UAE | ${SEO_CONFIG.shortName}`;
  if (fullDubai.length <= 60) return fullDubai;

  const shortDubai = `${product.name} Dubai, UAE | ${SEO_CONFIG.shortName}`;
  if (shortDubai.length <= 60) return shortDubai;

  const compactDubai = `${product.name} | ${SEO_CONFIG.shortName}`;
  if (compactDubai.length <= 60) return compactDubai;

  return `${clampText(product.name, 46)} | ${SEO_CONFIG.shortName}`;
}

function formatConciseProductDescription(product: Product): string {
  if (
    product.seoDescription &&
    product.seoDescription.length >= 115 &&
    product.seoDescription.length <= 155 &&
    !product.seoDescription.includes(SEO_CONFIG.shortName)
  ) {
    return product.seoDescription;
  }
  const modelPart = product.modelNumber ? ` (${product.modelNumber})` : '';
  const warrantyShort = product.warranty?.includes('Manufacturer')
    ? 'Includes manufacturer warranty. '
    : product.warranty?.includes('Seller')
      ? 'Includes 1-year seller warranty. '
      : 'Serial-checked before dispatch. ';
  const candidate = `Source inspected ${product.name}${modelPart} by ${product.brand} in Deira, Dubai. ${warrantyShort}Request UAE & GCC WhatsApp quotes.`;
  if (candidate.length >= 115 && candidate.length <= 155) return candidate;
  const fallback = `Source inspected ${product.name} (${product.brand}) in Deira, Dubai. Serial-checked with UAE & GCC WhatsApp quotes within 24h.`;
  if (fallback.length <= 155) return fallback;
  return `${clampText(fallback, 154)}.`;
}

export function buildHomeMeta(isArabic = false): RouteSeoMetadata {
  const path = isArabic ? '/ar' : '/';
  return {
    title: isArabic
      ? `${AR_STRINGS.shortBrand} دبي - كاميرات وعدسات وألعاب | الإمارات`
      : `Cameras, Lenses & Gaming Gear Dubai, UAE | ${SEO_CONFIG.shortName}`,
    description: isArabic
      ? 'كاميرات سوني وكانون وDJI وسيجما ونيكون ومعدات الألعاب المفحوصة في ديرة دبي منذ 2013. اطلب عروض الأسعار عبر واتساب في الإمارات والخليج.'
      : SEO_CONFIG.description,
    keywords: SEO_CONFIG.keywords,
    canonical: buildCanonicalUrl(path),
    robots: 'index, follow, max-image-preview:large',
    lang: isArabic ? 'ar-AE' : 'en-AE',
    dir: isArabic ? 'rtl' : 'ltr',
    ogLocale: isArabic ? 'ar_AE' : 'en_AE',
    ogType: 'website',
    ogImage: SEO_CONFIG.ogImage,
    alternates: getHreflangLinks(path, true),
  };
}

export function buildProductMeta(
  product: Product,
  isArabic = false,
): RouteSeoMetadata {
  const slug = getProductSlug(product);
  const path = isArabic ? `/ar/products/${slug}` : `/products/${slug}`;
  const modelPart = product.modelNumber ? ` (${product.modelNumber})` : '';

  const title = isArabic
    ? `${product.name} في دبي والإمارات | ${AR_STRINGS.shortBrand}`
    : formatConciseProductTitle(product);

  const description = isArabic
    ? `مواصفات وتفاصيل ${product.name}${modelPart} من ${product.brand} في دبي والإمارات والخليج. اطلب السعر والتوفر عبر واتساب من ${AR_STRINGS.brandName}.`
    : formatConciseProductDescription(product);

  const image = product.images[0]?.startsWith('/')
    ? `${SEO_CONFIG.siteUrl}${product.images[0]}`
    : SEO_CONFIG.ogImage;

  return {
    title,
    description,
    keywords: `${product.name}, ${product.brand}, ${product.category}, ${product.modelNumber ?? ''}, Dubai, UAE, GCC, Price on request, ${SEO_CONFIG.businessName}`
      .replace(/,\s*,/g, ','),
    canonical: buildCanonicalUrl(path),
    robots:
      product.published === false
        ? 'noindex, nofollow'
        : 'index, follow, max-image-preview:large',
    lang: isArabic ? 'ar-AE' : 'en-AE',
    dir: isArabic ? 'rtl' : 'ltr',
    ogLocale: isArabic ? 'ar_AE' : 'en_AE',
    ogType: 'product',
    ogImage: image,
    alternates: getHreflangLinks(path, true),
  };
}

export function buildBrandMeta(
  brand: EligibleBrandPageData,
  isArabic = false,
): RouteSeoMetadata {
  const path = isArabic
    ? `/ar/brands/${brand.slug}`
    : `/brands/${brand.slug}`;

  return {
    title: isArabic
      ? `${brand.titleHeadlineAr} | ${AR_STRINGS.shortBrand}`
      : `${brand.titleHeadline} | ${SEO_CONFIG.shortName}`,
    description: clampText(isArabic ? brand.introAr : brand.intro, 154),
    keywords: `${brand.keywords.join(', ')}, Dubai, UAE, GCC`,
    canonical: buildCanonicalUrl(path),
    robots: 'index, follow, max-image-preview:large',
    lang: isArabic ? 'ar-AE' : 'en-AE',
    dir: isArabic ? 'rtl' : 'ltr',
    ogLocale: isArabic ? 'ar_AE' : 'en_AE',
    ogType: 'website',
    ogImage: SEO_CONFIG.ogImage,
    alternates: getHreflangLinks(path, true),
  };
}

export function buildCategoryMeta(
  category: CategoryDefinition,
  isArabic = false,
): RouteSeoMetadata {
  const path = isArabic
    ? `/ar/categories/${category.slug}`
    : `/categories/${category.slug}`;

  return {
    title: isArabic
      ? `${category.headlineAr} | ${AR_STRINGS.shortBrand}`
      : `${category.headline} | ${SEO_CONFIG.shortName}`,
    description: clampText(isArabic ? category.descriptionAr : category.description, 154),
    keywords: `${category.keywords.join(', ')}, Dubai, UAE, GCC`,
    canonical: buildCanonicalUrl(path),
    robots: 'index, follow, max-image-preview:large',
    lang: isArabic ? 'ar-AE' : 'en-AE',
    dir: isArabic ? 'rtl' : 'ltr',
    ogLocale: isArabic ? 'ar_AE' : 'en_AE',
    ogType: 'website',
    ogImage: SEO_CONFIG.ogImage,
    alternates: getHreflangLinks(path, true),
  };
}

export function buildRegionMeta(
  region: RegionPageData,
  isArabic = false,
): RouteSeoMetadata {
  const path = isArabic ? `/ar${region.path}` : region.path;
  return {
    title: isArabic ? region.seoTitleAr : region.seoTitle,
    description: clampText(
      isArabic ? region.seoDescriptionAr : region.seoDescription,
      154,
    ),
    keywords: `${region.regionsCovered.join(', ')}, ${SEO_CONFIG.businessName}`,
    canonical: buildCanonicalUrl(path),
    robots: 'index, follow, max-image-preview:large',
    lang: isArabic ? 'ar-AE' : 'en-AE',
    dir: isArabic ? 'rtl' : 'ltr',
    ogLocale: isArabic ? 'ar_AE' : 'en_AE',
    ogType: 'website',
    ogImage: SEO_CONFIG.ogImage,
    alternates: getHreflangLinks(path, true),
  };
}

export function buildGuideMeta(
  guide: BuyingGuideArticle,
  isArabic = false,
): RouteSeoMetadata {
  const path = isArabic ? `/ar/guides/${guide.slug}` : `/guides/${guide.slug}`;
  const rawTitle = isArabic ? guide.titleAr : guide.title;
  const suffix = ` | ${isArabic ? AR_STRINGS.shortBrand : SEO_CONFIG.shortName}`;
  const cleanTitle =
    rawTitle.length + suffix.length <= 60
      ? `${rawTitle}${suffix}`
      : `${clampText(rawTitle.replace(/\s*\([^)]*\)/g, ''), 47)}${suffix}`;

  return {
    title: cleanTitle,
    description: clampText(isArabic ? guide.excerptAr : guide.excerpt, 154),
    keywords: `${guide.keywords.join(', ')}, UAE, GCC`,
    canonical: buildCanonicalUrl(path),
    robots: 'index, follow, max-image-preview:large',
    lang: isArabic ? 'ar-AE' : 'en-AE',
    dir: isArabic ? 'rtl' : 'ltr',
    ogLocale: isArabic ? 'ar_AE' : 'en_AE',
    ogType: 'article',
    ogImage: SEO_CONFIG.ogImage,
    alternates: getHreflangLinks(path, true),
  };
}

export function buildStaticPageMeta(options: {
  path: string;
  title: string;
  description: string;
  keywords?: string;
  noIndex?: boolean;
  includeArabicAlternates?: boolean;
  isArabic?: boolean;
}): RouteSeoMetadata {
  const isArabic = options.isArabic ?? options.path.startsWith('/ar');
  const fullTitle =
    options.title.includes(SEO_CONFIG.businessName) ||
    options.title.includes(SEO_CONFIG.shortName) ||
    options.title.includes(AR_STRINGS.shortBrand)
      ? options.title
      : `${options.title} | ${isArabic ? AR_STRINGS.shortBrand : SEO_CONFIG.shortName}`;

  return {
    title: fullTitle,
    description: clampText(options.description, 154),
    keywords: options.keywords ?? SEO_CONFIG.keywords,
    canonical: buildCanonicalUrl(options.path),
    robots: options.noIndex
      ? 'noindex, nofollow'
      : 'index, follow, max-image-preview:large',
    lang: isArabic ? 'ar-AE' : 'en-AE',
    dir: isArabic ? 'rtl' : 'ltr',
    ogLocale: isArabic ? 'ar_AE' : 'en_AE',
    ogType: 'website',
    ogImage: SEO_CONFIG.ogImage,
    alternates: getHreflangLinks(
      options.path,
      options.includeArabicAlternates ?? !options.noIndex,
    ),
  };
}
