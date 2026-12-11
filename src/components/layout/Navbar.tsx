import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { ArrowRight, Search, Sparkles } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { BrandLogo } from '@/components/common';
import { Badge } from '@/components/ui/badge';
import { getEligibleBrands } from '@/data/brandDetails';
import { trackSeoEvent } from '@/lib/analytics';
import { AR_STRINGS } from '@/lib/i18n/ar';
import { filterAndSortProducts } from '@/lib/productFilters';
import { isArabicPathname } from '@/lib/seo/canonical';
import { getProductSlug } from '@/lib/seo/slug';
import { PRICE_ON_REQUEST_LABEL, siteConfig } from '@/lib/site';
import { useCatalog } from '@/lib/useCatalog';
import { cn } from '@/lib/utils';

export interface NavbarProps {
  className?: string;
}

/**
 * Sticky top navigation bar displaying the brand lockup,
 * enlarged desktop navigation pill tray, and Plums&Pearls-inspired Quick Search spotlight modal.
 */
export function Navbar({ className }: NavbarProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const { products } = useCatalog();
  const navigate = useNavigate();
  const location = useLocation();

  const isArabic = isArabicPathname(location.pathname);
  const localePrefix = isArabic ? '/ar' : '';
  const serviceHref = `${localePrefix}/service`;

  const navItems = isArabic
    ? [
        { label: AR_STRINGS.nav.home, href: '/ar', isBold: false },
        { label: AR_STRINGS.nav.about, href: '/ar/about', isBold: false },
        { label: AR_STRINGS.nav.brands, href: '/ar/brands', isBold: false },
        { label: AR_STRINGS.nav.categories, href: '/ar/categories', isBold: false },
        { label: AR_STRINGS.nav.products, href: '/ar/products', isBold: false },
        { label: AR_STRINGS.nav.guides, href: '/ar/guides', isBold: false },
        { label: AR_STRINGS.nav.contact, href: '/ar/contact', isBold: false },
        { label: 'الصيانة', href: serviceHref, isBold: true },
      ]
    : [
        ...siteConfig.navLinks.map((item) => ({ ...item, isBold: false })),
        { label: 'Service', href: serviceHref, isBold: true },
      ];

  useEffect(() => {
    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (event.key === 'Escape') {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const allProductMatches = useMemo(() => {
    if (!searchOpen) return [];
    const trimmed = searchValue.trim();
    if (!trimmed) return products;
    return filterAndSortProducts(products, {
      filters: { brands: [], availability: [] },
      searchQuery: trimmed,
      sort: 'relevance',
    });
  }, [products, searchOpen, searchValue]);

  const productMatches = useMemo(
    () => allProductMatches.slice(0, 8),
    [allProductMatches],
  );

  const brandMatches = useMemo(() => {
    if (!searchOpen) return [];
    const eligible = getEligibleBrands(products);
    const trimmed = searchValue.trim().toLowerCase();
    if (!trimmed) return eligible.slice(0, 5);
    return eligible
      .filter(
        (b) =>
          b.name.toLowerCase().includes(trimmed) ||
          b.titleHeadline.toLowerCase().includes(trimmed),
      )
      .slice(0, 5);
  }, [products, searchOpen, searchValue]);

  const closeSearch = () => {
    setSearchOpen(false);
  };

  const navigateFromSearch = (targetPath: string) => {
    const trimmed = searchValue.trim();
    setSearchOpen(false);
    if (trimmed) {
      trackSeoEvent('search_product', { search_term: trimmed });
    }
    navigate(targetPath);
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  };

  const handleSearchSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = searchValue.trim();
    navigateFromSearch(
      trimmed
        ? `${localePrefix}/products?q=${encodeURIComponent(trimmed)}&sort=relevance`
        : `${localePrefix}/products`,
    );
  };

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-40 border-b border-border bg-bg/95 backdrop-blur-md',
          className,
        )}
      >
        <div className="relative flex h-20 w-full items-center px-3 sm:px-6 lg:h-24 lg:px-5 xl:px-12">
          {/* Mobile & Tablet (< lg): Logo Icon left, Brand Name dead-center, Search right */}
          <div className="grid w-full grid-cols-[1fr_auto_1fr] items-center gap-2 lg:hidden">
            <BrandLogo
              to={localePrefix || '/'}
              showText={false}
              className="justify-self-start"
            />
            <BrandLogo
              to={localePrefix || '/'}
              showImage={false}
              className="justify-self-center"
            />
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label={isArabic ? 'فتح البحث' : 'Open product search'}
              className="inline-flex size-11 shrink-0 items-center justify-center gap-2 justify-self-end rounded-pill border border-border bg-surface-raised/85 text-xs font-semibold text-text-primary transition-colors hover:border-lime hover:text-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:h-11 md:w-auto md:px-4"
            >
              <Search className="size-4.5 text-lime" aria-hidden="true" />
              <span className="hidden md:inline">
                {isArabic ? 'بحث' : 'Search'}
              </span>
            </button>
          </div>

          {/* Desktop (>= lg): Brand Lockup left, Enlarged Nav Pill center, Search right */}
          <div className="hidden w-full items-center justify-between gap-2 lg:flex">
            <BrandLogo to={localePrefix || '/'} className="shrink-0" />

            <nav
              aria-label={isArabic ? 'التنقل الرئيسي' : 'Primary navigation'}
              className="flex items-center gap-0.5 rounded-pill border border-border bg-surface-raised/85 p-1 shadow-lg shadow-bg/50 backdrop-blur-md xl:gap-1.5 xl:p-2"
            >
              {navItems.map((item) => {
                const currentFull = `${location.pathname}${location.search}`;
                const isActive =
                  item.href === '/' || item.href === '/ar'
                    ? location.pathname === item.href
                    : currentFull === item.href ||
                      (!item.href.includes('?') &&
                        location.pathname.startsWith(item.href));
                return (
                  <Link
                    key={item.href}
                    to={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => window.scrollTo({ top: 0, left: 0, behavior: 'auto' })}
                    className={cn(
                      'rounded-pill px-2 py-2 text-xs whitespace-nowrap transition-all duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring xl:px-4.5 xl:py-2.5 xl:text-body',
                      item.isBold ? 'font-bold' : 'font-medium',
                      isActive
                        ? 'bg-lime font-semibold text-on-lime shadow-sm shadow-lime/25'
                        : item.isBold
                          ? 'text-lime hover:bg-surface hover:text-lime-hover'
                          : 'text-text-secondary hover:bg-surface hover:text-text-primary',
                      isActive && item.isBold && 'font-bold',
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label={isArabic ? 'فتح البحث' : 'Open product search'}
              className="inline-flex size-11 shrink-0 items-center justify-center gap-2 rounded-pill border border-border bg-surface-raised/85 text-xs font-semibold text-text-primary transition-colors hover:border-lime hover:text-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring xl:h-12 xl:w-auto xl:px-5 xl:text-sm"
            >
              <Search className="size-4.5 text-lime xl:size-4" aria-hidden="true" />
              <span className="hidden xl:inline">
                {isArabic ? 'بحث' : 'Search'}
              </span>
            </button>
          </div>
        </div>
      </header>

      {searchOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={isArabic ? 'بحث سريع في الكتالوج' : 'Quick catalog search'}
          className="fixed inset-0 z-50 flex items-start justify-center bg-bg/75 p-4 pt-16 backdrop-blur-md sm:pt-20"
        >
          <div
            aria-hidden="true"
            className="absolute inset-0"
            onClick={closeSearch}
          />
          <div className="animate-panel-pop relative z-10 w-full max-w-2xl overflow-hidden rounded-card-lg border border-border bg-surface text-text-primary shadow-2xl">
            <form
              onSubmit={handleSearchSubmit}
              role="search"
              className="flex items-center gap-3 border-b border-border px-4 py-3.5 sm:px-5 sm:py-4"
            >
              <Search className="size-4.5 shrink-0 text-lime" aria-hidden="true" />
              <input
                type="search"
                autoFocus
                value={searchValue}
                onChange={(event) => setSearchValue(event.target.value)}
                placeholder={
                  isArabic
                    ? `ابحث في ${products.length} منتجاً أو علامة أو موديل...`
                    : `Search ${products.length}+ cameras, lenses, brands, or SKUs...`
                }
                aria-label={isArabic ? 'بحث المنتجات' : 'Search products and brands'}
                className="min-w-0 flex-1 bg-transparent text-base text-text-primary placeholder:text-text-muted focus:outline-none md:text-sm"
              />
              <button
                type="button"
                onClick={closeSearch}
                aria-label={isArabic ? 'إغلاق البحث' : 'Close search'}
                className="shrink-0 rounded-input border border-border bg-surface-raised px-2.5 py-1 text-[11px] font-semibold tracking-wider text-text-secondary transition-colors hover:border-lime hover:text-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                ESC
              </button>
            </form>

            <div className="max-h-[65vh] space-y-5 overflow-y-auto p-4 sm:p-5">
              {/* Equipment Matches */}
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-lime">
                    {isArabic
                      ? `المعدات والمنتجات (${allProductMatches.length})`
                      : `Equipment & SKUs (${allProductMatches.length})`}
                  </p>
                  {allProductMatches.length > 8 ? (
                    <button
                      type="button"
                      onClick={() => {
                        const trimmed = searchValue.trim();
                        navigateFromSearch(
                          trimmed
                            ? `${localePrefix}/products?q=${encodeURIComponent(trimmed)}&sort=relevance`
                            : `${localePrefix}/products`,
                        );
                      }}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-lime hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <span>
                        {isArabic
                          ? `عرض الكل (${allProductMatches.length})`
                          : `View all (${allProductMatches.length})`}
                      </span>
                      <ArrowRight className="size-3.5" aria-hidden="true" />
                    </button>
                  ) : null}
                </div>

                {productMatches.length > 0 ? (
                  <div className="space-y-1">
                    {productMatches.map((item, idx) => (
                      <Link
                        key={item.id}
                        to={`${localePrefix}/products/${getProductSlug(item)}`}
                        onClick={closeSearch}
                        className={cn(
                          'flex items-center justify-between gap-3 rounded-input border px-3 py-2.5 transition-colors hover:border-lime hover:bg-surface-raised focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                          idx === 0 && searchValue.trim().length > 0
                            ? 'border-lime/50 bg-surface-raised'
                            : 'border-transparent bg-bg/40',
                        )}
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <img
                            src={item.images[0]}
                            alt={item.name}
                            width={40}
                            height={40}
                            className="size-10 shrink-0 rounded-sm border border-border bg-text-primary object-contain p-1"
                          />
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              {idx === 0 && searchValue.trim().length > 0 ? (
                                <Badge className="h-4 px-1.5 text-[10px]">
                                  {isArabic ? 'الأقرب' : 'Best Match'}
                                </Badge>
                              ) : null}
                              <p className="truncate text-sm font-semibold text-text-primary">
                                {item.name}
                              </p>
                            </div>
                            <p className="truncate text-xs text-text-secondary">
                              {item.brand} · {item.category}
                            </p>
                          </div>
                        </div>
                        <span className="hidden shrink-0 text-xs font-medium text-lime sm:inline">
                          {isArabic
                            ? AR_STRINGS.labels.priceOnRequest
                            : PRICE_ON_REQUEST_LABEL}
                        </span>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-2 rounded-input border border-border bg-surface-raised p-3 text-caption text-text-secondary">
                    <p>
                      {isArabic
                        ? `لا توجد مطابقة مباشرة لـ "${searchValue.trim()}"`
                        : `No stocked equipment match for "${searchValue.trim()}".`}
                    </p>
                    <Link
                      to={`${localePrefix}/contact?topic=${encodeURIComponent(
                        `Product on Demand: ${searchValue.trim()}`,
                      )}`}
                      onClick={closeSearch}
                      className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-pill bg-lime px-4 text-xs font-semibold text-on-lime transition-colors hover:bg-lime-hover"
                    >
                      <Sparkles className="size-3.5" aria-hidden="true" />
                      {isArabic
                        ? `اطلب "${searchValue.trim()}" حسب الطلب`
                        : `Request "${searchValue.trim()}" on Demand`}
                    </Link>
                  </div>
                )}
              </div>

              {/* Brand Matches */}
              {brandMatches.length > 0 ? (
                <div className="space-y-2 border-t border-border pt-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-text-muted">
                    {isArabic ? 'العلامات التجارية' : 'Brands'}
                  </p>
                  <div className="space-y-1">
                    {brandMatches.map((brand) => (
                      <Link
                        key={brand.slug}
                        to={`${localePrefix}/brands/${brand.slug}`}
                        onClick={closeSearch}
                        className="flex items-center justify-between gap-2 rounded-input px-3 py-2 text-sm transition-colors hover:bg-surface-raised focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <span className="font-semibold text-text-primary">
                          {brand.name}
                        </span>
                        <span className="text-xs text-text-secondary">
                          {isArabic ? 'تصفح العلامة ←' : 'Dubai & UAE Supply'}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
