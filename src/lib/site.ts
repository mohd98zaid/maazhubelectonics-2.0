import { siteMeta } from '@/lib/siteMeta';

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface FooterLinkGroup {
  title: string;
  links: NavLinkItem[];
}

const rawSellerWhatsApp = import.meta.env?.VITE_SELLER_WHATSAPP?.trim();
const sanitizedEnvWhatsApp = rawSellerWhatsApp
  ? rawSellerWhatsApp.replace(/[\s+()-]/g, '')
  : '';
export const SELLER_WHATSAPP =
  sanitizedEnvWhatsApp &&
  !sanitizedEnvWhatsApp.includes('X') &&
  /^\d{8,15}$/.test(sanitizedEnvWhatsApp)
    ? sanitizedEnvWhatsApp
    : siteMeta.whatsappNumber;

const rawAdminPasscodeHash =
  import.meta.env?.VITE_ADMIN_PASSCODE_SHA256?.trim().toLowerCase() ?? '';
const DEFAULT_ADMIN_PASSCODE_SHA256 =
  '801238cc2187e92b19d2cb404bfc09eed464eebbe0d65ef6829b51c3c58959ad';
const ACTIVE_ADMIN_PASSCODE_SHA256 = /^[a-f0-9]{64}$/.test(rawAdminPasscodeHash)
  ? rawAdminPasscodeHash
  : DEFAULT_ADMIN_PASSCODE_SHA256;

async function sha256Hex(value: string): Promise<string> {
  const encoded = new TextEncoder().encode(value);
  const digest = await globalThis.crypto.subtle.digest('SHA-256', encoded);
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('');
}

export async function verifyAdminPasscode(input: string): Promise<boolean> {
  if (!input || !globalThis.crypto?.subtle) return false;
  const inputHash = await sha256Hex(input);
  return inputHash === ACTIVE_ADMIN_PASSCODE_SHA256;
}
export const isPlaceholderWhatsApp =
  SELLER_WHATSAPP.includes('X') || !/^\d{8,15}$/.test(SELLER_WHATSAPP);
export const isDemoMode = isPlaceholderWhatsApp;

export const ADMIN_PATH = '/iamadmin';
export const SERVICE_PATH = '/service';
export const PRICE_ON_REQUEST_LABEL = 'Price on request';
export const PRODUCT_ON_DEMAND_LABEL = 'Product on demand';

export const siteConfig = {
  ...siteMeta,
  navLinks: [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about' },
    { label: 'Brands', href: '/brands' },
    { label: 'Categories', href: '/categories' },
    { label: 'Products', href: '/products' },
    { label: 'Guides', href: '/guides' },
    { label: 'Contact Us', href: '/contact' },
  ] satisfies NavLinkItem[],
  footerGroups: [
    {
      title: 'Company & Locations',
      links: [
        { label: 'About Us', href: '/about' },
        { label: 'Our Brands', href: '/brands' },
        { label: 'Dubai / Deira Desk', href: '/dubai' },
        { label: 'UAE & GCC Supply', href: '/uae-gcc' },
        { label: 'Quality Process', href: '/about#process' },
      ],
    },
    {
      title: 'Catalog & Guides',
      links: [
        { label: 'All Products', href: '/products' },
        { label: 'Product Categories', href: '/categories' },
        { label: 'Buying Guides', href: '/guides' },
        { label: 'Product on Demand', href: '/contact?topic=product-on-demand' },
      ],
    },
    {
      title: 'Support & Legal',
      links: [
        { label: 'After-Sales & Repair', href: '/service' },
        { label: 'Contact Us', href: '/contact' },
        { label: 'Request Price List', href: '/contact?topic=price-list' },
        { label: 'Terms of Service', href: '/terms' },
        { label: 'Return Policy', href: '/returns' },
      ],
    },
  ] satisfies FooterLinkGroup[],
} as const;
