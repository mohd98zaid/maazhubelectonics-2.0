import { SlidersHorizontal } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { AR_STRINGS } from '@/lib/i18n/ar';
import type { ProductFilterState } from '@/lib/productFilters';
import { isArabicPathname } from '@/lib/seo/canonical';
import { FilterSidebar } from './FilterSidebar';

export interface MobileFilterSheetProps {
  filters: ProductFilterState;
  availableBrands: string[];
  brandCounts: Record<string, number>;
  activeFilterCount: number;
  onChange: (next: ProductFilterState) => void;
  onClearAll: () => void;
}

/**
 * Slide-over filter drawer for mobile and tablet viewports.
 */
export function MobileFilterSheet({
  filters,
  availableBrands,
  brandCounts,
  activeFilterCount,
  onChange,
  onClearAll,
}: MobileFilterSheetProps) {
  const { pathname } = useLocation();
  const isArabic = isArabicPathname(pathname);

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" className="min-h-11 gap-2 rounded-pill">
          <SlidersHorizontal className="size-4" aria-hidden="true" />
          <span>{isArabic ? AR_STRINGS.labels.filters : 'Filters'}</span>
          {activeFilterCount > 0 ? (
            <span className="inline-flex size-5 items-center justify-center rounded-pill bg-lime text-xs font-bold text-on-lime">
              {activeFilterCount}
            </span>
          ) : null}
        </Button>
      </SheetTrigger>
      <SheetContent
        side={isArabic ? 'right' : 'left'}
        className="w-[88vw] max-w-sm overflow-y-auto border-border bg-bg p-4 text-text-primary"
      >
        <SheetHeader className="mb-3 px-1">
          <SheetTitle className="text-text-primary">
            {isArabic ? AR_STRINGS.labels.filterCatalog : 'Filter Catalog'}
          </SheetTitle>
          <SheetDescription className="text-text-secondary">
            {isArabic
              ? AR_STRINGS.labels.filterCatalogDesc
              : 'Narrow down products by brand or stock availability.'}
          </SheetDescription>
        </SheetHeader>
        <FilterSidebar
          filters={filters}
          availableBrands={availableBrands}
          brandCounts={brandCounts}
          onChange={onChange}
          onClearAll={onClearAll}
        />
      </SheetContent>
    </Sheet>
  );
}
