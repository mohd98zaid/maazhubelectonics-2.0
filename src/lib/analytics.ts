import { SEO_CONFIG } from '@/lib/seo/config';

export type SeoEventName =
  | 'view_product'
  | 'view_brand'
  | 'view_category'
  | 'whatsapp_click'
  | 'request_quote'
  | 'contact_form_submit'
  | 'service_request_submit'
  | 'search_product';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let initialized = false;

/**
 * Loads Google Analytics 4 lazily when VITE_GA_MEASUREMENT_ID is configured.
 * Never transmits personal customer names, phone numbers, or emails.
 */
export function initAnalytics(): void {
  if (initialized || typeof window === 'undefined') return;
  const measurementId = SEO_CONFIG.analytics.gaMeasurementId;
  if (!measurementId) return;
  initialized = true;

  window.dataLayer = window.dataLayer ?? [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };
  window.gtag('js', new Date());
  window.gtag('config', measurementId, {
    anonymize_ip: true,
    send_page_view: true,
  });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  document.head.appendChild(script);
}

/**
 * Fires privacy-safe commercial discovery and inquiry events to GA4 when enabled.
 */
export function trackSeoEvent(
  eventName: SeoEventName,
  params: Record<string, string | number | boolean | undefined> = {},
): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') {
    return;
  }
  const cleanParams: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) {
      cleanParams[key] = value;
    }
  }
  window.gtag('event', eventName, cleanParams);
}
