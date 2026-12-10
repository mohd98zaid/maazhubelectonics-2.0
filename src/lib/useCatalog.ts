import { useEffect, useState } from 'react';
import {
  listProducts,
  listSellerProducts,
  PRODUCTS_UPDATED_EVENT,
  type ListProductsOptions,
} from '@/lib/productService';
import type { Product } from '@/types/store';

export function useCatalog(options: ListProductsOptions = {}) {
  const includeUnpublished = Boolean(options.includeUnpublished);
  const [products, setProducts] = useState<Product[]>(() =>
    listProducts({ includeUnpublished }),
  );
  const [sellerProducts, setSellerProducts] = useState<Product[]>(() =>
    listSellerProducts(),
  );

  useEffect(() => {
    const refresh = () => {
      setProducts(listProducts({ includeUnpublished }));
      setSellerProducts(listSellerProducts());
    };

    window.addEventListener(PRODUCTS_UPDATED_EVENT, refresh);
    window.addEventListener('storage', refresh);

    return () => {
      window.removeEventListener(PRODUCTS_UPDATED_EVENT, refresh);
      window.removeEventListener('storage', refresh);
    };
  }, [includeUnpublished]);

  return { products, sellerProducts };
}
