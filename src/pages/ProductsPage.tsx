import { useMemo, useState } from 'react';
import {
  ChevronRight,
  MessageCircle,
  PackageSearch,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import {
  EmptyState,
  FilterSidebar,
  MobileFilterSheet,
  PageMeta,
  ProductCard,
  QuickViewDialog,
} from '@/components/common';
import { PageShell } from '@/components/layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { CATEGORY_DEFINITIONS } from '@/data/categories';
import { AR_STRINGS } from '@/lib/i18n/ar';
import {
  filterAndSortProducts,
  type ProductFilterState,
} from '@/lib/productFilters';
import {
  buildCollectionJsonLd,
  buildStaticPageMeta,
  isArabicPathname,
} from '@/lib/seo';
import {
  PRICE_ON_REQUEST_LABEL,
  PRODUCT_ON_DEMAND_LABEL,
  siteConfig,
} from '@/lib/site';
import { useToast } from '@/lib/toastContext';
import { useCatalog } from '@/lib/useCatalog';
import { openProductOnDemandWhatsApp } from '@/lib/whatsapp';
import {
  STOCK_STATUSES,
  type Product,
  type ProductSortOption,
  type StockStatus,
} from '@/types/store';

const ITEMS_PER_PAGE = 8;

function parseCsvList<T extends string>(
  raw: string | null,
  allowed?: readonly T[],
): T[] {
  if (!raw) return [];
  const items = raw
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
  if (!allowed) return items as T[];
  return items.filter((item): item is T =>
    (allowed as readonly string[]).includes(item),
  );
}

/**
 * Clean catalog page without shopping cart, price ranges, or category-shop clutter.
 * All products show "Price on request" and include Quick View multi-image slider.
 */
export function ProductsPage() {
  const { products } = useCatalog();
  const { showToast } = useToast();
  const { pathname } = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(
    null,
  );
  const isArabic = isArabicPathname(pathname);
  const pfx = isArabic ? '/ar' : '';
  const hasFilterParams = searchParams.toString().length > 0;

  const filters: ProductFilterState = useMemo(() => {
    const brands = parseCsvList<string>(searchParams.get('brand'));
    const availability = parseCsvList<StockStatus>(
      searchParams.get('stock'),
      STOCK_STATUSES,
    );
    return { brands, availability };
  }, [searchParams]);

  const searchQuery = searchParams.get('q') ?? '';

  const sort: ProductSortOption = useMemo(() => {
    const param = searchParams.get('sort');
    if (
      param === 'relevance' ||
      param === 'newest' ||
      param === 'rating' ||
      param === 'name-asc'
    ) {
      return param;
    }
    return searchQuery.trim().length > 0 ? 'relevance' : 'newest';
  }, [searchParams, searchQuery]);

  const page = useMemo(() => {
    const raw = Number(searchParams.get('page'));
    return Number.isInteger(raw) && raw >= 1 ? raw : 1;
  }, [searchParams]);

  const { availableBrands, brandCounts } = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const item of products) {
      counts[item.brand] = (counts[item.brand] ?? 0) + 1;
    }
    return {
      availableBrands: Object.keys(counts).sort(),
      brandCounts: counts,
    };
  }, [products]);

  const filteredProducts = useMemo(
    () =>
      filterAndSortProducts(products, {
        filters,
        searchQuery,
        sort,
      }),
    [products, filters, searchQuery, sort],
  );

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / ITEMS_PER_PAGE),
  );
  const safePage = Math.min(page, totalPages);
  const paginatedProducts = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredProducts.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredProducts, safePage]);

  const activeFilterCount = filters.brands.length + filters.availability.length;

  const applyFilterState = (next: ProductFilterState) => {
    const params = new URLSearchParams(searchParams);
    if (next.brands.length > 0) {
      params.set('brand', next.brands.join(','));
    } else {
      params.delete('brand');
    }
    if (next.availability.length > 0) {
      params.set('stock', next.availability.join(','));
    } else {
      params.delete('stock');
    }
    params.delete('page');
    setSearchParams(params, { replace: true });
  };

  const handleSearchChange = (value: string) => {
    const params = new URLSearchParams(searchParams);
    if (value.trim().length > 0) {
      params.set('q', value);
    } else {
      params.delete('q');
    }
    params.delete('page');
    setSearchParams(params, { replace: true });
  };

  const handleSortChange = (nextSort: ProductSortOption) => {
    const params = new URLSearchParams(searchParams);
    if (nextSort === 'newest') {
      params.delete('sort');
    } else {
      params.set('sort', nextSort);
    }
    params.delete('page');
    setSearchParams(params, { replace: true });
  };

  const handlePageChange = (nextPage: number) => {
    const params = new URLSearchParams(searchParams);
    if (nextPage <= 1) {
      params.delete('page');
    } else {
      params.set('page', String(nextPage));
    }
    setSearchParams(params, { replace: true });
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  };

  const handleClearAll = () => {
    setSearchParams({}, { replace: true });
  };

  const startNum =
    filteredProducts.length === 0 ? 0 : (safePage - 1) * ITEMS_PER_PAGE + 1;
  const endNum = Math.min(safePage * ITEMS_PER_PAGE, filteredProducts.length);

  const productsMeta = buildStaticPageMeta({
    path: `${pfx}/products`,
    title: isArabic
      ? `المنتجات - ${AR_STRINGS.brandName}`
      : 'Cameras, Lenses & Gaming Catalog Dubai | Maaz Hub',
    description: isArabic
      ? `تصفح الكاميرات والعدسات وأجهزة الألعاب والإكسسوارات المتوفرة في دبي والإمارات بالتسعير عند الطلب.`
      : `Browse 31+ inspected cameras, cinema lenses, mics, gimbals & gaming gear in Deira, Dubai. Request UAE & GCC WhatsApp quotes or custom sourcing.`,
    noIndex: hasFilterParams,
    isArabic,
  });

  return (
    <PageShell>
      <PageMeta
        meta={productsMeta}
        title={productsMeta.title}
        jsonLd={buildCollectionJsonLd({
          name: isArabic ? AR_STRINGS.nav.products : 'Product Catalog',
          description: productsMeta.description,
          path: `${pfx}/products`,
          products: filteredProducts,
          localePrefix: pfx,
          breadcrumbs: [
            {
              name: isArabic ? AR_STRINGS.nav.home : 'Home',
              path: pfx || '/',
            },
            {
              name: isArabic ? AR_STRINGS.nav.products : 'Products',
              path: `${pfx}/products`,
            },
          ],
        })}
      />

      <div className="w-full space-y-6 px-4 py-6 sm:px-6 md:py-8 lg:px-10 xl:px-12">
        <div className="space-y-3">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-caption text-text-secondary"
          >
            <Link to={pfx || '/'} className="hover:text-lime">
              {isArabic ? AR_STRINGS.nav.home : 'Home'}
            </Link>
            <ChevronRight className="size-3.5 rtl:rotate-180" aria-hidden="true" />
            <span className="text-text-primary">
              {isArabic ? 'كتالوج المنتجات' : 'Product Catalog'}
            </span>
          </nav>

          <div className="flex items-center gap-3">
            <span className="h-7 w-1 rounded-pill bg-lime" aria-hidden="true" />
            <h1 className="text-h1 font-bold text-text-primary sm:text-display">
              {isArabic ? 'كتالوج المنتجات' : 'Product Catalog'}
            </h1>
          </div>
          <div className="flex flex-wrap gap-2 pt-1">
            {CATEGORY_DEFINITIONS.slice(0, 4).map((cat) => (
              <Link
                key={cat.slug}
                to={`${pfx}/categories/${cat.slug}`}
                className="rounded-pill border border-border bg-surface px-3 py-1 text-caption font-medium text-text-secondary transition-colors hover:border-lime hover:text-lime"
              >
                {isArabic ? cat.nameAr : cat.name}
              </Link>
            ))}
          </div>
          <p className="text-body text-text-secondary">
            {isArabic
              ? `كاميرات، عدسات، أجهزة ألعاب وإكسسوارات عبر ${AR_STRINGS.brandName}. `
              : `Cameras, lenses, consoles, and hardware supplied by ${siteConfig.name}. `}
            <span className="font-semibold text-lime">
              {isArabic ? AR_STRINGS.labels.priceOnRequest : PRICE_ON_REQUEST_LABEL}
            </span>{' '}
            &middot;{' '}
            <span className="font-semibold text-text-primary">
              {isArabic ? AR_STRINGS.labels.productOnDemand : PRODUCT_ON_DEMAND_LABEL}
            </span>
            .
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 sm:max-w-md">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-text-muted"
              aria-hidden="true"
            />
            <Input
              type="text"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder={
                isArabic
                  ? 'ابحث باسم المنتج أو العلامة التجارية...'
                  : 'Search by product name or brand...'
              }
              aria-label={
                isArabic ? 'ابحث في المنتجات بالاسم' : 'Search products by name'
              }
              className="pr-10 pl-10"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => handleSearchChange('')}
                aria-label={isArabic ? 'مسح البحث' : 'Clear search query'}
                className="absolute top-1/2 right-2 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-pill text-text-secondary hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
            <div className="lg:hidden">
              <MobileFilterSheet
                filters={filters}
                availableBrands={availableBrands}
                brandCounts={brandCounts}
                activeFilterCount={activeFilterCount}
                onChange={applyFilterState}
                onClearAll={handleClearAll}
              />
            </div>

            <div className="flex items-center gap-2">
              <label
                htmlFor="products-sort"
                className="text-caption text-text-secondary"
              >
                {isArabic ? 'الترتيب حسب:' : 'Sort by:'}
              </label>
              <Select
                value={sort}
                onValueChange={(value) =>
                  handleSortChange(value as ProductSortOption)
                }
              >
                <SelectTrigger
                  id="products-sort"
                  aria-label={isArabic ? 'ترتيب المنتجات' : 'Sort products'}
                  className="h-11 w-44 rounded-pill border-border bg-surface text-text-primary"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="border-border bg-surface-raised text-text-primary">
                  <SelectItem value="relevance">
                    {isArabic ? 'الأقرب تطابقاً' : 'Best Match'}
                  </SelectItem>
                  <SelectItem value="newest">
                    {isArabic ? 'الأحدث أولاً' : 'Newest First'}
                  </SelectItem>
                  <SelectItem value="rating">
                    {isArabic ? 'الأعلى تقييماً' : 'Top Rated'}
                  </SelectItem>
                  <SelectItem value="name-asc">
                    {isArabic ? 'الاسم (أ-ي)' : 'Name (A-Z)'}
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
          <div className="hidden lg:block">
            <FilterSidebar
              filters={filters}
              availableBrands={availableBrands}
              brandCounts={brandCounts}
              onChange={applyFilterState}
              onClearAll={handleClearAll}
            />
          </div>

          <div className="space-y-6">
            <div className="flex items-center justify-between text-caption text-text-secondary">
              <p>
                {isArabic ? 'عرض ' : 'Showing '}
                <span className="font-semibold text-lime">
                  {startNum} - {endNum}
                </span>{' '}
                {isArabic
                  ? `من ${filteredProducts.length} منتج`
                  : `of ${filteredProducts.length} products`}
              </p>
              {activeFilterCount > 0 || searchQuery ? (
                <button
                  type="button"
                  onClick={handleClearAll}
                  className="text-caption font-medium text-lime underline-offset-4 hover:underline"
                >
                  {isArabic ? 'إعادة ضبط التصفية' : 'Reset filters'}
                </button>
              ) : null}
            </div>

            {paginatedProducts.length === 0 ? (
              <EmptyState
                icon={<PackageSearch className="size-7" aria-hidden="true" />}
                title={
                  isArabic ? 'لا توجد معدات مطابقة للبحث' : 'No matching hardware found'
                }
                description={
                  isArabic
                    ? 'هل تبحث عن موديل محدد غير ظاهر هنا؟ اطلبه عبر خدمة توفير حسب الطلب أو أعد ضبط الفلاتر.'
                    : 'Need a specific model not listed here? Request it as a Product on Demand or reset filters.'
                }
                action={
                  <div className="flex flex-wrap justify-center gap-3">
                    <Button
                      type="button"
                      onClick={() => {
                        const res = openProductOnDemandWhatsApp(searchQuery);
                        if (res.demoMode) {
                          showToast({
                            title: isArabic
                              ? AR_STRINGS.labels.demoModeTitle
                              : 'Product on Demand (Demo Mode)',
                            description: isArabic
                              ? AR_STRINGS.labels.demoModeDesc
                              : 'WhatsApp dispatch is disabled on this public preview.',
                            variant: 'info',
                          });
                        }
                      }}
                    >
                      <MessageCircle aria-hidden="true" />
                      {isArabic ? 'اطلب حسب الطلب' : 'Request on Demand'}
                    </Button>
                    <Button type="button" variant="outline" onClick={handleClearAll}>
                      {isArabic ? AR_STRINGS.labels.clearAll : 'Clear All Filters'}
                    </Button>
                  </div>
                }
              />
            ) : (
              <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
                {paginatedProducts.map((product, index) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    priority={index === 0}
                    showQuickView
                    onQuickView={setQuickViewProduct}
                  />
                ))}
              </div>
            )}

            <section
              aria-label={
                isArabic
                  ? AR_STRINGS.labels.productOnDemand
                  : 'Product on demand sourcing'
              }
              className="flex flex-col justify-between gap-4 rounded-card-lg border border-border bg-surface p-5 sm:flex-row sm:items-center"
            >
              <div className="min-w-0 space-y-1">
                <p className="inline-flex items-center gap-1.5 text-caption font-semibold text-lime">
                  <Sparkles className="size-4" aria-hidden="true" />
                  {isArabic ? AR_STRINGS.labels.productOnDemand : PRODUCT_ON_DEMAND_LABEL}
                </p>
                <h2 className="text-h3 font-bold text-text-primary">
                  {isArabic
                    ? 'لم تجد الموديل المطلوب بالتحديد؟'
                    : "Can't see the exact model you need?"}
                </h2>
                <p className="text-caption text-text-secondary">
                  {isArabic
                    ? 'أرسل اسم الموديل أو العدسة المطلوبة وسنقوم بتوفيرها لك في الإمارات ودول الخليج حسب الطلب.'
                    : 'Share any SKU, camera kit, or lens mount - we source unlisted equipment across the UAE & GCC on demand.'}
                </p>
              </div>
              <Button
                type="button"
                className="shrink-0"
                onClick={() => {
                  const res = openProductOnDemandWhatsApp(searchQuery);
                  if (res.demoMode) {
                    showToast({
                      title: isArabic
                        ? AR_STRINGS.labels.demoModeTitle
                        : 'Product on Demand (Demo Mode)',
                      description: isArabic
                        ? AR_STRINGS.labels.demoModeDesc
                        : 'WhatsApp dispatch is disabled on this public preview.',
                      variant: 'info',
                    });
                  }
                }}
              >
                <MessageCircle aria-hidden="true" />
                {isArabic
                  ? AR_STRINGS.labels.requestQuoteWhatsapp
                  : 'Request Product on Demand'}
              </Button>
            </section>

            {totalPages > 1 ? (
              <Pagination className="pt-2">
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        handlePageChange(Math.max(1, safePage - 1));
                      }}
                      className={
                        safePage === 1 ? 'pointer-events-none opacity-40' : ''
                      }
                    />
                  </PaginationItem>

                  {Array.from({ length: totalPages }).map((_, idx) => {
                    const pageNum = idx + 1;
                    const isCurrent = pageNum === safePage;
                    return (
                      <PaginationItem key={pageNum}>
                        <PaginationLink
                          href="#"
                          isActive={isCurrent}
                          onClick={(e) => {
                            e.preventDefault();
                            handlePageChange(pageNum);
                          }}
                          className={
                            isCurrent
                              ? 'rounded-pill bg-lime text-on-lime hover:bg-lime-hover hover:text-on-lime'
                              : 'rounded-pill text-text-secondary hover:bg-surface-raised hover:text-text-primary'
                          }
                        >
                          {pageNum}
                        </PaginationLink>
                      </PaginationItem>
                    );
                  })}

                  <PaginationItem>
                    <PaginationNext
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        handlePageChange(Math.min(totalPages, safePage + 1));
                      }}
                      className={
                        safePage === totalPages
                          ? 'pointer-events-none opacity-40'
                          : ''
                      }
                    />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            ) : null}
            <section
              aria-label={isArabic ? 'معلومات الشراء والضمان' : 'UAE & GCC Catalog Procurement Guide'}
              className="rounded-card-lg border border-border bg-surface p-5 text-caption leading-relaxed text-text-secondary"
            >
              <h2 className="mb-1.5 text-base font-semibold text-text-primary">
                {isArabic
                  ? 'التسعير والشحن في الإمارات ودول الخليج'
                  : 'UAE & GCC Equipment Sourcing, Verification & Dispatch'}
              </h2>
              <p>
                {isArabic
                  ? `جميع المنتجات المعروضة في كتالوج ${AR_STRINGS.brandName} بديرة دبي خاضعة للفحص الوظيفي والتحقق من الرقم التسلسلي وتتوفر بنظام ${AR_STRINGS.labels.priceOnRequest} مع الشحن داخل جميع إمارات الدولة ودول مجلس التعاون الخليجي.`
                  : `Every camera body, lens, microphone, gimbal, and gaming console listed in this Dubai catalog is verified at our Deira trading desk (Office 403, Al Ain Ahlia Insurance Building) and quoted on a transparent ${PRICE_ON_REQUEST_LABEL} basis. Enjoy same-day Dubai courier options, Emirates-wide delivery, insured GCC dispatch to Saudi Arabia, Qatar, Kuwait, Oman, and Bahrain, plus our 7-day inspection coverage.`}
              </p>
            </section>
          </div>
        </div>
      </div>

      <QuickViewDialog
        product={quickViewProduct}
        open={Boolean(quickViewProduct)}
        onOpenChange={(open) => {
          if (!open) setQuickViewProduct(null);
        }}
      />
    </PageShell>
  );
}
