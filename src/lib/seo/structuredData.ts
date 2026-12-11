import type { Product } from '@/types/store';
import { buildCanonicalUrl, toAbsoluteUrl } from './canonical';
import { SEO_CONFIG } from './config';
import { getBrandSlug, getCategorySlug, getProductSlug } from './slug';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export function buildOrganizationSchema(): Record<string, unknown> {
  return {
    '@type': 'Organization',
    '@id': `${SEO_CONFIG.siteUrl}/#organization`,
    name: SEO_CONFIG.businessName,
    url: `${SEO_CONFIG.siteUrl}/`,
    logo: SEO_CONFIG.logoUrl,
    foundingDate: SEO_CONFIG.foundingDate,
    email: SEO_CONFIG.email,
    telephone: SEO_CONFIG.telephone,
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: SEO_CONFIG.telephone,
        email: SEO_CONFIG.email,
        contactType: 'sales',
        areaServed: ['AE', 'SA', 'QA', 'KW', 'OM', 'BH'],
        availableLanguage: ['English', 'Arabic'],
      },
    ],
  };
}

export function buildElectronicsStoreSchema(): Record<string, unknown> {
  return {
    '@type': 'ElectronicsStore',
    '@id': `${SEO_CONFIG.siteUrl}/#localbusiness`,
    name: SEO_CONFIG.businessName,
    url: `${SEO_CONFIG.siteUrl}/`,
    image: SEO_CONFIG.ogImage,
    description: SEO_CONFIG.description,
    priceRange: 'AED - Price on request',
    foundingDate: SEO_CONFIG.foundingDate,
    email: SEO_CONFIG.email,
    telephone: SEO_CONFIG.telephone,
    openingHours: SEO_CONFIG.openingHours,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SEO_CONFIG.address.streetAddress,
      addressLocality: SEO_CONFIG.address.addressLocality,
      addressRegion: SEO_CONFIG.address.addressRegion,
      addressCountry: SEO_CONFIG.address.addressCountry,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: SEO_CONFIG.geo.latitude,
      longitude: SEO_CONFIG.geo.longitude,
    },
    areaServed: SEO_CONFIG.areaServed.map((country) => ({
      '@type': 'Country',
      name: country,
    })),
  };
}

export function buildWebSiteSchema(): Record<string, unknown> {
  return {
    '@type': 'WebSite',
    '@id': `${SEO_CONFIG.siteUrl}/#website`,
    name: SEO_CONFIG.businessName,
    url: `${SEO_CONFIG.siteUrl}/`,
    inLanguage: SEO_CONFIG.enableArabicRoutes ? ['en-AE', 'ar-AE'] : 'en-AE',
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SEO_CONFIG.siteUrl}/products?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

export function buildHomeJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildOrganizationSchema(),
      buildElectronicsStoreSchema(),
      buildWebSiteSchema(),
    ],
  };
}

export function buildBreadcrumbSchema(
  items: BreadcrumbItem[],
): Record<string, unknown> {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: buildCanonicalUrl(item.path),
    })),
  };
}

export function buildProductImageAlt(product: Product): string {
  return `${product.name} - ${product.brand} ${product.category} in Dubai UAE at ${SEO_CONFIG.shortName}`;
}

export function buildProductJsonLd(
  product: Product,
  localePrefix: '' | '/ar' = '',
): Record<string, unknown> {
  const slug = getProductSlug(product);
  const canonical = buildCanonicalUrl(`${localePrefix}/products/${slug}`);
  const safeImages = product.images
    .filter((img) => !img.startsWith('data:'))
    .map((img) => toAbsoluteUrl(img));

  const productNode: Record<string, unknown> = {
    '@type': 'Product',
    '@id': `${canonical}#product`,
    name: product.name,
    url: canonical,
    brand: {
      '@type': 'Brand',
      name: product.brand,
      url: buildCanonicalUrl(`${localePrefix}/brands/${getBrandSlug(product.brand)}`),
    },
    category: product.category,
    description: product.description,
    image: safeImages.length > 0 ? safeImages : [SEO_CONFIG.ogImage],
  };

  if (product.modelNumber) {
    productNode.mpn = product.modelNumber;
  }
  if (product.sku) {
    productNode.sku = product.sku;
  }
  if (product.gtin) {
    productNode.gtin = product.gtin;
  }

  // Omit commercial Offer with fake/zero prices when pricing is "Price on request".
  // Emit factual PropertyValue specs from structured specifications or shortSpecs.
  if (product.specifications && product.specifications.length > 0) {
    productNode.additionalProperty = product.specifications.map((spec) => ({
      '@type': 'PropertyValue',
      name: spec.label,
      value: spec.value,
    }));
  } else if (product.shortSpecs.trim().length > 0) {
    const specTokens = product.shortSpecs
      .split('|')
      .map((s) => s.trim())
      .filter(Boolean);
    if (specTokens.length > 0) {
      productNode.additionalProperty = specTokens.map((token, index) => ({
        '@type': 'PropertyValue',
        name: `Feature ${index + 1}`,
        value: token,
      }));
    }
  }

  const breadcrumbs = buildBreadcrumbSchema([
    {
      name: localePrefix === '/ar' ? 'الرئيسية' : 'Home',
      path: localePrefix || '/',
    },
    {
      name: product.category,
      path: `${localePrefix}/categories/${getCategorySlug(product.category)}`,
    },
    {
      name: product.name,
      path: `${localePrefix}/products/${slug}`,
    },
  ]);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ItemPage',
        url: canonical,
        name: product.name,
        mainEntity: { '@id': `${canonical}#product` },
      },
      productNode,
      breadcrumbs,
    ],
  };
}

export function buildCollectionJsonLd(options: {
  name: string;
  description: string;
  path: string;
  products: Product[];
  breadcrumbs: BreadcrumbItem[];
  localePrefix?: '' | '/ar';
  extraNodes?: Record<string, unknown>[];
}): Record<string, unknown> {
  const localePrefix = options.localePrefix ?? '';
  const canonical = buildCanonicalUrl(options.path);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: options.name,
        description: options.description,
        url: canonical,
      },
      {
        '@type': 'ItemList',
        name: options.name,
        numberOfItems: options.products.length,
        itemListElement: options.products.slice(0, 24).map((item, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: item.name,
          url: buildCanonicalUrl(`${localePrefix}/products/${getProductSlug(item)}`),
        })),
      },
      buildBreadcrumbSchema(options.breadcrumbs),
      ...(options.extraNodes ?? []),
    ],
  };
}

export function buildFaqSchema(faqs: FaqEntry[]): Record<string, unknown> {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function buildArticleJsonLd(options: {
  title: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified: string;
  breadcrumbs: BreadcrumbItem[];
  faqs?: FaqEntry[];
}): Record<string, unknown> {
  const canonical = buildCanonicalUrl(options.path);
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'Article',
      headline: options.title,
      description: options.description,
      url: canonical,
      mainEntityOfPage: canonical,
      datePublished: options.datePublished,
      dateModified: options.dateModified,
      image: [SEO_CONFIG.ogImage],
      author: {
        '@type': 'Organization',
        name: SEO_CONFIG.businessName,
        url: `${SEO_CONFIG.siteUrl}/`,
      },
      publisher: {
        '@type': 'Organization',
        name: SEO_CONFIG.businessName,
        logo: {
          '@type': 'ImageObject',
          url: SEO_CONFIG.logoUrl,
        },
      },
    },
    buildBreadcrumbSchema(options.breadcrumbs),
  ];

  if (options.faqs && options.faqs.length > 0) {
    graph.push(buildFaqSchema(options.faqs));
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function buildContactJsonLd(path = '/contact'): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ContactPage',
        name: `Contact ${SEO_CONFIG.businessName}`,
        url: buildCanonicalUrl(path),
      },
      buildElectronicsStoreSchema(),
      buildOrganizationSchema(),
    ],
  };
}

export function buildServiceJsonLd(path = '/service'): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        name: `After-Sales & Repair Service - ${SEO_CONFIG.businessName}`,
        description:
          'Submit camera, lens, or gaming hardware repair requests, warranty claims, and after-sales complaints at our Deira, Dubai service desk.',
        url: buildCanonicalUrl(path),
      },
      buildElectronicsStoreSchema(),
      buildOrganizationSchema(),
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'After-Sales & Repair', path },
      ]),
    ],
  };
}

export function buildAboutJsonLd(path = '/about'): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AboutPage',
        name: `About ${SEO_CONFIG.businessName}`,
        description: SEO_CONFIG.description,
        url: buildCanonicalUrl(path),
      },
      buildElectronicsStoreSchema(),
      buildOrganizationSchema(),
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'About Us', path },
      ]),
    ],
  };
}

export function buildHubListJsonLd(options: {
  name: string;
  description: string;
  path: string;
  breadcrumbs: BreadcrumbItem[];
  items: Array<{ name: string; path: string }>;
}): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: options.name,
        description: options.description,
        url: buildCanonicalUrl(options.path),
      },
      {
        '@type': 'ItemList',
        name: options.name,
        numberOfItems: options.items.length,
        itemListElement: options.items.slice(0, 36).map((item, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: item.name,
          url: buildCanonicalUrl(item.path),
        })),
      },
      buildBreadcrumbSchema(options.breadcrumbs),
    ],
  };
}
