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

export interface ServiceRequestInput {
  ticketId: string;
  name: string;
  phone: string;
  email?: string;
  location: string;
  serviceType: string;
  category: string;
  brand: string;
  productName: string;
  serialNumber?: string;
  purchaseDate: string;
  purchasedFrom: string;
  invoiceRef?: string;
  serviceMethod: string;
  issueDescription: string;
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

const WA_DIVIDER = '----------------------------------------';

export function buildProductWhatsAppMessage(
  product: Product,
  quantity = 1,
): string {
  const safeQty = Math.max(1, quantity);
  return [
    '*PRODUCT QUOTE INQUIRY*',
    `*${siteConfig.name}*`,
    WA_DIVIDER,
    `• *Product:* ${product.name}`,
    `• *Brand:* ${product.brand}`,
    `• *Quantity:* ${safeQty}`,
    `• *Availability:* ${product.stockStatus}`,
    `• *Pricing:* ${PRICE_ON_REQUEST_LABEL}`,
    WA_DIVIDER,
    '*Product Link:*',
    `${siteConfig.siteUrl}/products/${getProductSlug(product)}`,
    '',
    '_Please share live pricing, availability & UAE/GCC delivery timeline._',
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
    `*${requestType.toUpperCase()}*`,
    `*${siteConfig.name}*`,
    WA_DIVIDER,
    '*Customer Details*',
    `• *Name:* ${quote.name}`,
    `• *Company / Studio:* ${quote.company.trim() || 'Individual Buyer'}`,
    `• *Location:* ${quote.country}`,
    '',
    '*Hardware Requested*',
    `• *Brand / Line:* ${quote.brand.trim() || 'Any'}`,
    `• *Model / SKU:* \`${quote.model}\``,
    `• *Quantity:* ${quote.quantity.trim() || '1'}`,
    `• *Pricing:* ${PRICE_ON_REQUEST_LABEL}`,
    '',
    '*Additional Notes*',
    quote.notes?.trim() ? quote.notes.trim() : 'None',
    WA_DIVIDER,
    `_Sent via ${siteConfig.domain}_`,
  ].join('\n');
  return openWhatsAppMessage(message, {
    context: 'rfq_form',
    item: quote.model,
  });
}

export function openProductOnDemandWhatsApp(requestedModel?: string) {
  const hasModel = Boolean(requestedModel?.trim());
  const message = [
    `*${PRODUCT_ON_DEMAND_LABEL.toUpperCase()} REQUEST*`,
    `*${siteConfig.name}*`,
    WA_DIVIDER,
    ...(hasModel
      ? [`• *Requested Model:* \`${requestedModel!.trim()}\``]
      : ['• *Requested Model:* Custom Sourcing Inquiry']),
    `• *Inquiry Type:* ${PRODUCT_ON_DEMAND_LABEL} (${PRICE_ON_REQUEST_LABEL})`,
    '',
    '_Please confirm sourcing availability, lead time & UAE/GCC quote._',
  ].join('\n');
  return openWhatsAppMessage(message, {
    context: 'product_on_demand',
    item: requestedModel?.trim() || 'custom',
  });
}

export function openGeneralWhatsApp(topic?: string) {
  const message = [
    '*SALES & AVAILABILITY INQUIRY*',
    `*${siteConfig.name}*`,
    WA_DIVIDER,
    ...(topic ? [`• *Topic:* ${topic}`] : ['• *Topic:* Live Stock & Price Inquiry']),
    '',
    `_Hi ${siteConfig.shortName} team, please share availability and pricing details._`,
  ].join('\n');
  return openWhatsAppMessage(message, {
    context: 'general_inquiry',
    item: topic,
  });
}

export function buildServiceTicketSummary(input: ServiceRequestInput): string {
  return [
    '*AFTER-SALES & REPAIR SERVICE TICKET*',
    `*${siteConfig.name}*`,
    WA_DIVIDER,
    `• *Ticket Ref:* \`${input.ticketId}\``,
    `• *Request Type:* ${input.serviceType}`,
    `• *Service Handover:* ${input.serviceMethod}`,
    '',
    '*Customer Details*',
    `• *Name:* ${input.name}`,
    `• *Phone / WhatsApp:* ${input.phone}`,
    `• *Email:* ${input.email?.trim() || 'Not provided'}`,
    `• *Location:* ${input.location}`,
    '',
    '*Product & Purchase Info*',
    `• *Category:* ${input.category}`,
    `• *Brand:* ${input.brand}`,
    `• *Product / Model:* ${input.productName}`,
    `• *Serial Number:* \`${input.serialNumber?.trim() || 'Not provided'}\``,
    `• *Date of Purchase:* ${input.purchaseDate}`,
    `• *Purchased From:* ${input.purchasedFrom}`,
    `• *Invoice / Order Ref:* \`${input.invoiceRef?.trim() || 'Not provided'}\``,
    '',
    '*Issue / Complaint Description*',
    input.issueDescription,
    WA_DIVIDER,
    `_Submitted via ${siteConfig.domain}/service_`,
  ].join('\n');
}

export function openServiceRequestWhatsApp(input: ServiceRequestInput) {
  trackSeoEvent('service_request_submit', {
    request_type: input.serviceType,
    category: input.category,
    brand: input.brand,
  });
  const summary = buildServiceTicketSummary(input);
  return openWhatsAppMessage(summary, {
    context: 'after_sales_service',
    item: `${input.brand} ${input.productName}`,
  });
}
