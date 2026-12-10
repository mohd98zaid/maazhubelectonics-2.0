import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { ArrowRight, Search, Sparkles, X } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { BrandLogo } from '@/components/common';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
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
 * Sticky top navigation bar displaying the Est. 2013 brand lockup,
 * UAE & GCC bilingual navigation, language toggle, and instant top-result product search.
 */
export function Navbar({ className }: NavbarProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const { products } = useCatalog();
  const navigate = useNavigate();
  const location = useLocation();
  const searchContainerRef = useRef<HTMLDivElement>(null);

  const isArabic = isArabicPathname(location.pathname);
  const localePrefix = isArabic ? '/ar' : '';

  const navItems = isArabic
    ? [
        { label: AR_STRINGS.nav.home, href: '/ar' },
        { label: AR_STRINGS.nav.about, href: '/ar/about' },
        { label: AR_STRINGS.nav.brands, href: '/ar/brands' },
        { label: AR_STRINGS.nav.categories, href: '/ar/categories' },
        { label: AR_STRINGS.nav.products, href: '/ar/products' },
        { label: AR_STRINGS.nav.guides, href: '/ar/guides' },
        { label: AR_STRINGS.nav.contact, href: '/ar/contact' },
      ]
    : siteConfig.navLinks;

  useEffect(() => {
    if (!searchOpen) return;
    const handlePointerDown = (event: PointerEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target as Node)
      ) {
        setSearchOpen(false);
      }
    };
    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSearchOpen(false);
      }
    };
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [searchOpen]);

  const instantTopResults = useMemo(() => {
    const trimmed = searchValue.trim();
    if (!searchOpen || trimmed.length === 0) return [];
    return filterAndSortProducts(products, {
      filters: { brands: [], availability: [] },
      searchQuery: trimmed,
      sort: 'relevance',
    }).slice(0, 4);
  }, [products, searchOpen, searchValue]);

  const handleSearchSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = searchValue.trim();
    setSearchOpen(false);
    if (trimmed) {
      trackSeoEvent('search_product', { search_term: trimmed });
    }
    navigate(
      trimmed
        ? `${localePrefix}/products?q=${encodeURIComponent(trimmed)}&sort=relevance`
        : `${localePrefix}/products`,
    );
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  };

  return (
    <header
      className={cn(
        'sticky top-0 z-40 border-b border-border bg-bg/95 backdrop-blur-md',
        className,
      )}
    >
      <div className="relative flex h-20 w-full items-center justify-between gap-2 px-3 sm:px-6 lg:px-8 xl:px-12">
        <BrandLogo to={localePrefix || '/'} className="shrink-0" />

        <nav
          aria-label={isArabic ? 'التنقل الرئيسي' : 'Primary navigation'}
          className="hidden items-center gap-0.5 rounded-pill border border-border bg-surface-raised/85 p-1 shadow-lg shadow-bg/50 backdrop-blur-md lg:flex xl:gap-1"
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
                  'rounded-pill px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-all duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring xl:px-3.5 xl:text-sm',
                  isActive
                    ? 'bg-lime font-semibold text-on-lime shadow-sm shadow-lime/25'
                    : 'text-text-secondary hover:bg-surface hover:text-text-primary',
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
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-pill border border-border bg-surface-raised/80 text-text-secondary transition-colors hover:border-lime hover:text-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:size-10"
        >
          <Search className="size-4.5 sm:size-4" aria-hidden="true" />
        </button>

        {searchOpen ? (
          <div
            ref={searchContainerRef}
            className="animate-panel-pop absolute inset-0 z-50 flex items-center justify-center bg-bg/98 px-3 backdrop-blur-md sm:px-6 lg:px-8 xl:px-12"
          >
            <div className="relative w-full max-w-2xl">
              <form
                onSubmit={handleSearchSubmit}
                className="flex w-full items-center gap-2"
                role="search"
              >
                <div className="relative flex-1">
                  <Search
                    className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-text-muted"
                    aria-hidden="true"
                  />
                  <Input
                    type="text"
                    value={searchValue}
                    onChange={(e) => setSearchValue(e.target.value)}
                    placeholder={
                      isArabic
                        ? 'ابحث عن كاميرا، عدسة، علامة...'
                        : 'Search any camera, lens, brand...'
                    }
                    aria-label={isArabic ? 'بحث المنتجات' : 'Search products'}
                    className="h-11 w-full pr-4 pl-10"
                    autoFocus
                  />
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSearchOpen(false);
                    setSearchValue('');
                  }}
                  aria-label={isArabic ? 'إغلاق البحث' : 'Close search'}
                  className="inline-flex size-11 shrink-0 items-center justify-center rounded-pill border border-border bg-surface-raised text-text-secondary transition-colors hover:border-lime hover:text-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              </form>

              {searchValue.trim().length > 0 ? (
                <div
                  aria-label={isArabic ? 'أبرز نتائج البحث' : 'Top search results'}
                  className="absolute inset-x-0 top-full z-50 mt-2 max-h-[calc(100vh-6rem)] overflow-y-auto rounded-card border border-border bg-surface p-3 shadow-2xl"
                >
                  {instantTopResults.length > 0 ? (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between px-1 text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                        <span>{isArabic ? 'أفضل النتائج' : 'Top Results'}</span>
                        <span>
                          {isArabic ? 'الأقرب تطابقاً' : 'Best Match First'}
                        </span>
                      </div>
                      {instantTopResults.map((item, idx) => (
                        <Link
                          key={item.id}
                          to={`${localePrefix}/products/${getProductSlug(item)}`}
                          onClick={() => setSearchOpen(false)}
                          className={cn(
                            'flex items-center gap-3 rounded-input border p-2 transition-colors hover:border-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                            idx === 0
                              ? 'border-lime/50 bg-surface-raised'
                              : 'border-border bg-bg',
                          )}
                        >
                          <img
                            src={item.images[0]}
                            alt={item.name}
                            width={48}
                            height={48}
                            className="size-12 shrink-0 rounded-sm border border-border bg-text-primary object-contain p-1"
                          />
                          <div className="min-w-0 flex-1 space-y-0.5">
                            <div className="flex items-center gap-1.5">
                              {idx === 0 ? (
                                <Badge className="h-4 px-1.5 text-[10px]">
                                  {isArabic ? 'النتيجة الأولى' : 'Top Result'}
                                </Badge>
                              ) : null}
                              <span className="truncate text-[11px] font-medium text-text-muted">
                                {item.brand}
                              </span>
                            </div>
                            <p className="truncate text-xs font-semibold text-text-primary">
                              {item.name}
                            </p>
                            <p className="text-[11px] font-medium text-lime">
                              {isArabic
                                ? AR_STRINGS.labels.priceOnRequest
                                : PRICE_ON_REQUEST_LABEL}
                            </p>
                          </div>
                        </Link>
                      ))}
                      <button
                        type="button"
                        onClick={() => {
                          const trimmed = searchValue.trim();
                          setSearchOpen(false);
                          if (trimmed) {
                            trackSeoEvent('search_product', { search_term: trimmed });
                          }
                          navigate(
                            trimmed
                              ? `${localePrefix}/products?q=${encodeURIComponent(trimmed)}&sort=relevance`
                              : `${localePrefix}/products`,
                          );
                          window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
                        }}
                        className="flex min-h-11 w-full items-center justify-between rounded-pill bg-surface-raised px-3.5 text-xs font-semibold text-lime transition-colors hover:bg-lime hover:text-on-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <span>
                          {isArabic
                            ? `عرض جميع النتائج لـ "${searchValue.trim()}"`
                            : `See all results for "${searchValue.trim()}"`}
                        </span>
                        <ArrowRight className="size-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-2 p-1 text-caption text-text-secondary">
                      <p>
                        {isArabic
                          ? `لا توجد مطابقة مباشرة لـ "${searchValue.trim()}"`
                          : `No stocked match for "${searchValue.trim()}".`}
                      </p>
                      <Link
                        to={`${localePrefix}/contact?topic=${encodeURIComponent(
                          `Product on Demand: ${searchValue.trim()}`,
                        )}`}
                        onClick={() => setSearchOpen(false)}
                        className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-pill bg-lime px-3 text-xs font-semibold text-on-lime"
                      >
                        <Sparkles className="size-3.5" aria-hidden="true" />
                        {isArabic
                          ? `اطلب "${searchValue.trim()}" حسب الطلب`
                          : `Request "${searchValue.trim()}" on Demand`}
                      </Link>
                    </div>
                  )}
                </div>
              ) : null}
            </div>
          </div>
        ) : null}
      </div>
    </header>
  );
}
