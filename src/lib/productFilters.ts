import type {
  Product,
  ProductSortOption,
  StockStatus,
} from '@/types/store';

export interface ProductFilterState {
  brands: string[];
  availability: StockStatus[];
}

export function filterAndSortProducts(
  products: Product[],
  options: {
    filters: ProductFilterState;
    searchQuery: string;
    sort: ProductSortOption;
  },
): Product[] {
  const query = options.searchQuery.trim().toLowerCase();

  const filtered = products.filter((product) => {
    if (
      options.filters.brands.length > 0 &&
      !options.filters.brands.includes(product.brand)
    ) {
      return false;
    }
    if (
      options.filters.availability.length > 0 &&
      !options.filters.availability.includes(product.stockStatus)
    ) {
      return false;
    }
    if (query.length > 0) {
      const searchable =
        `${product.name} ${product.brand} ${product.category} ${product.shortSpecs}`.toLowerCase();
      if (!searchable.includes(query)) {
        return false;
      }
    }
    return true;
  });

  const sorted = [...filtered];
  switch (options.sort) {
    case 'name-asc':
      sorted.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case 'rating':
      sorted.sort((a, b) => b.rating - a.rating);
      break;
    case 'newest':
    default:
      sorted.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      );
      break;
  }
  return sorted;
}
