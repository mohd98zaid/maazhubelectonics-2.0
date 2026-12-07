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
}

export const SPOTLIGHT_BRANDS: readonly SpotlightBrand[] = [
  {
    name: 'Sony',
    monogram: 'SONY',
    sectorLabel: 'Imaging · Audio · Gaming',
    description:
      'From Alpha mirrorless cameras and G Master optics to pro audio and PlayStation ecosystems — high-velocity global B2B demand.',
    tags: ['Imaging', 'Audio', 'Gaming'],
    catalogBrand: 'Sony',
  },
  {
    name: 'Fujifilm',
    monogram: 'FUJIFILM',
    sectorLabel: 'Cameras · Instant',
    description:
      'X-Series mirrorless bodies, GFX medium-format rigs, and Instax instant cameras stocked for studios and wholesale partners.',
    tags: ['Cameras', 'Mirrorless', 'Instant'],
    catalogBrand: 'Fujifilm',
  },
  {
    name: 'OM System',
    monogram: 'OM SYSTEM',
    sectorLabel: 'Mirrorless · Outdoor',
    description:
      'Weather-sealed Micro Four Thirds bodies and rugged M.Zuiko lenses built for wildlife, travel, and field production.',
    tags: ['Mirrorless', 'Outdoor'],
  },
  {
    name: 'Clicks',
    monogram: 'CLICKS',
    sectorLabel: 'Mobile Accessories',
    description:
      'Tactile physical keyboard cases turning modern smartphones into mobile productivity rigs for creators and resellers.',
    tags: ['Accessories', 'Mobile'],
  },
] as const;

export const PORTFOLIO_BRANDS: readonly PortfolioBrand[] = [
  // All 16 Whizz FZE Brands
  {
    name: 'Sony',
    monogram: 'SONY',
    categoryLine: 'Audio · Imaging · Gaming',
    sector: 'Imaging & Optics',
    catalogBrand: 'Sony',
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
    name: 'Fujifilm',
    monogram: 'FUJIFILM',
    categoryLine: 'Cameras · Instant',
    sector: 'Imaging & Optics',
    catalogBrand: 'Fujifilm',
  },
  {
    name: 'OM System',
    monogram: 'OM',
    categoryLine: 'Mirrorless Cameras',
    sector: 'Imaging & Optics',
  },
  {
    name: 'Canon',
    monogram: 'CANON',
    categoryLine: 'Cameras · Printing',
    sector: 'Imaging & Optics',
    catalogBrand: 'Canon',
  },
  {
    name: 'Nikon',
    monogram: 'NIKON',
    categoryLine: 'Cameras · Optics',
    sector: 'Imaging & Optics',
    catalogBrand: 'Nikon',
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
    categoryLine: 'Smart Tech · Gaming',
    sector: 'Audio & Smart Tech',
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
  {
    name: 'PlayStation',
    monogram: 'PS5',
    categoryLine: 'Gaming Consoles & Games',
    sector: 'Gaming & Consoles',
    catalogBrand: 'PlayStation',
  },
  {
    name: 'Clicks',
    monogram: 'CLICKS',
    categoryLine: 'Mobile Accessories',
    sector: 'Audio & Smart Tech',
  },
  // Additional Maaz Hub Camera, Gaming & Tech Brands
  {
    name: 'Sigma',
    monogram: 'SIGMA',
    categoryLine: 'Art & Cine Lenses',
    sector: 'Imaging & Optics',
    catalogBrand: 'Sigma',
  },
  {
    name: 'DJI',
    monogram: 'DJI',
    categoryLine: 'Gimbals · Action · Drones',
    sector: 'Imaging & Optics',
    catalogBrand: 'DJI',
  },
  {
    name: 'Leica',
    monogram: 'LEICA',
    categoryLine: 'Precision Optics',
    sector: 'Imaging & Optics',
  },
  {
    name: 'Panasonic',
    monogram: 'LUMIX',
    categoryLine: 'Cinema & Mirrorless',
    sector: 'Imaging & Optics',
  },
  {
    name: 'Xbox',
    monogram: 'XBOX',
    categoryLine: 'Gaming Consoles',
    sector: 'Gaming & Consoles',
    catalogBrand: 'Xbox',
  },
  {
    name: 'Nintendo',
    monogram: 'NINTENDO',
    categoryLine: 'Handhelds · Games',
    sector: 'Gaming & Consoles',
    catalogBrand: 'Nintendo',
  },
  {
    name: 'Bose',
    monogram: 'BOSE',
    categoryLine: 'Acoustic Audio',
    sector: 'Audio & Smart Tech',
  },
  {
    name: 'Logitech',
    monogram: 'LOGI',
    categoryLine: 'Creator & Sim Gear',
    sector: 'Gaming & Consoles',
    catalogBrand: 'Logitech',
  },
] as const;

export const EXPORT_MARKETS: readonly string[] = [
  'UAE',
  'Saudi Arabia',
  'Kuwait',
  'Qatar',
  'Oman',
  'Bahrain',
  'Egypt',
  'Kenya',
  'Nigeria',
  'South Africa',
  'Tanzania',
  'Ghana',
  'Kazakhstan',
  'Uzbekistan',
  'Azerbaijan',
  'Georgia',
  'India',
  'Singapore',
  'Hong Kong',
  'Australia',
  'United Kingdom',
  'Germany',
  '+ 30 More',
] as const;
