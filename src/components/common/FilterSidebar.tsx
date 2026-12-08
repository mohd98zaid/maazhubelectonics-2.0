import { useLocation } from 'react-router-dom';
import { Checkbox } from '@/components/ui/checkbox';
import { Separator } from '@/components/ui/separator';
import { AR_STRINGS } from '@/lib/i18n/ar';
import type { ProductFilterState } from '@/lib/productFilters';
import { isArabicPathname } from '@/lib/seo/canonical';
import { cn } from '@/lib/utils';
import { STOCK_STATUSES, type StockStatus } from '@/types/store';

export interface FilterSidebarProps {
  filters: ProductFilterState;
  availableBrands: string[];
  brandCounts: Record<string, number>;
  onChange: (next: ProductFilterState) => void;
  onClearAll: () => void;
  className?: string;
}

/**
 * Simple catalog filter sidebar for brand and stock availability (no category or price filters).
 */
export function FilterSidebar({
  filters,
  availableBrands,
  brandCounts,
  onChange,
  onClearAll,
  className,
}: FilterSidebarProps) {
  const { pathname } = useLocation();
  const isArabic = isArabicPathname(pathname);

  const toggleBrand = (brand: string) => {
    const exists = filters.brands.includes(brand);
    onChange({
      ...filters,
      brands: exists
        ? filters.brands.filter((b) => b !== brand)
        : [...filters.brands, brand],
    });
  };

  const toggleAvailability = (status: StockStatus) => {
    const exists = filters.availability.includes(status);
    onChange({
      ...filters,
      availability: exists
        ? filters.availability.filter((s) => s !== status)
        : [...filters.availability, status],
    });
  };

  return (
    <aside
      aria-label={isArabic ? AR_STRINGS.labels.filterCatalog : 'Product filters'}
      className={cn(
        'rounded-card border border-border bg-surface p-5',
        className,
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-base font-semibold text-text-primary">
          {isArabic ? AR_STRINGS.labels.filters : 'Filters'}
        </h2>
        <button
          type="button"
          onClick={onClearAll}
          className="inline-flex min-h-11 items-center rounded-pill px-2 text-caption font-medium text-text-secondary underline-offset-4 hover:text-lime hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:min-h-8"
        >
          {isArabic ? AR_STRINGS.labels.clearAll : 'Clear All'}
        </button>
      </div>

      <Separator className="my-4 bg-border" />

      <div className="space-y-6">
        <fieldset className="space-y-2.5">
          <legend className="text-sm font-semibold text-text-primary">
            {isArabic ? AR_STRINGS.labels.brand : 'Brand'}
          </legend>
          <div className="space-y-2 pt-1">
            {availableBrands.map((brand) => {
              const checked = filters.brands.includes(brand);
              const id = `filter-brand-${brand}`;
              return (
                <label
                  key={brand}
                  htmlFor={id}
                  className="flex min-h-9 cursor-pointer items-center justify-between gap-2 text-caption text-text-secondary hover:text-text-primary"
                >
                  <span className="flex items-center gap-2.5">
                    <Checkbox
                      id={id}
                      checked={checked}
                      onCheckedChange={() => toggleBrand(brand)}
                    />
                    <span>{brand}</span>
                  </span>
                  <span className="text-text-muted">({brandCounts[brand] ?? 0})</span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <Separator className="bg-border" />

        <fieldset className="space-y-2.5">
          <legend className="text-sm font-semibold text-text-primary">
            {isArabic ? AR_STRINGS.labels.availability : 'Availability'}
          </legend>
          <div className="space-y-2 pt-1">
            {STOCK_STATUSES.map((status) => {
              const checked = filters.availability.includes(status);
              const id = `filter-stock-${status.replace(/\s+/g, '-')}`;
              return (
                <label
                  key={status}
                  htmlFor={id}
                  className="flex min-h-9 cursor-pointer items-center gap-2.5 text-caption text-text-secondary hover:text-text-primary"
                >
                  <Checkbox
                    id={id}
                    checked={checked}
                    onCheckedChange={() => toggleAvailability(status)}
                  />
                  <span>{isArabic ? AR_STRINGS.stockMap[status] : status}</span>
                </label>
              );
            })}
          </div>
        </fieldset>
      </div>
    </aside>
  );
}
