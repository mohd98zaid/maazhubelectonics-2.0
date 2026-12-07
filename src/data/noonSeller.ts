export interface SellerReview {
  id: string;
  author: string;
  date: string;
  rating: number;
  verified: boolean;
  comment: string;
  productId?: string;
  productLabel?: string;
}

export interface StarBreakdownItem {
  stars: number;
  percent: number;
}

export const NOON_SELLER_PROFILE = {
  sellerName: 'MAAZ HUB ELECTRONICS TRADING LLC',
  sellerId: 'p-18706',
  profileUrl: 'https://www.noon.com/en-ae/seller/p-18706?link_source=share_btn',
  catalogUrl: 'https://www.noon.com/uae-en/p-18706/',
  rating: 4.8,
  ratingsCount: 376,
  reviewsCount: 272,
  positiveRatingPercent: '86%',
  customersLast90Days: '5K+',
  productAsDescribedPercent: '90%',
  partnerSince: 'October 2019',
  partnerTenure: '7+ Years Partner on Noon UAE',
  activeListingsLabel: '400+ Products on Noon UAE',
  starBreakdown: [
    { stars: 5, percent: 81 },
    { stars: 4, percent: 5 },
    { stars: 3, percent: 2 },
    { stars: 2, percent: 1 },
    { stars: 1, percent: 11 },
  ] satisfies readonly StarBreakdownItem[],
} as const;

export const NOON_SELLER_REVIEWS: readonly SellerReview[] = [
  {
    id: 'noon-sel-rev-1',
    author: 'Rahul S.',
    date: 'Nov 23, 2026',
    rating: 5,
    verified: true,
    comment: 'Amazing product, great service',
    productLabel: 'Verified Noon Buyer',
  },
  {
    id: 'noon-sel-rev-2',
    author: 'Verified Buyer',
    date: 'Nov 26, 2026',
    rating: 5,
    verified: true,
    comment: 'Excellent',
    productLabel: 'Verified Noon Buyer',
  },
  {
    id: 'noon-sel-rev-3',
    author: 'Verified Buyer',
    date: 'Dec 3, 2026',
    rating: 5,
    verified: true,
    comment:
      "Got a pre activated product but doesn't matter as the seller is giving warranty for 1 year",
    productLabel: 'Verified Noon Buyer',
  },
  {
    id: 'noon-prod-rev-sigma-1',
    author: 'Jose D.',
    date: 'Noon UAE Verified',
    rating: 5,
    verified: true,
    comment: 'Sharp images, fast autofocus, and authentic original product.',
    productId: 'mh-lns-sigma-2470',
    productLabel: 'SIGMA 24-70mm F2.8 DG DN II | Art',
  },
  {
    id: 'noon-prod-rev-sigma-2',
    author: 'Ranga P.',
    date: 'Noon UAE Verified',
    rating: 5,
    verified: true,
    comment: 'Excellent aperture ring and build quality. Arrived cleanly packaged.',
    productId: 'mh-lns-sigma-2470',
    productLabel: 'SIGMA 24-70mm F2.8 DG DN II | Art',
  },
  {
    id: 'noon-prod-rev-dji-1',
    author: 'Yasser J.',
    date: 'Noon UAE Verified',
    rating: 5,
    verified: true,
    comment:
      'Super smooth 4K/240fps stabilization and crisp low-light video performance.',
    productId: 'mh-cam-dji-pocket4',
    productLabel: 'DJI Osmo Pocket 4 Creator Combo',
  },
] as const;
