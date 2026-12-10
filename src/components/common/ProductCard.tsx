import { Link, useLocation } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  AR_STRINGS,
  getArabicProductCopy,
  getArabicTag,
} from '@/lib/i18n/ar';
import { isArabicPathname } from '@/lib/seo/canonical';
import { getProductSlug } from '@/lib/seo/slug';
import { buildProductImageAlt } from '@/lib/seo/structuredData';
import { cn } from '@/lib/utils';
import type { Product } from '@/types/store';
import { PriceTag } from './PriceTag';
import { RatingStars } from './RatingStars';

export interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
  showQuickView?: boolean;
  priority?: boolean;
  className?: string;
}

/**
 * Clean catalog product card with studio photography, stock badge, "Price on request",
 * and Quick View trigger (no shopping cart or numeric prices).
 */
export function ProductCard({
  product,
  onQuickView,
  showQuickView = false,
  priority = false,
  className,
}: ProductCardProps) {
  const { pathname } = useLocation();
  const isArabic = isArabicPathname(pathname);
  const localePrefix = isArabic ? '/ar' : '';
  const productHref = `${localePrefix}/products/${getProductSlug(product)}`;
  const isOutOfStock = product.stockStatus === 'Out of Stock';
  const imageSrc = product.images[0] ?? '/images/products/angle-detail.svg';
  const localizedCopy = isArabic ? getArabicProductCopy(product) : product;

  return (
    <article
      className={cn(
        'group flex flex-col justify-between rounded-card border border-border bg-surface p-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-lime/50 hover:shadow-lg hover:shadow-bg/60 sm:p-4',
        className,
      )}
    >
      <div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-input bg-text-primary">
          <Link
            to={productHref}
            className="block size-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <img
              src={imageSrc}
              alt={buildProductImageAlt(product)}
              width={product.imageWidth ?? 587}
              height={product.imageHeight ?? 800}
              loading={priority ? 'eager' : 'lazy'}
              fetchPriority={priority ? 'high' : undefined}
              decoding="async"
              className="size-full object-contain p-2 transition-transform duration-300 group-hover:scale-[1.04]"
            />
          </Link>

          <div className="pointer-events-none absolute top-2 left-2 flex flex-wrap gap-1.5">
            {isOutOfStock ? (
              <Badge variant="destructive">
                {isArabic ? AR_STRINGS.stockMap['Out of Stock'] : 'Out of Stock'}
              </Badge>
            ) : product.stockStatus === 'Pre Order' ? (
              <Badge variant="secondary">
                {isArabic ? AR_STRINGS.stockMap['Pre Order'] : 'Pre Order'}
              </Badge>
            ) : (
              <Badge>
                {isArabic ? AR_STRINGS.stockMap['In Stock'] : 'In Stock'}
              </Badge>
            )}
          </div>
        </div>

        <div className="mt-3 space-y-1">
          <div className="flex items-center justify-between gap-2">
            <span className="truncate text-caption font-medium text-text-muted">
              {product.brand}
            </span>
            <RatingStars
              rating={product.rating}
              reviewCount={product.reviewCount}
              className="shrink-0"
            />
          </div>

          <Link
            to={productHref}
            className="block rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <h3 className="line-clamp-1 text-sm font-semibold text-text-primary transition-colors group-hover:text-lime sm:text-base">
              {product.name}
            </h3>
          </Link>

          <p className="line-clamp-1 text-caption text-text-secondary">
            {localizedCopy.shortSpecs}
          </p>
        </div>
      </div>

      <div className="mt-3 space-y-2.5">
        <PriceTag size="sm" />

        {showQuickView && onQuickView ? (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => onQuickView(product)}
            className="min-h-11 w-full rounded-pill border-border text-xs font-semibold transition-all duration-200 hover:border-lime hover:text-lime active:scale-[0.98] sm:min-h-9"
          >
            {isArabic ? AR_STRINGS.labels.quickView : 'Quick View'}
          </Button>
        ) : product.tags[0] ? (
          <p className="text-caption text-text-muted">
            {isArabic ? getArabicTag(product.tags[0]) : product.tags[0]}
          </p>
        ) : null}
      </div>
    </article>
  );
}
