import { Link, useLocation } from 'react-router-dom';
import { PORTFOLIO_BRANDS, type PortfolioBrand } from '@/data/brands';
import { isArabicPathname } from '@/lib/seo/canonical';
import { getBrandSlug } from '@/lib/seo/slug';
import { cn } from '@/lib/utils';
import { BrandLogoMark } from './BrandLogoMark';

export interface BrandMarqueeProps {
  className?: string;
}

function getBrandHref(brand: PortfolioBrand, pfx = ''): string {
  return brand.catalogBrand
    ? `${pfx}/brands/${getBrandSlug(brand.catalogBrand)}`
    : `${pfx}/brands`;
}

/**
 * Continuous slow right-to-left brand logo marquee showcasing all partner brands
 * carried by Maaz Hub Electronics Trading LLC across the UAE & GCC.
 */
export function BrandMarquee({ className }: BrandMarqueeProps) {
  const { pathname } = useLocation();
  const isArabic = isArabicPathname(pathname);
  const pfx = isArabic ? '/ar' : '';

  return (
    <section
      aria-label={isArabic ? 'العلامات التجارية التي نوفرها' : 'Brands we supply'}
      className={cn(
        'space-y-4 overflow-hidden rounded-card-lg border border-border bg-surface py-5',
        className,
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 px-5 sm:px-8">
        <div className="flex items-center gap-2.5">
          <span className="h-5 w-1 rounded-pill bg-lime" aria-hidden="true" />
          <h2 className="text-sm font-bold uppercase tracking-wider text-text-primary sm:text-base">
            {isArabic
              ? `العلامات التجارية التي نوفرها (${PORTFOLIO_BRANDS.length})`
              : `Brands We Supply (${PORTFOLIO_BRANDS.length})`}
          </h2>
        </div>
        <Link
          to={`${pfx}/brands`}
          className="text-caption font-semibold text-lime underline-offset-4 hover:underline"
        >
          {isArabic ? 'عرض كل العلامات ←' : 'View All Brands \u2192'}
        </Link>
      </div>

      <div className="group/marquee relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-surface to-transparent sm:w-16"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-surface to-transparent sm:w-16"
        />

        <div className="animate-brand-train items-center">
          {[0, 1].map((copyIndex) => (
            <div
              key={copyIndex}
              aria-hidden={copyIndex === 1 || undefined}
              className="flex shrink-0 items-center gap-3 pr-3 sm:gap-4 sm:pr-4"
            >
              {PORTFOLIO_BRANDS.map((brand) => (
                <Link
                  key={`${copyIndex}-${brand.name}`}
                  to={getBrandHref(brand, pfx)}
                  tabIndex={copyIndex === 1 ? -1 : undefined}
                  aria-label={
                    copyIndex === 0
                      ? isArabic
                        ? `منتجات ${brand.name}`
                        : `${brand.name} products`
                      : undefined
                  }
                  className="flex h-16 min-w-36 shrink-0 items-center justify-center rounded-input border border-border bg-surface-raised px-5 transition-colors hover:border-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:h-18 sm:min-w-44"
                >
                  <BrandLogoMark brand={brand.name} size="sm" />
                </Link>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
