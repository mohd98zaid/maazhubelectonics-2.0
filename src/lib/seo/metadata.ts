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

export function buildHomeMeta(isArabic = false): RouteSeoMetadata {
  const path = isArabic ? '/ar' : '/';
  return {
    title: isArabic
      ? `${AR_STRINGS.brandName} - ${AR_STRINGS.tagline}`
      : `${SEO_CONFIG.businessName} - ${SEO_CONFIG.tagline}`,
    description: isArabic
      ? 'معاذ هاب لتجارة الإلكترونيات (منذ 2013، ديرة دبي) - توريد كاميرات سوني وكانون وDJI وسيجما ونيكون ومعدات الألعاب في الإمارات ودول الخليج بالتسعير عند الطلب.'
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
  const warrantyClause = product.warranty ? `, ${product.warranty}` : '';

  const title = isArabic
    ? `${product.name} في دبي والإمارات | ${AR_STRINGS.shortBrand}`
    : (product.seoTitle ??
      `${product.name} in Dubai, UAE | ${SEO_CONFIG.shortName}`);

  const description = isArabic
    ? `مواصفات وتفاصيل ${product.name}${modelPart} من ${product.brand} في دبي والإمارات والخليج. اطلب السعر والتوفر عبر واتساب من ${AR_STRINGS.brandName}.`
    : (product.seoDescription ??
      `Explore ${product.name}${modelPart} specifications${warrantyClause} and availability. Request current UAE & GCC pricing from ${SEO_CONFIG.businessName} Dubai.`);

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
      : `${brand.titleHeadline} | ${SEO_CONFIG.businessName}`,
    description: isArabic ? brand.introAr : brand.intro,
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
      : `${category.headline} | ${SEO_CONFIG.businessName}`,
    description: isArabic ? category.descriptionAr : category.description,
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
    description: isArabic ? region.seoDescriptionAr : region.seoDescription,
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
  return {
    title: isArabic
      ? `${guide.titleAr} | ${AR_STRINGS.shortBrand}`
      : `${guide.title} | ${SEO_CONFIG.shortName}`,
    description: isArabic ? guide.excerptAr : guide.excerpt,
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
      : `${options.title} - ${isArabic ? AR_STRINGS.brandName : SEO_CONFIG.businessName}`;

  return {
    title: fullTitle,
    description: options.description,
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
