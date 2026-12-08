import { useContext, useEffect } from 'react';
import { buildCanonicalUrl } from '@/lib/seo/canonical';
import { SeoCollectorContext } from '@/lib/seo/collector';
import { SEO_CONFIG } from '@/lib/seo/config';
import type { RouteSeoMetadata } from '@/lib/seo/metadata';

export interface PageMetaProps {
  title: string;
  description?: string;
  keywords?: string;
  canonicalPath?: string;
  robots?: string;
  meta?: RouteSeoMetadata;
  jsonLd?: Record<string, unknown>;
}

function upsertMetaTag(
  attr: 'name' | 'property',
  key: string,
  content: string,
): void {
  if (!content) return;
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLinkTag(rel: string, href: string, hreflang?: string): void {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.querySelector(selector);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (hreflang) el.setAttribute('hreflang', hreflang);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

/**
 * Updates document title, HTML lang/dir, canonical URL, hreflang links,
 * Open Graph/Twitter tags, and route-specific JSON-LD structured data,
 * while also emitting complete head state during SSR prerendering.
 */
export function PageMeta({
  title,
  description,
  keywords,
  canonicalPath,
  robots,
  meta,
  jsonLd,
}: PageMetaProps) {
  const collector = useContext(SeoCollectorContext);
  const resolvedTitle =
    meta?.title ??
    (title.includes(SEO_CONFIG.businessName)
      ? title
      : `${title} | ${SEO_CONFIG.businessName}`);
  const resolvedDesc = meta?.description ?? description ?? SEO_CONFIG.description;
  const resolvedKeywords = meta?.keywords ?? keywords ?? SEO_CONFIG.keywords;
  const resolvedCanonical =
    meta?.canonical ??
    (canonicalPath
      ? buildCanonicalUrl(canonicalPath)
      : typeof window !== 'undefined'
        ? buildCanonicalUrl(window.location.pathname)
        : `${SEO_CONFIG.siteUrl}/`);
  const resolvedRobots =
    meta?.robots ?? robots ?? 'index, follow, max-image-preview:large';
  const resolvedLang = meta?.lang ?? 'en-AE';
  const resolvedDir = meta?.dir ?? 'ltr';
  const resolvedOgLocale = meta?.ogLocale ?? 'en_AE';
  const resolvedOgType = meta?.ogType ?? 'website';
  const resolvedOgImage = meta?.ogImage ?? SEO_CONFIG.ogImage;
  const serializedAlternates = JSON.stringify(meta?.alternates ?? []);
  const serializedJsonLd = jsonLd ? JSON.stringify(jsonLd) : null;

  if (collector) {
    collector.onCollect({
      title: resolvedTitle,
      description: resolvedDesc,
      keywords: resolvedKeywords,
      canonical: resolvedCanonical,
      robots: resolvedRobots,
      lang: resolvedLang,
      dir: resolvedDir,
      ogLocale: resolvedOgLocale,
      ogType: resolvedOgType,
      ogImage: resolvedOgImage,
      alternates: meta?.alternates ?? [],
      jsonLd: serializedJsonLd,
    });
  }

  useEffect(() => {
    document.title = resolvedTitle;
    document.documentElement.lang = resolvedLang;
    document.documentElement.dir = resolvedDir;

    upsertMetaTag('name', 'description', resolvedDesc);
    upsertMetaTag('name', 'keywords', resolvedKeywords);
    upsertMetaTag('name', 'robots', resolvedRobots);
    upsertLinkTag('canonical', resolvedCanonical);

    document
      .querySelectorAll('link[rel="alternate"][hreflang]')
      .forEach((node) => node.remove());
    const alternates = JSON.parse(serializedAlternates) as Array<{
      hreflang: string;
      href: string;
    }>;
    for (const alt of alternates) {
      upsertLinkTag('alternate', alt.href, alt.hreflang);
    }

    upsertMetaTag('property', 'og:type', resolvedOgType);
    upsertMetaTag('property', 'og:locale', resolvedOgLocale);
    upsertMetaTag('property', 'og:title', resolvedTitle);
    upsertMetaTag('property', 'og:description', resolvedDesc);
    upsertMetaTag('property', 'og:url', resolvedCanonical);
    upsertMetaTag('property', 'og:image', resolvedOgImage);
    upsertMetaTag('name', 'twitter:title', resolvedTitle);
    upsertMetaTag('name', 'twitter:description', resolvedDesc);
    upsertMetaTag('name', 'twitter:image', resolvedOgImage);

    if (SEO_CONFIG.analytics.gscVerification) {
      upsertMetaTag(
        'name',
        'google-site-verification',
        SEO_CONFIG.analytics.gscVerification,
      );
    }
    if (SEO_CONFIG.analytics.bingVerification) {
      upsertMetaTag(
        'name',
        'msvalidate.01',
        SEO_CONFIG.analytics.bingVerification,
      );
    }

    const existingScript = document.getElementById('route-seo-jsonld');
    if (serializedJsonLd) {
      const script = existingScript ?? document.createElement('script');
      script.id = 'route-seo-jsonld';
      script.setAttribute('type', 'application/ld+json');
      script.textContent = serializedJsonLd;
      if (!existingScript) {
        document.head.appendChild(script);
      }
    } else if (existingScript) {
      existingScript.remove();
    }
  }, [
    resolvedTitle,
    resolvedDesc,
    resolvedKeywords,
    resolvedCanonical,
    resolvedRobots,
    resolvedLang,
    resolvedDir,
    resolvedOgLocale,
    resolvedOgType,
    resolvedOgImage,
    serializedAlternates,
    serializedJsonLd,
  ]);

  return null;
}
