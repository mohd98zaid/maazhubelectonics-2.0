export const PRODUCT_CATEGORIES = [
  'Cameras',
  'Lenses',
  'Consoles',
  'Games',
  'Accessories',
] as const;

export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number];

export const STOCK_STATUSES = [
  'In Stock',
  'Pre Order',
  'Out of Stock',
] as const;

export type StockStatus = (typeof STOCK_STATUSES)[number];

export type ProductSortOption = 'relevance' | 'newest' | 'rating' | 'name-asc';

export interface ProductSpecification {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug?: string;
  name: string;
  brand: string;
  category: ProductCategory;
  price: number;
  oldPrice?: number;
  rating: number;
  reviewCount?: number;
  shortSpecs: string;
  description: string;
  specifications?: ProductSpecification[];
  modelNumber?: string;
  sku?: string;
  gtin?: string;
  warranty?: string;
  images: string[];
  imageWidth?: number;
  imageHeight?: number;
  stockStatus: StockStatus;
  tags: string[];
  seoTitle?: string;
  seoDescription?: string;
  published?: boolean;
  createdAt: string;
  updatedAt?: string;
  source?: 'base' | 'seller';
}
