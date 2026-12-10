import { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Clock,
  Globe2,
  Mail,
  MessageCircle,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { BrandLogoMark, PageMeta } from '@/components/common';
import { PageShell } from '@/components/layout';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { getEligibleBrands } from '@/data/brandDetails';
import {
  BRAND_CATEGORY_LINE_AR,
  BRAND_SECTORS,
  BRAND_SECTOR_LABELS_AR,
  PORTFOLIO_BRANDS,
  SERVICE_REGIONS,
  SERVICE_REGIONS_AR,
  SPOTLIGHT_BRANDS,
  SPOTLIGHT_BRANDS_AR,
  type BrandSector,
} from '@/data/brands';
import { AR_STRINGS } from '@/lib/i18n/ar';
import {
  buildHubListJsonLd,
  buildStaticPageMeta,
  getBrandSlug,
  isArabicPathname,
} from '@/lib/seo';
import {
  PRICE_ON_REQUEST_LABEL,
  PRODUCT_ON_DEMAND_LABEL,
  siteConfig,
} from '@/lib/site';
import { useToast } from '@/lib/toastContext';
import { cn } from '@/lib/utils';
import { openGeneralWhatsApp } from '@/lib/whatsapp';

const HERO_STATS = [
  {
    value: `${PORTFOLIO_BRANDS.length}+`,
    valueAr: `${PORTFOLIO_BRANDS.length}+`,
    label: 'Carried Brands',
    labelAr: 'علامة تجارية نوفرها',
  },
  {
    value: 'Since 2013',
    valueAr: 'منذ 2013',
    label: 'UAE Trading Legacy',
    labelAr: 'خبرة في السوق الإماراتي',
  },
  {
    value: 'UAE & GCC',
    valueAr: 'الإمارات والخليج',
    label: 'Service Region',
    labelAr: 'نطاق الخدمة والشحن',
  },
  {
    value: 'On Demand',
    valueAr: 'حسب الطلب',
    label: 'Custom Sourcing',
    labelAr: 'توفير موديلات خاصة',
  },
] as const;

/**
 * Modern brand portfolio page for Maaz Hub Electronics Trading LLC
 * serving UAE & GCC customers with spotlight brands, 24+ carried lines, and custom sourcing.
 */
export function BrandsPage() {
  const { showToast } = useToast();
  const { pathname } = useLocation();
  const isArabic = isArabicPathname(pathname);
  const pfx = isArabic ? '/ar' : '';
  const eligibleBrandSlugs = new Set(getEligibleBrands().map((b) => b.slug));
  const [selectedSector, setSelectedSector] = useState<BrandSector>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredBrands = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PORTFOLIO_BRANDS.filter((brand) => {
      if (selectedSector !== 'All' && brand.sector !== selectedSector) {
        return false;
      }
      if (q.length > 0) {
        const hay = `${brand.name} ${brand.categoryLine} ${brand.sector}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [selectedSector, searchQuery]);

  const handleWhatsAppEnquiry = (topic: string) => {
    const result = openGeneralWhatsApp(topic);
    if (result.demoMode) {
      showToast({
        title: isArabic ? AR_STRINGS.labels.demoModeTitle : 'Demo Mode Active',
        description: isArabic
          ? AR_STRINGS.labels.demoModeDesc
          : 'WhatsApp dispatch is disabled on this public preview. Configure VITE_SELLER_WHATSAPP to enable live quotes.',
        variant: 'info',
      });
    }
  };

  const brandsMeta = buildStaticPageMeta({
    path: `${pfx}/brands`,
    title: isArabic
      ? `العلامات التجارية - ${AR_STRINGS.brandName}`
      : 'Camera, Lens & Gaming Brands Dubai, UAE | Maaz Hub',
    description: isArabic
      ? `استعرض ${PORTFOLIO_BRANDS.length}+ علامة تجارية للكاميرات والعدسات وأجهزة الألعاب في الإمارات ودول الخليج.`
      : `Explore ${PORTFOLIO_BRANDS.length}+ Sony, Canon, DJI, SIGMA, Nikon, Fujifilm & gaming gear brands supplied across Dubai, UAE & GCC. Request quotes in 24h.`,
    isArabic,
  });

  const eligibleBrandsList = getEligibleBrands();

  return (
    <PageShell>
      <PageMeta
        meta={brandsMeta}
        title={brandsMeta.title}
        jsonLd={buildHubListJsonLd({
          name: isArabic ? 'العلامات التجارية' : 'Supplied Tech & Camera Brands',
          description: brandsMeta.description,
          path: `${pfx}/brands`,
          breadcrumbs: [
            { name: isArabic ? AR_STRINGS.nav.home : 'Home', path: pfx || '/' },
            { name: isArabic ? AR_STRINGS.nav.brands : 'Brands', path: `${pfx}/brands` },
          ],
          items: eligibleBrandsList.map((brand) => ({
            name: brand.name,
            path: `${pfx}/brands/${brand.slug}`,
          })),
        })}
      />

      <div className="w-full space-y-14 px-4 py-6 sm:px-6 md:py-10 lg:px-10 xl:px-12">
        {/* Hero Header */}
        <section
          aria-label={isArabic ? 'نظرة عامة على العلامات التجارية' : 'Brands portfolio overview'}
          className="rounded-card-lg border border-border bg-surface p-6 sm:p-8 lg:p-10"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="min-w-0 space-y-4 lg:col-span-7">
              <Badge className="h-auto min-h-6 max-w-full whitespace-normal py-1 text-left leading-snug">
                <Sparkles className="shrink-0" aria-hidden="true" />
                <span>
                  {isArabic
                    ? `${AR_STRINGS.brandName} · الإمارات والخليج`
                    : `${siteConfig.name} \u00b7 UAE & GCC`}
                </span>
              </Badge>

              <h1 className="text-h1 font-bold tracking-tight text-text-primary sm:text-display">
                {isArabic ? (
                  <>
                    علامات تقنية موثوقة،{' '}
                    <span className="text-lime">توصيل للإمارات والخليج.</span>
                  </>
                ) : (
                  <>
                    Trusted Tech Brands,{' '}
                    <span className="text-lime">UAE &amp; GCC Delivery.</span>
                  </>
                )}
              </h1>

              <p className="text-body leading-relaxed text-text-secondary">
                {isArabic
                  ? `نوفر أكثر من ${PORTFOLIO_BRANDS.length} علامة تجارية رائدة في الكاميرات والصوتيات والألعاب والتقنية الذكية في الإمارات والخليج بنظام ${AR_STRINGS.labels.priceOnRequest} و${AR_STRINGS.labels.productOnDemand}.`
                  : `We supply ${PORTFOLIO_BRANDS.length}+ leading camera, audio, gaming, smart tech, and appliance brands across the UAE and GCC - ${PRICE_ON_REQUEST_LABEL.toLowerCase()} & ${PRODUCT_ON_DEMAND_LABEL.toLowerCase()}.`}
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <Button
                  type="button"
                  className="w-full sm:w-auto"
                  onClick={() => {
                    document
                      .getElementById('all-brands')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  {isArabic ? 'استعرض جميع العلامات' : 'Browse All Brands'}
                  <ArrowDown aria-hidden="true" />
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="w-full sm:w-auto"
                  onClick={() =>
                    handleWhatsAppEnquiry('UAE & GCC quote inquiry')
                  }
                >
                  <MessageCircle aria-hidden="true" />
                  {isArabic
                    ? AR_STRINGS.labels.requestQuoteWhatsapp
                    : 'Request Price Quote'}
                </Button>
              </div>
            </div>

            <div className="grid min-w-0 grid-cols-2 gap-3 sm:gap-4 lg:col-span-5">
              {HERO_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-card border border-border bg-surface-raised p-4 sm:p-5"
                >
                  <p className="text-h2 font-bold text-lime">
                    {isArabic ? stat.valueAr : stat.value}
                  </p>
                  <p className="mt-1 text-caption font-medium text-text-secondary">
                    {isArabic ? stat.labelAr : stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Spotlight Brands */}
        <section id="spotlight" className="space-y-6" aria-labelledby="spotlight-heading">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <span className="h-6 w-1 rounded-pill bg-lime" aria-hidden="true" />
              <h2
                id="spotlight-heading"
                className="text-h2 font-bold uppercase tracking-wide text-text-primary"
              >
                {isArabic ? 'أبرز العلامات التجارية' : 'Our Spotlight Brands'}
              </h2>
            </div>
            <p className="text-body text-text-secondary">
              {isArabic
                ? 'علامات رئيسية نوفرها في الإمارات ودول الخليج مع فحص الأرقام التسلسلية وسرعة التسعير.'
                : 'Core brands we supply across the UAE and GCC - backed by serial inspection and quick quote turnaround.'}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {SPOTLIGHT_BRANDS.map((brand) => {
              const arBrand = SPOTLIGHT_BRANDS_AR[brand.name];
              return (
                <article
                  key={brand.name}
                  className="flex min-w-0 flex-col justify-between gap-5 overflow-hidden rounded-card-lg border border-border border-t-2 border-t-lime bg-surface p-6 transition-colors hover:border-lime/60"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="rounded-input border border-border bg-surface-raised px-4 py-2">
                        <BrandLogoMark brand={brand.name} size="md" />
                      </div>
                      <span className="text-caption font-medium text-lime">
                        {isArabic ? arBrand?.sectorLabel ?? brand.sectorLabel : brand.sectorLabel}
                      </span>
                    </div>

                    <h3 className="text-h2 font-bold text-text-primary">
                      {brand.name}
                    </h3>
                    <p className="text-body leading-relaxed text-text-secondary">
                      {isArabic ? arBrand?.description ?? brand.description : brand.description}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {(isArabic ? arBrand?.tags ?? brand.tags : brand.tags).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-pill border border-border bg-surface-raised px-3 py-1 text-caption text-text-secondary"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                    <span className="text-caption font-semibold text-lime">
                      {isArabic ? AR_STRINGS.labels.priceOnRequest : PRICE_ON_REQUEST_LABEL}
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      {brand.catalogBrand ? (
                        <Button
                          asChild
                          variant="outline"
                          size="sm"
                          className="min-h-11 rounded-pill sm:min-h-9"
                        >
                          <Link
                            to={`${pfx}/products?brand=${encodeURIComponent(brand.catalogBrand)}`}
                          >
                            {isArabic ? 'عرض المخزون' : 'View Stock'}
                            <ArrowUpRight aria-hidden="true" />
                          </Link>
                        </Button>
                      ) : null}
                      <Button
                        type="button"
                        size="sm"
                        className="min-h-11 rounded-pill sm:min-h-9"
                        onClick={() =>
                          handleWhatsAppEnquiry(`${brand.name} pricing and availability`)
                        }
                      >
                        <MessageCircle aria-hidden="true" />
                        {isArabic ? 'استفسر عبر واتساب' : 'Enquire on WhatsApp'}
                      </Button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Mid-Page Pricing Callout */}
        <section
          aria-label={isArabic ? 'طلب تسعير مباشر' : 'Direct price quote inquiry'}
          className="flex flex-col justify-between gap-5 rounded-card-lg border border-border bg-surface p-6 sm:flex-row sm:items-center sm:p-8"
        >
          <div className="min-w-0 space-y-1.5">
            <p className="inline-flex items-center gap-2 text-caption font-semibold uppercase tracking-wide text-lime">
              <Clock className="size-4" aria-hidden="true" />
              {isArabic
                ? 'مكتب مبيعات الإمارات والخليج · استجابة خلال 24 ساعة'
                : 'UAE & GCC Trading Desk \u00b7 24h Turnaround'}
            </p>
            <h2 className="text-h2 font-bold text-text-primary">
              {isArabic ? 'هل تبحث عن سعر أو توفر موديل؟' : 'Looking for Pricing or Availability?'}
            </h2>
            <p className="text-body text-text-secondary">
              {isArabic
                ? 'أرسل العلامة التجارية والموديل ومدينة التسليم في الإمارات أو الخليج وسنرد عليك خلال 24 ساعة.'
                : 'Send us your brand, model, and Emirates / GCC delivery location - our team replies within 24 hours.'}
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Button
              type="button"
              onClick={() =>
                handleWhatsAppEnquiry('UAE & GCC quote and availability')
              }
            >
              <MessageCircle aria-hidden="true" />
              {isArabic ? AR_STRINGS.labels.requestQuoteWhatsapp : 'WhatsApp for Quote'}
            </Button>
            <Button asChild variant="outline">
              <a href={`mailto:${siteConfig.supportEmail}`}>
                <Mail aria-hidden="true" />
                {isArabic ? 'راسلنا بالبريد' : 'Email Us'}
              </a>
            </Button>
          </div>
        </section>

        {/* Full Portfolio Grid */}
        <section id="all-brands" className="space-y-6" aria-labelledby="all-brands-heading">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <span className="h-6 w-1 rounded-pill bg-lime" aria-hidden="true" />
                <h2
                  id="all-brands-heading"
                  className="text-h2 font-bold uppercase tracking-wide text-text-primary"
                >
                  {isArabic
                    ? `جميع العلامات التي نوفرها (${PORTFOLIO_BRANDS.length})`
                    : `All Brands We Carry (${PORTFOLIO_BRANDS.length})`}
                </h2>
              </div>
              <p className="text-body text-text-secondary">
                {isArabic
                  ? `أجهزة أصلية عبر ${PORTFOLIO_BRANDS.length} علامة تجارية - اضغط على أي علامة لطلب التوفر أو السعر عند الطلب.`
                  : `Genuine hardware across ${PORTFOLIO_BRANDS.length} brands - tap any brand to request availability, price on request, or product on demand.`}
              </p>
            </div>

            <div className="relative w-full lg:max-w-xs">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-text-muted"
                aria-hidden="true"
              />
              <Input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={isArabic ? 'ابحث في العلامات...' : 'Search brands...'}
                aria-label={isArabic ? 'ابحث في العلامات التجارية' : 'Search brands'}
                className="pr-10 pl-10"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label={isArabic ? 'مسح البحث' : 'Clear brand search'}
                  className="absolute top-1/2 right-2 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-pill text-text-secondary hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              ) : null}
            </div>
          </div>

          <div
            role="group"
            aria-label={isArabic ? 'تصفية العلامات حسب الفئة' : 'Filter brands by line'}
            className="flex flex-wrap gap-2"
          >
            {BRAND_SECTORS.map((sector) => {
              const active = selectedSector === sector;
              return (
                <button
                  key={sector}
                  type="button"
                  onClick={() => setSelectedSector(sector)}
                  aria-pressed={active}
                  className={cn(
                    'min-h-11 rounded-pill px-4 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:min-h-9',
                    active
                      ? 'bg-lime text-on-lime'
                      : 'border border-border bg-surface text-text-secondary hover:border-lime/50 hover:text-text-primary',
                  )}
                >
                  {isArabic ? BRAND_SECTOR_LABELS_AR[sector] : sector}
                </button>
              );
            })}
          </div>

          {filteredBrands.length === 0 ? (
            <div className="rounded-card border border-border bg-surface p-8 text-center">
              <p className="text-body text-text-secondary">
                {isArabic
                  ? `لم يتم العثور على علامات مطابقة لـ "${searchQuery}". جرب كلمة أخرى أو تواصل معنا مباشرة.`
                  : `No brands matched "${searchQuery}". Try another keyword or ask our sourcing desk directly.`}
              </p>
              <Button
                type="button"
                variant="outline"
                className="mt-4"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedSector('All');
                }}
              >
                {isArabic ? 'إعادة ضبط البحث' : 'Reset Brand Filters'}
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {filteredBrands.map((brand) => (
                <article
                  key={brand.name}
                  className="group flex min-w-0 flex-col justify-between gap-4 rounded-card border border-border bg-surface p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-lime/60 sm:p-5"
                >
                  <div className="space-y-3">
                    <div className="flex h-16 items-center justify-center rounded-input border border-border bg-surface-raised px-3 transition-colors group-hover:border-lime/40">
                      <BrandLogoMark brand={brand.name} size="md" />
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="truncate text-base font-bold text-text-primary">
                          {brand.name}
                        </h3>
                        {brand.featuredPartner ? (
                          <span className="shrink-0 rounded-pill border border-border bg-surface-raised px-2 py-0.5 text-[11px] font-semibold text-lime">
                            {isArabic ? 'مخزون الإمارات' : 'UAE Stock'}
                          </span>
                        ) : null}
                      </div>
                      <p className="line-clamp-1 text-caption text-text-secondary">
                        {isArabic
                          ? BRAND_CATEGORY_LINE_AR[brand.name] ?? brand.categoryLine
                          : brand.categoryLine}
                      </p>
                      <p className="text-xs font-medium text-lime">
                        {isArabic
                          ? AR_STRINGS.labels.priceOnRequest
                          : PRICE_ON_REQUEST_LABEL}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 sm:flex-row">
                    <Button
                      type="button"
                      size="sm"
                      className="min-h-11 flex-1 rounded-pill text-xs sm:min-h-9"
                      onClick={() =>
                        handleWhatsAppEnquiry(
                          `${brand.name} pricing and availability`,
                        )
                      }
                    >
                      <MessageCircle aria-hidden="true" />
                      {isArabic ? 'استفسر' : 'Enquire'}
                    </Button>
                    {brand.catalogBrand &&
                    eligibleBrandSlugs.has(getBrandSlug(brand.catalogBrand)) ? (
                      <Button
                        asChild
                        variant="outline"
                        size="sm"
                        className="min-h-11 rounded-pill text-xs sm:min-h-9"
                      >
                        <Link
                          to={`${pfx}/brands/${getBrandSlug(brand.catalogBrand)}`}
                          aria-label={
                            isArabic
                              ? `استعراض منتجات ${brand.name}`
                              : `Browse ${brand.name} products`
                          }
                        >
                          {isArabic ? 'المنتجات' : 'Stock'}
                          <ArrowUpRight aria-hidden="true" />
                        </Link>
                      </Button>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* UAE & GCC Service Regions */}
        <section
          id="markets"
          aria-labelledby="markets-heading"
          className="space-y-5 rounded-card-lg border border-border bg-surface p-6 sm:p-8"
        >
          <div className="space-y-2">
            <Badge variant="outline">
              <Globe2 aria-hidden="true" />
              {isArabic ? 'مناطق الخدمة' : 'Service Region'}
            </Badge>
            <h2
              id="markets-heading"
              className="text-h2 font-bold text-text-primary"
            >
              {isArabic
                ? 'نخدم الإمارات ودول الخليج بشكل حصري'
                : 'Serving the UAE & GCC Exclusively'}
            </h2>
            <p className="max-w-2xl text-body text-text-secondary">
              {isArabic
                ? 'من مكتبنا التجاري في دبي ننسق الشحن السريع داخل جميع الإمارات والشحن المؤمن لدول مجلس التعاون الخليجي.'
                : 'From our Dubai trading base, we handle courier dispatch across all Emirates and insured regional shipping across the GCC.'}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {(isArabic ? SERVICE_REGIONS_AR : SERVICE_REGIONS).map((region) => (
              <span
                key={region}
                className="rounded-pill border border-border bg-surface-raised px-3.5 py-1.5 text-caption font-medium text-text-primary"
              >
                {region}
              </span>
            ))}
          </div>
        </section>

        {/* Bottom Sourcing CTA */}
        <section
          aria-label={isArabic ? 'توفير علامة مخصصة' : 'Custom brand sourcing'}
          className="flex flex-col justify-between gap-5 rounded-card-lg border border-border bg-surface p-6 sm:flex-row sm:items-center sm:p-8"
        >
          <div className="min-w-0 space-y-1.5">
            <p className="inline-flex items-center gap-2 text-caption font-semibold text-lime">
              <Building2 className="size-4" aria-hidden="true" />
              {isArabic
                ? `${AR_STRINGS.labels.productOnDemand} وتوفير مخصص`
                : `${PRODUCT_ON_DEMAND_LABEL} & Custom Sourcing`}
            </p>
            <h2 className="text-h2 font-bold text-text-primary">
              {isArabic
                ? 'هل تبحث عن علامة أو موديل غير مدرج؟'
                : "Can't Find a Specific Brand or Model?"}
            </h2>
            <p className="text-body text-text-secondary">
              {isArabic
                ? 'شاركنا اسم العلامة أو الموديل وسيتحقق فريقنا من توفره في الإمارات ودول الخليج حسب الطلب.'
                : 'Share any brand, SKU, or model and our team will check availability on demand across the UAE and GCC.'}
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Button
              type="button"
              onClick={() =>
                handleWhatsAppEnquiry('custom brand sourcing request')
              }
            >
              <MessageCircle aria-hidden="true" />
              {isArabic ? 'استفسر عن علامة' : 'Ask About a Brand'}
            </Button>
            <Button asChild variant="outline">
              <Link to={`${pfx}/contact?topic=brand-sourcing`}>
                {isArabic ? AR_STRINGS.nav.contact : 'Contact Us'}
                <ArrowRight className="rtl:rotate-180" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
