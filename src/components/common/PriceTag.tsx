import { useLocation } from 'react-router-dom';
import { AR_STRINGS } from '@/lib/i18n/ar';
import { isArabicPathname } from '@/lib/seo/canonical';
import { PRICE_ON_REQUEST_LABEL } from '@/lib/site';
import { cn } from '@/lib/utils';

export interface PriceTagProps {
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Displays "Price on request" (or Arabic counterpart on /ar routes) consistently
 * across product cards, Quick View, and detail views.
 */
export function PriceTag({ label, size = 'md', className }: PriceTagProps) {
  const { pathname } = useLocation();
  const isArabic = isArabicPathname(pathname);
  const resolvedLabel =
    label ?? (isArabic ? AR_STRINGS.labels.priceOnRequest : PRICE_ON_REQUEST_LABEL);

  return (
    <div className={cn('flex flex-wrap items-center gap-2', className)}>
      <span
        className={cn(
          'inline-flex items-center rounded-pill border border-lime/35 bg-surface-raised px-2.5 py-0.5 font-semibold text-lime',
          size === 'lg' ? 'px-3.5 py-1 text-base' : size === 'sm' ? 'text-xs' : 'text-sm',
        )}
      >
        {resolvedLabel}
      </span>
    </div>
  );
}
