import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { ArrowRight, Languages, Search, ShieldCheck, Sparkles, X } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { BrandLogo } from '@/components/common';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { trackSeoEvent } from '@/lib/analytics';
import { AR_STRINGS } from '@/lib/i18n/ar';
import { filterAndSortProducts } from '@/lib/productFilters';
import {
  isArabicPathname,
  toArabicPathname,
  toEnglishPathname,
} from '@/lib/seo/canonical';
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
  const alternateLangHref = isArabic
    ? toEnglishPathname(location.pathname)
    : toArabicPathname(location.pathname);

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
      <div className="flex h-20 w-full items-center justify-between gap-2 px-3 sm:px-6 lg:px-8 xl:px-12">
        <BrandLogo to={localePrefix || '/'} />

        <nav
          aria-label={isArabic ? 'التنقل الرئيسي' : 'Primary navigation'}
          className="hidden items-center gap-1 lg:flex xl:gap-2"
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
                onClick={() => window.scrollTo({ top: 0, left: 0, behavior: 'auto' })}
                className={cn(
                  'rounded-pill px-3 py-1.5 text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  isActive
                    ? 'bg-surface-raised text-lime'
                    : 'text-text-secondary hover:bg-surface hover:text-text-primary',
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div
          ref={searchContainerRef}
          className="relative flex shrink-0 items-center gap-1.5"
        >
          {searchOpen ? (
            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center gap-1.5"
              role="search"
            >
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
                className="h-10 w-36 sm:w-52 md:w-60"
                autoFocus
              />
              <button
                type="button"
                onClick={() => {
                  setSearchOpen(false);
                  setSearchValue('');
                }}
                aria-label="Close search"
                className="inline-flex size-10 items-center justify-center rounded-pill text-text-secondary hover:bg-surface-raised hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <X className="size-4" aria-hidden="true" />
              </button>

              {searchValue.trim().length > 0 ? (
                <div
                  aria-label="Top search results"
                  className="fixed inset-x-3 top-20 z-50 rounded-card border border-border bg-surface p-3 shadow-xl sm:absolute sm:inset-x-auto sm:top-full sm:end-0 sm:mt-2 sm:w-96"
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
                        type="submit"
                        className="flex min-h-10 w-full items-center justify-between rounded-pill bg-surface-raised px-3.5 text-xs font-semibold text-lime transition-colors hover:bg-lime hover:text-on-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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
                        className="inline-flex min-h-9 w-full items-center justify-center gap-1.5 rounded-pill bg-lime px-3 text-xs font-semibold text-on-lime"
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
            </form>
          ) : (
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label={isArabic ? 'فتح البحث' : 'Open product search'}
              className="inline-flex size-11 items-center justify-center rounded-pill text-text-secondary transition-colors hover:bg-surface-raised hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:size-10"
            >
              <Search className="size-5" aria-hidden="true" />
            </button>
          )}

          <Link
            to={alternateLangHref}
            aria-label={isArabic ? 'Switch to English' : 'التبديل إلى العربية'}
            className="inline-flex min-h-10 items-center gap-1 rounded-pill border border-border bg-surface-raised px-2.5 text-xs font-semibold text-text-primary transition-colors hover:border-lime hover:text-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Languages className="size-3.5 text-lime" aria-hidden="true" />
            <span>{isArabic ? 'EN' : 'العربية'}</span>
          </Link>

          <Link
            to="/admin"
            aria-label="Seller Admin"
            title="Seller Admin"
            className="hidden size-10 items-center justify-center rounded-pill text-text-secondary transition-colors hover:bg-surface-raised hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:inline-flex"
          >
            <ShieldCheck className="size-5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </header>
  );
}
