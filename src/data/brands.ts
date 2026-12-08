export type BrandSector =
  | 'All'
  | 'Imaging & Optics'
  | 'Gaming & Consoles'
  | 'Audio & Smart Tech'
  | 'Appliances & Print';

export const BRAND_SECTORS: readonly BrandSector[] = [
  'All',
  'Imaging & Optics',
  'Gaming & Consoles',
  'Audio & Smart Tech',
  'Appliances & Print',
] as const;

export interface SpotlightBrand {
  name: string;
  monogram: string;
  sectorLabel: string;
  description: string;
  tags: readonly string[];
  catalogBrand?: string;
}

export interface PortfolioBrand {
  name: string;
  monogram: string;
  categoryLine: string;
  sector: Exclude<BrandSector, 'All'>;
  catalogBrand?: string;
  featuredPartner?: boolean;
}

export const SPOTLIGHT_BRANDS: readonly SpotlightBrand[] = [
  {
    name: 'Sony',
    monogram: 'SONY',
    sectorLabel: 'Imaging · Optics · Gaming',
    description:
      'Alpha full-frame mirrorless cameras, G Master lenses, and cinema gear - popular across our UAE & GCC storefront and direct inquiries.',
    tags: ['Imaging', 'G Master', 'UAE Top Brand'],
    catalogBrand: 'Sony',
  },
  {
    name: 'DJI',
    monogram: 'DJI',
    sectorLabel: 'Gimbals · Vlog · Action',
    description:
      'Osmo Pocket 4 Creator Combos, Osmo Action 6 Adventure kits, and DJI Mic Mini wireless kits stocked with official warranty.',
    tags: ['Gimbals', 'Action', 'Audio'],
    catalogBrand: 'DJI',
  },
  {
    name: 'SIGMA',
    monogram: 'SIGMA',
    sectorLabel: 'Art & Contemporary Optics',
    description:
      'High-demand 24-70mm F2.8 DG DN II Art and 18-50mm F2.8 DC DN Contemporary lenses for Sony E-Mount creators.',
    tags: ['Art Lenses', 'E-Mount'],
    catalogBrand: 'SIGMA',
  },
  {
    name: 'FUJIFILM',
    monogram: 'FUJIFILM',
    sectorLabel: 'Cameras · Instax Instant',
    description:
      'Instax Mini EVO hybrid instant cameras and genuine Instax film packs supplied across Dubai, UAE, and GCC.',
    tags: ['Instant', 'Mirrorless'],
    catalogBrand: 'FUJIFILM',
  },
] as const;

export const PORTFOLIO_BRANDS: readonly PortfolioBrand[] = [
  // Core 20 Brands in the Maaz Hub Verified UAE & GCC Catalog
  {
    name: 'Canon',
    monogram: 'CANON',
    categoryLine: 'Cameras · L-Series Lenses · Printing',
    sector: 'Imaging & Optics',
    catalogBrand: 'Canon',
    featuredPartner: true,
  },
  {
    name: 'Sony',
    monogram: 'SONY',
    categoryLine: 'Alpha Cameras · G Master · Gaming',
    sector: 'Imaging & Optics',
    catalogBrand: 'Sony',
    featuredPartner: true,
  },
  {
    name: 'FUJIFILM',
    monogram: 'FUJIFILM',
    categoryLine: 'Cameras · Instax Film',
    sector: 'Imaging & Optics',
    catalogBrand: 'FUJIFILM',
    featuredPartner: true,
  },
  {
    name: 'DJI',
    monogram: 'DJI',
    categoryLine: 'Osmo Pocket · Action · Wireless Mic',
    sector: 'Imaging & Optics',
    catalogBrand: 'DJI',
    featuredPartner: true,
  },
  {
    name: 'Insta360',
    monogram: 'INSTA360',
    categoryLine: '8K 360 Cameras · Gimbal Bundles',
    sector: 'Imaging & Optics',
    catalogBrand: 'Insta360',
    featuredPartner: true,
  },
  {
    name: 'SIGMA',
    monogram: 'SIGMA',
    categoryLine: 'Art & Contemporary Lenses',
    sector: 'Imaging & Optics',
    catalogBrand: 'SIGMA',
    featuredPartner: true,
  },
  {
    name: 'Tamron',
    monogram: 'TAMRON',
    categoryLine: 'Mirrorless Zoom Optics',
    sector: 'Imaging & Optics',
    catalogBrand: 'Tamron',
    featuredPartner: true,
  },
  {
    name: 'Nikon',
    monogram: 'NIKON',
    categoryLine: 'Z-Series Bodies · NIKKOR Lenses',
    sector: 'Imaging & Optics',
    catalogBrand: 'Nikon',
    featuredPartner: true,
  },
  {
    name: 'Panasonic',
    monogram: 'PANASONIC',
    categoryLine: 'Imaging · Studio Power Cells',
    sector: 'Imaging & Optics',
    catalogBrand: 'Panasonic',
    featuredPartner: true,
  },
  {
    name: 'GoPro',
    monogram: 'GOPRO',
    categoryLine: 'Max2 8K 360 · Action Mounts',
    sector: 'Imaging & Optics',
    catalogBrand: 'GoPro',
    featuredPartner: true,
  },
  {
    name: 'Kodak',
    monogram: 'KODAK',
    categoryLine: 'PIXPRO Digital Cameras',
    sector: 'Imaging & Optics',
    catalogBrand: 'Kodak',
    featuredPartner: true,
  },
  {
    name: 'RODE',
    monogram: 'RODE',
    categoryLine: 'Shotgun Mics · Blimp Systems',
    sector: 'Audio & Smart Tech',
    catalogBrand: 'RODE',
    featuredPartner: true,
  },
  {
    name: 'ZOOM',
    monogram: 'ZOOM',
    categoryLine: 'Digital Field Audio Recorders',
    sector: 'Audio & Smart Tech',
    catalogBrand: 'ZOOM',
    featuredPartner: true,
  },
  {
    name: 'Zhiyun-Tech',
    monogram: 'ZHIYUN',
    categoryLine: 'WEEBILL Gimbal Stabilizers',
    sector: 'Imaging & Optics',
    catalogBrand: 'Zhiyun-Tech',
    featuredPartner: true,
  },
  {
    name: 'Transcend',
    monogram: 'TRANSCEND',
    categoryLine: 'Rugged Backup Drives · Memory',
    sector: 'Audio & Smart Tech',
    catalogBrand: 'Transcend',
    featuredPartner: true,
  },
  {
    name: 'Microsoft',
    monogram: 'MICROSOFT',
    categoryLine: 'Elite Controllers · Accessories',
    sector: 'Gaming & Consoles',
    catalogBrand: 'Microsoft',
    featuredPartner: true,
  },
  {
    name: 'XBOX',
    monogram: 'XBOX',
    categoryLine: 'Series Controllers · Gaming Gear',
    sector: 'Gaming & Consoles',
    catalogBrand: 'XBOX',
    featuredPartner: true,
  },
  {
    name: 'INSOMNIAC GAMES',
    monogram: 'INSOMNIAC',
    categoryLine: 'PlayStation Physical Editions',
    sector: 'Gaming & Consoles',
    catalogBrand: 'INSOMNIAC GAMES',
    featuredPartner: true,
  },
  {
    name: 'GAEMS',
    monogram: 'GAEMS',
    categoryLine: 'Portable HD Gaming Monitors',
    sector: 'Gaming & Consoles',
    catalogBrand: 'GAEMS',
    featuredPartner: true,
  },
  {
    name: 'bebouze',
    monogram: 'BEBOUZE',
    categoryLine: 'Vanguard Portable Displays',
    sector: 'Gaming & Consoles',
    catalogBrand: 'bebouze',
    featuredPartner: true,
  },

  // Extended UAE & GCC Trading Portfolio Brands
  {
    name: 'OM System',
    monogram: 'OM',
    categoryLine: 'Weather-Sealed Mirrorless',
    sector: 'Imaging & Optics',
  },
  {
    name: 'Leica',
    monogram: 'LEICA',
    categoryLine: 'Precision Optics',
    sector: 'Imaging & Optics',
  },
  {
    name: 'JBL',
    monogram: 'JBL',
    categoryLine: 'Audio Systems',
    sector: 'Audio & Smart Tech',
  },
  {
    name: 'Marshall',
    monogram: 'MARSHALL',
    categoryLine: 'Audio Systems',
    sector: 'Audio & Smart Tech',
  },
  {
    name: 'Bose',
    monogram: 'BOSE',
    categoryLine: 'Acoustic Audio',
    sector: 'Audio & Smart Tech',
  },
  {
    name: 'Garmin',
    monogram: 'GARMIN',
    categoryLine: 'GPS · Wearables',
    sector: 'Audio & Smart Tech',
  },
  {
    name: 'Apple',
    monogram: 'APPLE',
    categoryLine: 'Smart Tech',
    sector: 'Audio & Smart Tech',
  },
  {
    name: 'Samsung',
    monogram: 'SAMSUNG',
    categoryLine: 'Smart Tech · Displays',
    sector: 'Audio & Smart Tech',
  },
  {
    name: 'Clicks',
    monogram: 'CLICKS',
    categoryLine: 'Mobile Keyboard Cases',
    sector: 'Audio & Smart Tech',
  },
  {
    name: 'PlayStation',
    monogram: 'PS5',
    categoryLine: 'Gaming Consoles & Games',
    sector: 'Gaming & Consoles',
  },
  {
    name: 'Nintendo',
    monogram: 'NINTENDO',
    categoryLine: 'Handhelds · Games',
    sector: 'Gaming & Consoles',
  },
  {
    name: 'Logitech',
    monogram: 'LOGI',
    categoryLine: 'Creator & Sim Gear',
    sector: 'Gaming & Consoles',
  },
  {
    name: 'Dyson',
    monogram: 'DYSON',
    categoryLine: 'Home Appliances',
    sector: 'Appliances & Print',
  },
  {
    name: 'Philips',
    monogram: 'PHILIPS',
    categoryLine: 'Home Appliances',
    sector: 'Appliances & Print',
  },
  {
    name: 'Braun',
    monogram: 'BRAUN',
    categoryLine: 'Home Appliances',
    sector: 'Appliances & Print',
  },
  {
    name: 'Epson',
    monogram: 'EPSON',
    categoryLine: 'Printing · Projectors',
    sector: 'Appliances & Print',
  },
] as const;

export const SERVICE_REGIONS: readonly string[] = [
  'Dubai, UAE',
  'Abu Dhabi, UAE',
  'Sharjah & Northern Emirates',
  'Saudi Arabia (KSA)',
  'Qatar',
  'Kuwait',
  'Oman',
  'Bahrain',
] as const;
