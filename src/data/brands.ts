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

export const BRAND_SECTOR_LABELS_AR: Record<BrandSector, string> = {
  All: 'الكل',
  'Imaging & Optics': 'التصوير والعدسات',
  'Gaming & Consoles': 'الألعاب وأجهزة التحكم',
  'Audio & Smart Tech': 'الصوتيات والتقنية الذكية',
  'Appliances & Print': 'الأجهزة المنزلية والطباعة',
};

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

export const SERVICE_REGIONS_AR: readonly string[] = [
  'دبي، الإمارات',
  'أبوظبي، الإمارات',
  'الشارقة والإمارات الشمالية',
  'المملكة العربية السعودية',
  'قطر',
  'الكويت',
  'سلطنة عُمان',
  'البحرين',
] as const;

export const SPOTLIGHT_BRANDS_AR: Record<
  string,
  { sectorLabel: string; description: string; tags: readonly string[] }
> = {
  Sony: {
    sectorLabel: 'تصوير · عدسات · ألعاب',
    description:
      'كاميرات سوني Alpha كاملة الإطار وعدسات G Master ومعدات السينما المطلوبة في الإمارات ودول الخليج.',
    tags: ['التصوير', 'G Master', 'الأكثر طلباً في الإمارات'],
  },
  DJI: {
    sectorLabel: 'مثبتات · فلوق · أكشن',
    description:
      'باقات Osmo Pocket 4 Creator وكاميرات Osmo Action 6 وميكروفونات DJI Mic Mini بضمان معتمد.',
    tags: ['مثبتات', 'كاميرات حركة', 'صوتيات'],
  },
  SIGMA: {
    sectorLabel: 'عدسات Art وContemporary',
    description:
      'عدسات زوم F2.8 عالية الدقة مثل 24-70mm Art II و18-50mm لكاميرات سوني E-Mount.',
    tags: ['عدسات Art', 'E-Mount'],
  },
  FUJIFILM: {
    sectorLabel: 'كاميرات · تصوير فوري Instax',
    description:
      'كاميرات Instax Mini EVO الهجينة وأفلام التصوير الفوري الأصلية في دبي والإمارات والخليج.',
    tags: ['تصوير فوري', 'ميرورليس'],
  },
};

export const BRAND_CATEGORY_LINE_AR: Record<string, string> = {
  Canon: 'كاميرات · عدسات الفئة L · طابعات',
  Sony: 'كاميرات Alpha · عدسات G Master · ألعاب',
  FUJIFILM: 'كاميرات · أفلام Instax',
  DJI: 'Osmo Pocket · أكشن · ميكروفون لاسلكي',
  Insta360: 'كاميرات 8K 360 · أطقم تصوير',
  SIGMA: 'عدسات Art وContemporary',
  Tamron: 'عدسات زوم لكاميرات الميرورليس',
  Nikon: 'كاميرات الفئة Z · عدسات NIKKOR',
  Panasonic: 'معدات تصوير · بطاريات استوديو',
  GoPro: 'Max2 بدقة 8K 360 · حوامل أكشن',
  Kodak: 'كاميرات PIXPRO الرقمية',
  RODE: 'ميكروفونات احترافية · أنظمة عزل رياح',
  ZOOM: 'مسجلات صوت رقمية ميدانية',
  'Zhiyun-Tech': 'مثبتات كاميرا WEEBILL',
  Transcend: 'أقراص تخزين متينة · ذواكر',
  Microsoft: 'وحدات تحكم Elite · ملحقات',
  XBOX: 'وحدات تحكم Series · معدات ألعاب',
  'INSOMNIAC GAMES': 'ألعاب PlayStation أصلية',
  GAEMS: 'شاشات ألعاب HD محمولة',
  bebouze: 'شاشات ألعاب Vanguard محمولة',
  'OM System': 'كاميرات ميرورليس مقاومة للعوامل الجوية',
  Leica: 'بصريات دقيقة وعدسات فائقة',
  JBL: 'أنظمة صوت وسماعات',
  Marshall: 'أنظمة صوت ومكبرات كلاسيكية',
  Bose: 'صوتيات عالية النقاء',
  Garmin: 'أجهزة GPS وساعات ذكية',
  Apple: 'تقنية ذكية وأجهزة رقمية',
  Samsung: 'شاشات وتقنية ذكية',
  Clicks: 'لوحات مفاتيح وحافظات للهاتف',
  PlayStation: 'أجهزة كونسول وألعاب',
  Nintendo: 'أجهزة محمولة وألعاب',
  Logitech: 'معدات صناع المحتوى والمحاكاة',
  Dyson: 'أجهزة منزلية متطورة',
  Philips: 'أجهزة منزلية وعناية',
  Braun: 'أجهزة منزلية وعناية شخصية',
  Epson: 'طابعات وأجهزة عرض بروجيكتور',
};
