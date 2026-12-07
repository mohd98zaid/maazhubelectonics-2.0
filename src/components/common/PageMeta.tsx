import { useEffect } from 'react';
import { siteConfig } from '@/lib/site';

export interface PageMetaProps {
  title: string;
  description?: string;
  keywords?: string;
  jsonLd?: Record<string, unknown>;
}

function setMetaContent(selector: string, content: string): void {
  const el = document.querySelector(selector);
  if (el) {
    el.setAttribute('content', content);
  }
}

/**
 * Updates document title, SEO meta tags, Open Graph/Twitter tags,
 * and optional route-specific JSON-LD structured data.
 */
export function PageMeta({
  title,
  description,
  keywords,
  jsonLd,
}: PageMetaProps) {
  const serializedJsonLd = jsonLd ? JSON.stringify(jsonLd) : null;

  useEffect(() => {
    const resolvedTitle = title.includes(siteConfig.name)
      ? title
      : `${title} | ${siteConfig.name}`;
    const resolvedDesc = description ?? siteConfig.description;
    const resolvedKeywords = keywords ?? siteConfig.keywords;

    document.title = resolvedTitle;
    setMetaContent('meta[name="description"]', resolvedDesc);
    setMetaContent('meta[name="keywords"]', resolvedKeywords);
    setMetaContent('meta[property="og:title"]', resolvedTitle);
    setMetaContent('meta[property="og:description"]', resolvedDesc);
    setMetaContent('meta[name="twitter:title"]', resolvedTitle);
    setMetaContent('meta[name="twitter:description"]', resolvedDesc);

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
  }, [title, description, keywords, serializedJsonLd]);

  return null;
}
