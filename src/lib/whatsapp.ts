import { trackSeoEvent } from '@/lib/analytics';
import { getProductSlug } from '@/lib/seo/slug';
import {
  isDemoMode,
  PRICE_ON_REQUEST_LABEL,
  PRODUCT_ON_DEMAND_LABEL,
  SELLER_WHATSAPP,
  siteConfig,
} from '@/lib/site';
import type { Product } from '@/types/store';

export interface WhatsAppOpenResult {
  url: string;
  opened: boolean;
  demoMode: boolean;
}

export interface WholesaleQuoteInput {
  requestType?: 'Quote Inquiry' | 'Product on Demand';
  name: string;
  company: string;
  country: string;
  brand: string;
  model: string;
  quantity: string;
  notes?: string;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SELLER_WHATSAPP}?text=${encodeURIComponent(message)}`;
}

export function openWhatsAppMessage(
  message: string,
  analyticsMeta?: { context: string; item?: string },
): WhatsAppOpenResult {
  const url = buildWhatsAppUrl(message);
  trackSeoEvent('whatsapp_click', {
    context: analyticsMeta?.context ?? 'general',
    item: analyticsMeta?.item,
  });
  if (isDemoMode || typeof window === 'undefined') {
    return { url, opened: false, demoMode: isDemoMode };
  }
  const popup = window.open(url, '_blank', 'noopener,noreferrer');
  return { url, opened: Boolean(popup), demoMode: false };
}

export function buildProductWhatsAppMessage(
  product: Product,
  quantity = 1,
): string {
  const safeQty = Math.max(1, quantity);
  return [
    `Quote Inquiry - ${siteConfig.name}`,
    `Product: ${product.name} (${product.brand})`,
    `Inquiry Qty: ${safeQty}`,
    `Pricing: ${PRICE_ON_REQUEST_LABEL}`,
    `Availability: ${product.stockStatus}`,
    `URL: ${siteConfig.siteUrl}/products/${getProductSlug(product)}`,
  ].join('\n');
}

export function openProductWhatsApp(product: Product, quantity = 1) {
  const message = buildProductWhatsAppMessage(product, quantity);
  return openWhatsAppMessage(message, {
    context: 'product_quote',
    item: getProductSlug(product),
  });
}

export function openQuoteRequestWhatsApp(quote: WholesaleQuoteInput) {
  const requestType = quote.requestType ?? 'Quote Inquiry';
  trackSeoEvent('request_quote', {
    request_type: requestType,
    brand: quote.brand,
    country: quote.country,
  });
  const message = [
    `${requestType} - ${siteConfig.name}`,
    `Name: ${quote.name}`,
    `Company: ${quote.company}`,
    `Country: ${quote.country}`,
    `Brand / Line: ${quote.brand}`,
    `Model / SKU: ${quote.model}`,
    `Quantity: ${quote.quantity}`,
    `Pricing: ${PRICE_ON_REQUEST_LABEL}`,
    `Notes: ${quote.notes?.trim() ? quote.notes.trim() : 'None'}`,
  ].join('\n');
  return openWhatsAppMessage(message, {
    context: 'rfq_form',
    item: quote.model,
  });
}

export function openProductOnDemandWhatsApp(requestedModel?: string) {
  const message = requestedModel?.trim()
    ? `Hi ${siteConfig.name} team, I would like to source "${requestedModel.trim()}" (${PRODUCT_ON_DEMAND_LABEL} / ${PRICE_ON_REQUEST_LABEL}).`
    : `Hi ${siteConfig.name} team, I am looking to source a custom model (${PRODUCT_ON_DEMAND_LABEL} / ${PRICE_ON_REQUEST_LABEL}).`;
  return openWhatsAppMessage(message, {
    context: 'product_on_demand',
    item: requestedModel?.trim() || 'custom',
  });
}

export function openGeneralWhatsApp(topic?: string) {
  const message = topic
    ? `Hi ${siteConfig.name} team, I would like a quote / information regarding ${topic}.`
    : `Hi ${siteConfig.name} team, I would like to request pricing and stock availability.`;
  return openWhatsAppMessage(message, {
    context: 'general_inquiry',
    item: topic,
  });
}
