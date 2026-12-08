import { siteMeta } from '@/lib/siteMeta';

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface FooterLinkGroup {
  title: string;
  links: NavLinkItem[];
}

const rawSellerWhatsApp = import.meta.env.VITE_SELLER_WHATSAPP?.trim();
const sanitizedEnvWhatsApp = rawSellerWhatsApp
  ? rawSellerWhatsApp.replace(/[\s+()-]/g, '')
  : '';
export const SELLER_WHATSAPP =
  sanitizedEnvWhatsApp &&
  !sanitizedEnvWhatsApp.includes('X') &&
  /^\d{8,15}$/.test(sanitizedEnvWhatsApp)
    ? sanitizedEnvWhatsApp
    : siteMeta.whatsappNumber;

const rawAdminPasscode = import.meta.env.VITE_ADMIN_PASSCODE?.trim();
export const ADMIN_PASSCODE =
  rawAdminPasscode && rawAdminPasscode.length > 0 ? rawAdminPasscode : 'changeme';

export const isDefaultAdminPasscode = ADMIN_PASSCODE === 'changeme';
export const isPlaceholderWhatsApp =
  SELLER_WHATSAPP.includes('X') || !/^\d{8,15}$/.test(SELLER_WHATSAPP);
export const isDemoMode = isPlaceholderWhatsApp;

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
        { label: 'العربية (UAE & GCC)', href: '/ar' },
      ],
    },
    {
      title: 'Support & Admin',
      links: [
        { label: 'Contact Us', href: '/contact' },
        { label: 'Request Price List', href: '/contact?topic=price-list' },
        { label: 'Terms of Service', href: '/terms' },
        { label: 'Return Policy', href: '/returns' },
        { label: 'Seller Admin', href: '/admin' },
      ],
    },
  ] satisfies FooterLinkGroup[],
} as const;
