import { SEO_CONFIG } from './config';

export interface HreflangLink {
  hreflang: 'en-AE' | 'ar-AE' | 'x-default';
  href: string;
}

export function normalizePathname(pathname: string): string {
  const withoutQuery = pathname.split('?')[0]?.split('#')[0] ?? '/';
  if (!withoutQuery || withoutQuery === '/') return '/';
  const ensuredLeading = withoutQuery.startsWith('/')
    ? withoutQuery
    : `/${withoutQuery}`;
  return ensuredLeading.length > 1 && ensuredLeading.endsWith('/')
    ? ensuredLeading.slice(0, -1)
    : ensuredLeading;
}

export function isArabicPathname(pathname: string): boolean {
  const norm = normalizePathname(pathname);
  return norm === '/ar' || norm.startsWith('/ar/');
}

export function toEnglishPathname(pathname: string): string {
  const norm = normalizePathname(pathname);
  if (norm === '/ar') return '/';
  if (norm.startsWith('/ar/')) return norm.slice(3) || '/';
  return norm;
}

export function toArabicPathname(pathname: string): string {
  const en = toEnglishPathname(pathname);
  return en === '/' ? '/ar' : `/ar${en}`;
}

export function buildCanonicalUrl(pathname: string): string {
  const norm = normalizePathname(pathname);
  return norm === '/'
    ? `${SEO_CONFIG.siteUrl}/`
    : `${SEO_CONFIG.siteUrl}${norm}`;
}

export function toAbsoluteUrl(assetOrPath: string): string {
  if (assetOrPath.startsWith('https://') || assetOrPath.startsWith('http://')) {
    return assetOrPath;
  }
  const cleaned = assetOrPath.startsWith('./')
    ? `/${assetOrPath.slice(2)}`
    : assetOrPath.startsWith('/')
      ? assetOrPath
      : `/${assetOrPath}`;
  return `${SEO_CONFIG.siteUrl}${cleaned}`;
}

export function getHreflangLinks(
  pathname: string,
  includeArabicAlternates = true,
): HreflangLink[] {
  const enPath = toEnglishPathname(pathname);
  const enHref = buildCanonicalUrl(enPath);
  if (!includeArabicAlternates || !SEO_CONFIG.enableArabicRoutes) {
    return [{ hreflang: 'x-default', href: enHref }];
  }
  const arHref = buildCanonicalUrl(toArabicPathname(enPath));
  return [
    { hreflang: 'en-AE', href: enHref },
    { hreflang: 'ar-AE', href: arHref },
    { hreflang: 'x-default', href: enHref },
  ];
}
