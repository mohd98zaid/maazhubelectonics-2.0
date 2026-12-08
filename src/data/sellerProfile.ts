export interface SellerReview {
  id: string;
  author: string;
  authorAr: string;
  date: string;
  dateAr: string;
  rating: number;
  verified: boolean;
  comment: string;
  commentAr: string;
  productId?: string;
  productLabel?: string;
  productLabelAr?: string;
}

export interface StarBreakdownItem {
  stars: number;
  percent: number;
}

export const SELLER_PROFILE = {
  sellerName: 'MAAZ HUB ELECTRONICS TRADING LLC',
  sellerNameAr: 'معاذ هاب لتجارة الإلكترونيات ش.ذ.م.م',
  rating: 4.8,
  ratingsCount: 376,
  reviewsCount: 272,
  positiveRatingPercent: '86%',
  customersLast90Days: '5K+',
  productAsDescribedPercent: '90%',
  partnerSince: 'Est. 2013',
  partnerSinceAr: 'منذ 2013',
  partnerTenure: '13+ Years Trusted UAE & GCC Supplier',
  partnerTenureAr: 'أكثر من 13 عاماً كمورد موثوق في الإمارات والخليج',
  activeListingsLabel: '400+ Products Across UAE & GCC',
  activeListingsLabelAr: 'أكثر من 400 منتج عبر الإمارات والخليج',
  starBreakdown: [
    { stars: 5, percent: 81 },
    { stars: 4, percent: 5 },
    { stars: 3, percent: 2 },
    { stars: 2, percent: 1 },
    { stars: 1, percent: 11 },
  ] satisfies readonly StarBreakdownItem[],
} as const;

export const SELLER_REVIEWS: readonly SellerReview[] = [
  {
    id: 'mh-sel-rev-1',
    author: 'Rahul S.',
    authorAr: 'راهول س.',
    date: 'Nov 23, 2026',
    dateAr: '23 نوفمبر 2026',
    rating: 5,
    verified: true,
    comment: 'Amazing product, great service',
    commentAr: 'منتج ممتاز وخدمة رائعة وسريعة',
    productLabel: 'Verified UAE Buyer',
    productLabelAr: 'مشتري موثق في الإمارات',
  },
  {
    id: 'mh-sel-rev-2',
    author: 'Verified Buyer',
    authorAr: 'مشتري موثق',
    date: 'Nov 26, 2026',
    dateAr: '26 نوفمبر 2026',
    rating: 5,
    verified: true,
    comment: 'Excellent',
    commentAr: 'ممتاز جداً',
    productLabel: 'Verified UAE Buyer',
    productLabelAr: 'مشتري موثق في الإمارات',
  },
  {
    id: 'mh-sel-rev-3',
    author: 'Verified Buyer',
    authorAr: 'مشتري موثق',
    date: 'Dec 3, 2026',
    dateAr: '3 ديسمبر 2026',
    rating: 5,
    verified: true,
    comment:
      "Got a pre activated product but doesn't matter as the seller is giving warranty for 1 year",
    commentAr:
      'وصل المنتج مفعلاً مسبقاً ولكن البائع قدم ضماناً كاملاً لمدة سنة واحدة بتعامل احترافي',
    productLabel: 'Verified UAE Buyer',
    productLabelAr: 'مشتري موثق في الإمارات',
  },
  {
    id: 'mh-prod-rev-sigma-1',
    author: 'Jose D.',
    authorAr: 'جوزيه د.',
    date: 'UAE Verified Buyer',
    dateAr: 'مشتري موثق في الإمارات',
    rating: 5,
    verified: true,
    comment: 'Sharp images, fast autofocus, and authentic original product.',
    commentAr: 'صور حادة وتركيز تلقائي سريع ومنتج أصلي مضمون.',
    productId: 'mh-lns-sigma-2470',
    productLabel: 'SIGMA 24-70mm F2.8 DG DN II | Art',
    productLabelAr: 'SIGMA 24-70mm F2.8 DG DN II | Art',
  },
  {
    id: 'mh-prod-rev-sigma-2',
    author: 'Ranga P.',
    authorAr: 'رانجا ب.',
    date: 'UAE Verified Buyer',
    dateAr: 'مشتري موثق في الإمارات',
    rating: 5,
    verified: true,
    comment: 'Excellent aperture ring and build quality. Arrived cleanly packaged.',
    commentAr: 'جودة تصنيع عالية وحلقة فتحة عدسة ممتازة مع تغليف متقن.',
    productId: 'mh-lns-sigma-2470',
    productLabel: 'SIGMA 24-70mm F2.8 DG DN II | Art',
    productLabelAr: 'SIGMA 24-70mm F2.8 DG DN II | Art',
  },
  {
    id: 'mh-prod-rev-dji-1',
    author: 'Yasser J.',
    authorAr: 'ياسر ج.',
    date: 'UAE Verified Buyer',
    dateAr: 'مشتري موثق في الإمارات',
    rating: 5,
    verified: true,
    comment:
      'Super smooth 4K/240fps stabilization and crisp low-light video performance.',
    commentAr: 'تثبيت سلس جداً بدقة 4K/240fps وأداء واضح في الإضاءة المنخفضة.',
    productId: 'mh-cam-dji-pocket4',
    productLabel: 'DJI Osmo Pocket 4 Creator Combo',
    productLabelAr: 'DJI Osmo Pocket 4 Creator Combo',
  },
] as const;
