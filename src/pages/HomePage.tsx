import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Clock,
  Globe2,
  MessageCircle,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import {
  BrandMarquee,
  ComboField,
  HeroProductShowcase,
  HeroPromoSlot,
  PageMeta,
  ProductCard,
  QuickViewDialog,
  type HeroShowcaseItem,
} from '@/components/common';
import { PageShell } from '@/components/layout';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { SELLER_PROFILE, SELLER_REVIEWS } from '@/data/sellerProfile';
import {
  getProductModelOptions,
  PORTFOLIO_BRAND_OPTIONS,
  UAE_GCC_LOCATION_OPTIONS,
} from '@/lib/catalogOptions';
import {
  AR_STRINGS,
  getArabicProductCopy,
} from '@/lib/i18n/ar';
import { buildHomeJsonLd, buildHomeMeta, isArabicPathname } from '@/lib/seo';
import { getProductSlug } from '@/lib/seo/slug';
import {
  PRICE_ON_REQUEST_LABEL,
  PRODUCT_ON_DEMAND_LABEL,
  siteConfig,
} from '@/lib/site';
import { useToast } from '@/lib/toastContext';
import { useCatalog } from '@/lib/useCatalog';
import { openGeneralWhatsApp, openQuoteRequestWhatsApp } from '@/lib/whatsapp';
import type { Product } from '@/types/store';

const QUALITY_STEPS = [
  {
    step: 'STEP 01',
    stepAr: 'الخطوة 01',
    title: 'Direct Sourcing',
    titleAr: 'التوريد المباشر',
    description:
      'Verified trading partners and authorized channels for cameras, optics, and gaming hardware.',
    descriptionAr:
      'شركاء تجاريون معتمدون وقنوات موثوقة للكاميرات والعدسات ومعدات الألعاب.',
  },
  {
    step: 'STEP 02',
    stepAr: 'الخطوة 02',
    title: 'Serial & Optics Verification',
    titleAr: 'فحص البصريات والرقم التسلسلي',
    description:
      'Every camera body, lens element, and console is sensor-checked and serial-logged prior to dispatch.',
    descriptionAr:
      'يتم فحص المستشعر والعدسات وتوثيق الرقم التسلسلي لكل جهاز قبل الشحن.',
  },
  {
    step: 'STEP 03',
    stepAr: 'الخطوة 03',
    title: 'UAE & GCC Logistics',
    titleAr: 'التوصيل داخل الإمارات والخليج',
    description:
      'Carefully packed same-day UAE courier and insured GCC shipping across neighboring Gulf states.',
    descriptionAr:
      'تغليف محكم وشحن سريع داخل الإمارات مع توصيل مؤمن إلى دول الخليج.',
  },
] as const;

const PARTNER_GROUPS = [
  'Photographers & Filmmakers',
  'Production Studios',
  'Gaming Enthusiasts',
  'UAE & GCC Corporate Buyers',
] as const;

const PARTNER_GROUPS_AR = [
  'المصورون وصناع الأفلام',
  'استوديوهات الإنتاج',
  'عشاق الألعاب والكونسول',
  'الشركات في الإمارات والخليج',
] as const;

const NON_GADGET_HOME_PATTERN =
  /battery|cr2032|film|paper|strap|blimp|drive|spider-man/i;
const FLAGSHIP_GADGET_PATTERN =
  /mic|recorder|weebill|gimbal|controller|monitor/i;

function isHomeShowcaseProduct(item: Product): boolean {
  if (NON_GADGET_HOME_PATTERN.test(`${item.name} ${item.slug ?? ''}`)) {
    return false;
  }
  return (
    item.category === 'Cameras' ||
    item.category === 'Lenses' ||
    item.category === 'Consoles' ||
    FLAGSHIP_GADGET_PATTERN.test(item.name)
  );
}

/**
 * Simple corporate-clean B2B showcase homepage for Maaz Hub Electronics Trading LLC
 * with About Us section, Featured Catalog ("Price on request"), and Wholesale Quote Request.
 */
export function HomePage() {
  const { products } = useCatalog();
  const { showToast } = useToast();
  const { pathname } = useLocation();
  const isArabic = isArabicPathname(pathname);
  const pfx = isArabic ? '/ar' : '';
  const homeMeta = buildHomeMeta(isArabic);

  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [quoteForm, setQuoteForm] = useState({
    name: '',
    company: '',
    country: 'UAE',
    brand: '',
    model: '',
    quantity: '',
    notes: '',
  });
  const [quoteError, setQuoteError] = useState('');

  const [heroOrderIds, setHeroOrderIds] = useState<string[] | null>(null);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      const eligible = products.filter(isHomeShowcaseProduct);
      const pool = eligible.length >= 3 ? [...eligible] : [...products];
      for (let i = pool.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      setHeroOrderIds(
        pool.slice(0, Math.min(9, pool.length)).map((item) => item.id),
      );
    });
    return () => window.cancelAnimationFrame(raf);
  }, [products]);

  const heroItems: HeroShowcaseItem[] = useMemo(() => {
    const isHeroTagged = (item: Product) =>
      item.tags.some((tag) => {
        const normalized = tag.trim().toLowerCase();
        return normalized === 'hero featured' || normalized === 'hero';
      });

    const selected: Product[] = [];
    const seenIds = new Set<string>();

    const addUnique = (item?: Product) => {
      if (!item || seenIds.has(item.id)) return;
      seenIds.add(item.id);
      selected.push(item);
    };

    if (heroOrderIds) {
      for (const id of heroOrderIds) {
        addUnique(products.find((item) => item.id === id));
      }
    } else {
      for (const item of products) {
        if (item.source === 'seller' && isHeroTagged(item)) addUnique(item);
      }
      for (const item of products) {
        if (isHeroTagged(item)) addUnique(item);
      }
      addUnique(products.find((item) => item.id === 'mh-cam-sony-a7iv'));
      addUnique(products.find((item) => item.id === 'mh-lns-sigma-2470'));
      for (const item of products) {
        if (selected.length < 6) addUnique(item);
      }
    }

    return selected.map((item) => {
      const catLabel = isArabic
        ? (AR_STRINGS.categoryMap[item.category] ?? item.category)
        : item.category;
      return {
        id: item.id,
        title: item.name,
        subtitle: `${item.brand} \u2022 ${catLabel}`,
        specs: isArabic ? getArabicProductCopy(item).shortSpecs : item.shortSpecs,
        image: item.images[0] ?? '/images/products/angle-detail.svg',
        href: `${pfx}/products/${getProductSlug(item)}`,
      };
    });
  }, [products, heroOrderIds, pfx, isArabic]);

  const [heroRotation, setHeroRotation] = useState<{
    index: number;
    prevIndex: number | null;
    tick: number;
  }>({ index: 0, prevIndex: null, tick: 0 });
  const [heroPaused, setHeroPaused] = useState(false);

  const selectHeroIndex = useCallback(
    (nextIndex: number) => {
      if (heroItems.length <= 1) return;
      const total = heroItems.length;
      const wrapped = ((nextIndex % total) + total) % total;
      setHeroRotation((prev) =>
        prev.index === wrapped
          ? prev
          : { index: wrapped, prevIndex: prev.index, tick: prev.tick + 1 },
      );
    },
    [heroItems.length],
  );

  useEffect(() => {
    if (heroPaused || heroItems.length <= 1) return;
    const total = heroItems.length;
    const timer = window.setInterval(() => {
      setHeroRotation((prev) => ({
        index: (prev.index + 1) % total,
        prevIndex: prev.index,
        tick: prev.tick + 1,
      }));
    }, 3500);
    return () => window.clearInterval(timer);
  }, [heroPaused, heroItems.length]);

  const getSlotItem = (slotOffset: number, idx: number | null) => {
    if (idx === null || heroItems.length === 0) return null;
    return heroItems[(idx + slotOffset) % heroItems.length];
  };

  const slot1Current = getSlotItem(1, heroRotation.index);
  const slot1Exiting = getSlotItem(1, heroRotation.prevIndex);
  const slot2Current = getSlotItem(2, heroRotation.index);
  const slot2Exiting = getSlotItem(2, heroRotation.prevIndex);

  const featuredProducts = products.slice(0, 4);
  const rfqModelOptions = useMemo(
    () => getProductModelOptions(products, quoteForm.brand),
    [products, quoteForm.brand],
  );
  const rfqQuantityOptions = [
    '1 Unit',
    '2–5 Units',
    '5–10 Units',
    '10+ Units (Bulk)',
  ] as const;

  const handleQuoteSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (
      quoteForm.name.trim().length < 2 ||
      quoteForm.model.trim().length < 2
    ) {
      setQuoteError(
        isArabic
          ? 'يرجى إدخال الاسم واسم المنتج أو الموديل المطلوب.'
          : 'Please enter your name and the product or model you need.',
      );
      return;
    }

    setQuoteError('');
    const result = openQuoteRequestWhatsApp({
      requestType: 'Quote Inquiry',
      name: quoteForm.name.trim(),
      company: quoteForm.company.trim() || 'Individual / Direct Buyer',
      country: quoteForm.country.trim() || 'UAE',
      brand: quoteForm.brand.trim() || 'Any Brand',
      model: quoteForm.model.trim(),
      quantity: quoteForm.quantity.trim() || '1+',
      notes: quoteForm.notes.trim(),
    });

    if (result.demoMode) {
      showToast({
        title: isArabic
          ? AR_STRINGS.labels.demoModeTitle
          : 'Quote Inquiry Prepared (Demo Mode)',
        description: isArabic
          ? AR_STRINGS.labels.demoModeDesc
          : 'Configure VITE_SELLER_WHATSAPP to launch WhatsApp directly with your structured RFQ message.',
        variant: 'info',
      });
    } else {
      showToast({
        title: isArabic ? 'جاري فتح واتساب' : 'Opening WhatsApp Quote',
        description: isArabic
          ? 'تفاصيل طلبك جاهزة للإرسال مباشرة إلى مكتب المبيعات.'
          : 'Your quote details are ready to send to our trading desk.',
      });
    }
  };

  return (
    <PageShell>
      <PageMeta
        meta={homeMeta}
        title={homeMeta.title}
        jsonLd={buildHomeJsonLd()}
      />

      <div className="w-full space-y-14 px-4 py-6 sm:px-6 md:py-10 lg:px-10 xl:px-12">
        {/* Responsive Unified Hero Showcase (1 H1 across mobile & desktop) */}
        <section
          className="grid grid-cols-1 gap-5 md:grid-cols-12"
          aria-label={isArabic ? 'العرض الرئيسي' : 'Hero showcase'}
        >
          <div className="relative flex flex-col justify-between overflow-hidden rounded-card-lg border border-border bg-surface p-5 sm:p-8 md:col-span-8 lg:flex-row lg:items-center lg:gap-8">
            <div className="z-10 max-w-xl space-y-3 sm:space-y-4">
              <Badge className="animate-hero-reveal">
                <Globe2 aria-hidden="true" />
                {isArabic ? 'دبي · الإمارات ودول الخليج' : 'DUBAI \u00b7 UAE & GCC'}
              </Badge>

              <h1 className="animate-hero-reveal animate-hero-delay-1 text-h1 font-bold leading-tight tracking-tight text-text-primary sm:text-display">
                {isArabic ? (
                  <>
                    تجارة الكاميرات والإلكترونيات،{' '}
                    <span className="text-lime">بكل سهولة وموثوقية.</span>
                  </>
                ) : (
                  <>
                    Electronics &amp; Camera Trading,{' '}
                    <span className="text-lime">Simplified.</span>
                  </>
                )}
              </h1>

              <p className="animate-hero-reveal animate-hero-delay-1 text-body leading-relaxed text-text-secondary">
                {isArabic
                  ? `توفر ${AR_STRINGS.brandName} كاميرات ميرورليس مفحوصة ومعدات سينما وعدسات وأجهزة ألعاب وإكسسوارات في الإمارات والخليج بنظام `
                  : `${siteConfig.name} supplies verified mirrorless cameras, cinema rigs, lenses, consoles, and accessories across the UAE and GCC. `}
                <strong className="text-lime md:font-semibold">
                  {isArabic ? AR_STRINGS.labels.priceOnRequest : PRICE_ON_REQUEST_LABEL}
                </strong>{' '}
                &middot;{' '}
                <strong className="text-text-primary md:font-normal">
                  {isArabic
                    ? AR_STRINGS.labels.productOnDemand
                    : PRODUCT_ON_DEMAND_LABEL.toLowerCase()}
                </strong>
                .
              </p>

              <div className="animate-hero-reveal animate-hero-delay-2 grid grid-cols-2 gap-2.5 pt-1 md:flex md:flex-wrap md:gap-3">
                <Button
                  asChild
                  className="w-full gap-1.5 px-2.5 text-xs sm:gap-2 sm:px-5 sm:text-sm md:w-auto"
                >
                  <Link to={`${pfx}/products`}>
                    {isArabic ? AR_STRINGS.labels.exploreCatalog : 'Explore Catalog'}
                    <ArrowRight
                      className="size-3.5 shrink-0 sm:size-4 rtl:rotate-180"
                      aria-hidden="true"
                    />
                  </Link>
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="w-full px-2.5 text-xs sm:px-5 sm:text-sm md:hidden"
                  onClick={() => {
                    const el = document.getElementById('quote-request');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  {isArabic ? 'اطلب عرض سعر' : 'Request Quote'}
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="hidden md:inline-flex"
                >
                  <Link to={`${pfx}/about`}>
                    {isArabic ? AR_STRINGS.nav.about : 'About Us'}
                  </Link>
                </Button>
              </div>

              <div className="hidden flex-wrap gap-4 pt-3 text-caption text-text-secondary md:flex">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="size-4 text-lime" aria-hidden="true" />
                  {isArabic ? 'أجهزة مفحوصة ومضمونة' : 'Verified Hardware'}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="size-4 text-lime" aria-hidden="true" />
                  {isArabic ? 'رد خلال 24 ساعة' : '24h Quote Turnaround'}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Building2 className="size-4 text-lime" aria-hidden="true" />
                  {isArabic ? AR_STRINGS.labels.productOnDemand : PRODUCT_ON_DEMAND_LABEL}
                </span>
              </div>
            </div>

            {heroItems.length > 0 ? (
              <div className="mt-4 shrink-0 md:mt-6 lg:mt-0">
                <HeroProductShowcase
                  items={heroItems}
                  activeIndex={heroRotation.index}
                  prevIndex={heroRotation.prevIndex}
                  turnTick={heroRotation.tick}
                  onSelectIndex={selectHeroIndex}
                  onPauseChange={setHeroPaused}
                />
              </div>
            ) : null}
          </div>

          <div className="hidden grid-rows-2 gap-5 md:col-span-4 md:grid">
            {slot1Current ? (
              <HeroPromoSlot
                currentItem={slot1Current}
                exitingItem={slot1Exiting}
                turnTick={heroRotation.tick}
                stagger={1}
                onPauseChange={setHeroPaused}
              />
            ) : null}

            {slot2Current ? (
              <HeroPromoSlot
                currentItem={slot2Current}
                exitingItem={slot2Exiting}
                turnTick={heroRotation.tick}
                stagger={2}
                onPauseChange={setHeroPaused}
              />
            ) : null}
          </div>
        </section>

        {/* Featured Hardware Showcase (No Add to Cart, No Prices) */}
        <section className="space-y-5" aria-labelledby="featured-catalog-heading">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="h-6 w-1 rounded-pill bg-lime" aria-hidden="true" />
              <h2
                id="featured-catalog-heading"
                className="text-h2 font-bold uppercase tracking-wide text-text-primary"
              >
                {isArabic ? 'أبرز المعدات المتوفرة' : 'Featured Equipment'}
              </h2>
            </div>
            <Link
              to={`${pfx}/products`}
              className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-text-secondary transition-colors hover:text-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:min-h-9"
            >
              {isArabic ? 'عرض كل المنتجات' : 'View Full Catalog'}
              <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {featuredProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                priority={index === 0}
                showQuickView
                onQuickView={setQuickViewProduct}
                className={
                  index === 0
                    ? 'animate-card-reveal animate-stagger-0'
                    : index === 1
                      ? 'animate-card-reveal animate-stagger-1'
                      : index === 2
                        ? 'animate-card-reveal animate-stagger-2'
                        : 'animate-card-reveal animate-stagger-3'
                }
              />
            ))}
          </div>
        </section>

        {/* About Us Section */}
        <section
          id="about-us"
          aria-labelledby="about-home-heading"
          className="space-y-8 rounded-card-lg border border-border bg-surface p-5 sm:p-8"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="min-w-0 space-y-4 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="outline">
                  {isArabic ? AR_STRINGS.nav.about : 'About Us'}
                </Badge>
                <Badge>
                  {isArabic ? 'تأسست 2013 · منذ 2013' : 'Established 2013 \u00b7 Since 2013'}
                </Badge>
              </div>
              <h2
                id="about-home-heading"
                className="text-h2 font-bold tracking-tight text-text-primary"
              >
                {isArabic ? AR_STRINGS.brandName : siteConfig.name}
              </h2>
              <p className="text-body leading-relaxed text-text-secondary">
                {isArabic
                  ? `نعمل منذ عام 2013 من دبي في دولة الإمارات العربية المتحدة، ولدينا خبرة تزيد على 13 عاماً في توريد الكاميرات الاحترافية ومعدات السينما والعدسات الدقيقة وأجهزة الألعاب في الإمارات ودول الخليج (السعودية وقطر والكويت وعُمان والبحرين).`
                  : `Operating since 2013 from Dubai, UAE, ${siteConfig.name} has over a decade of trusted experience supplying verified mirrorless cameras, cinema rigs, precision lenses, and gaming hardware across the Emirates and wider GCC (Saudi Arabia, Qatar, Kuwait, Oman, and Bahrain).`}
              </p>
              <p className="text-body leading-relaxed text-text-secondary">
                {isArabic
                  ? 'سواء كنت تبحث عن مخزون جاهز أو موديل خاص يتم توفيره حسب الطلب، نقدم لك السعر المباشر عند الطلب مع توصيل موثوق داخل الإمارات ودول الخليج.'
                  : 'Whether you need ready stock or a specific model sourced on demand, every item is quoted directly on request with straightforward UAE and GCC delivery.'}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {(isArabic ? PARTNER_GROUPS_AR : PARTNER_GROUPS).map((partner) => (
                  <span
                    key={partner}
                    className="rounded-pill border border-border bg-surface-raised px-3 py-1 text-caption font-medium text-text-primary"
                  >
                    {partner}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <Button asChild variant="outline">
                  <Link to={`${pfx}/about`}>
                    {isArabic ? 'اقرأ المزيد عنا' : 'Read More About Us'}
                    <ArrowRight className="rtl:rotate-180" aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild variant="secondary">
                  <Link to={`${pfx}/brands`}>
                    {isArabic ? 'تصفح العلامات' : 'Explore Our Brands'}
                    <ArrowRight className="rtl:rotate-180" aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild variant="outline">
                  <Link to={`${pfx}/dubai`}>
                    {isArabic ? 'مكتب ديرة، دبي' : 'Dubai / Deira Desk'}
                    <ArrowRight className="rtl:rotate-180" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </div>

            <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
              {QUALITY_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-card border border-border bg-surface-raised p-4"
                >
                  <span className="inline-block rounded-pill bg-lime px-2.5 py-0.5 text-[11px] font-bold text-on-lime">
                    {isArabic ? item.stepAr : item.step}
                  </span>
                  <h3 className="mt-2 text-base font-semibold text-text-primary">
                    {isArabic ? item.titleAr : item.title}
                  </h3>
                  <p className="mt-1 text-caption text-text-secondary">
                    {isArabic ? item.descriptionAr : item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Verified UAE & GCC Seller Metrics & Customer Reviews */}
          <div className="space-y-5 border-t border-border pt-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-caption font-semibold uppercase tracking-wider text-lime">
                  {isArabic
                    ? 'تقييم عملاء الإمارات والخليج الموثق · منذ 2013'
                    : 'Verified UAE & GCC Customer Rating \u00b7 Since 2013'}
                </p>
                <h3 className="text-h3 font-bold text-text-primary">
                  {isArabic
                    ? `تقييم ${SELLER_PROFILE.rating}/5 عبر ${SELLER_PROFILE.ratingsCount} تقييم عميل (${SELLER_PROFILE.reviewsCount} مراجعة)`
                    : `Rated ${SELLER_PROFILE.rating}/5 across ${SELLER_PROFILE.ratingsCount} Customer Ratings (${SELLER_PROFILE.reviewsCount} Reviews)`}
                </h3>
              </div>
              <Button
                asChild
                variant="outline"
                className="text-lime hover:border-lime hover:text-lime"
              >
                <Link to={`${pfx}/about`}>
                  <span>{isArabic ? 'عرض سجل التقييمات' : 'View Track Record'}</span>
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-card border border-border bg-surface-raised p-4">
                <p className="flex items-center gap-1.5 text-h2 font-bold text-lime">
                  <Star className="size-5 fill-rating text-rating" aria-hidden="true" />
                  {SELLER_PROFILE.rating}
                </p>
                <p className="mt-1 text-caption text-text-secondary">
                  {SELLER_PROFILE.positiveRatingPercent}{' '}
                  {isArabic ? AR_STRINGS.labels.positiveRatings : 'Positive Ratings'}
                </p>
              </div>
              <div className="rounded-card border border-border bg-surface-raised p-4">
                <p className="text-h2 font-bold text-text-primary">
                  {SELLER_PROFILE.customersLast90Days}
                </p>
                <p className="mt-1 text-caption text-text-secondary">
                  {isArabic ? AR_STRINGS.labels.customers90Days : 'Customers (Last 90 Days)'}
                </p>
              </div>
              <div className="rounded-card border border-border bg-surface-raised p-4">
                <p className="text-h2 font-bold text-text-primary">
                  {SELLER_PROFILE.productAsDescribedPercent}
                </p>
                <p className="mt-1 text-caption text-text-secondary">
                  {isArabic ? AR_STRINGS.labels.productAsDescribed : 'Product as Described'}
                </p>
              </div>
              <div className="rounded-card border border-border bg-surface-raised p-4">
                <p className="text-h2 font-bold text-text-primary">
                  {isArabic ? SELLER_PROFILE.partnerSinceAr : SELLER_PROFILE.partnerSince}
                </p>
                <p className="mt-1 text-caption text-text-secondary">
                  {isArabic ? SELLER_PROFILE.partnerTenureAr : SELLER_PROFILE.partnerTenure}
                </p>
              </div>
            </div>

            <div className="grid gap-3 md:grid-cols-3">
              {SELLER_REVIEWS.slice(0, 3).map((review) => (
                <article
                  key={review.id}
                  className="flex flex-col justify-between gap-2 rounded-card border border-border bg-surface-raised p-4"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-text-primary">
                        {isArabic ? review.authorAr : review.author}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-lime">
                        <Star className="size-3 fill-rating text-rating" aria-hidden="true" />
                        {review.rating}.0
                      </span>
                    </div>
                    <p className="text-caption text-text-secondary">
                      &ldquo;{isArabic ? review.commentAr : review.comment}&rdquo;
                    </p>
                  </div>
                  <p className="text-[11px] text-text-muted">
                    {isArabic ? AR_STRINGS.labels.verifiedPurchase : 'Verified Purchase'} &middot;{' '}
                    {isArabic ? review.dateAr : review.date}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Simple Wholesale Quote Section (Whizz-inspired) */}
        <section
          id="quote-request"
          aria-labelledby="quote-heading"
          className="grid grid-cols-1 gap-8 rounded-card-lg border border-border bg-surface p-5 sm:p-8 lg:grid-cols-12"
        >
          <div className="min-w-0 space-y-4 lg:col-span-5">
            <Badge>
              <MessageCircle aria-hidden="true" />
              {isArabic ? 'مكتب المبيعات المباشر' : 'Direct Trading Desk'}
            </Badge>
            <h2
              id="quote-heading"
              className="text-h2 font-bold text-text-primary"
            >
              {isArabic ? 'احصل على عرض سعر خلال 24 ساعة' : 'Get a Quote in 24 Hours'}
            </h2>
            <p className="text-body text-text-secondary">
              {isArabic
                ? 'هل تحتاج أسعاراً محدثة أو توفير موديل حسب الطلب أو توقيت الشحن في الإمارات والخليج؟ شارك الموديلات المطلوبة وسيرد فريقنا عبر واتساب.'
                : 'Need live pricing, product on demand sourcing, or UAE & GCC delivery timelines? Share your requested models and our trading desk replies directly on WhatsApp.'}
            </p>
            <ul className="space-y-2.5 text-sm text-text-secondary">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="size-4 shrink-0 text-lime" aria-hidden="true" />
                <span>
                  {isArabic
                    ? 'تسعير الكاميرات والعدسات وأجهزة الألعاب عند الطلب'
                    : 'All cameras, lenses & consoles quoted on request'}
                </span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="size-4 shrink-0 text-lime" aria-hidden="true" />
                <span>
                  {isArabic
                    ? `${AR_STRINGS.labels.productOnDemand} - توفير موديلات خاصة`
                    : `${PRODUCT_ON_DEMAND_LABEL} - custom model sourcing`}
                </span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="size-4 shrink-0 text-lime" aria-hidden="true" />
                <span>
                  {isArabic
                    ? 'التحقق من الرقم التسلسلي والفحص الفني'
                    : 'Serial verification & inspection confirmation'}
                </span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="size-4 shrink-0 text-lime" aria-hidden="true" />
                <span>
                  {isArabic ? 'شحن وتوصيل للإمارات ودول الخليج' : 'UAE & GCC courier delivery'}
                </span>
              </li>
            </ul>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                const res = openGeneralWhatsApp('UAE & GCC quote inquiry');
                if (res.demoMode) {
                  showToast({
                    title: isArabic ? AR_STRINGS.labels.demoModeTitle : 'Demo Mode Active',
                    description: isArabic
                      ? AR_STRINGS.labels.demoModeDesc
                      : 'WhatsApp dispatch is disabled on this public preview.',
                    variant: 'info',
                  });
                }
              }}
            >
              <MessageCircle aria-hidden="true" />
              {isArabic ? 'تحدث مباشرة على واتساب' : 'Chat Directly on WhatsApp'}
            </Button>
          </div>

          <form
            onSubmit={handleQuoteSubmit}
            className="min-w-0 space-y-4 rounded-card border border-border bg-surface-raised p-4 sm:p-6 lg:col-span-7"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label
                  htmlFor="rfq-name"
                  className="text-caption font-medium text-text-secondary"
                >
                  {isArabic ? 'الاسم الكامل *' : 'Full Name *'}
                </label>
                <Input
                  id="rfq-name"
                  value={quoteForm.name}
                  onChange={(e) =>
                    setQuoteForm({ ...quoteForm, name: e.target.value })
                  }
                  placeholder={isArabic ? 'اسمك الكامل' : 'Your name'}
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="rfq-company"
                  className="text-caption font-medium text-text-secondary"
                >
                  {isArabic ? 'الشركة / الاستوديو' : 'Company / Studio'}
                </label>
                <Input
                  id="rfq-company"
                  value={quoteForm.company}
                  onChange={(e) =>
                    setQuoteForm({ ...quoteForm, company: e.target.value })
                  }
                  placeholder={isArabic ? 'اسم الشركة أو الاستوديو' : 'Company name'}
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="rfq-brand"
                  className="text-caption font-medium text-text-secondary"
                >
                  {isArabic ? AR_STRINGS.labels.brand : 'Brand'}
                </label>
                <ComboField
                  id="rfq-brand"
                  value={quoteForm.brand}
                  onChange={(brand) => setQuoteForm({ ...quoteForm, brand })}
                  options={PORTFOLIO_BRAND_OPTIONS}
                  placeholder={
                    isArabic ? 'مثال: Sony, Canon, Fujifilm' : 'Select or type brand'
                  }
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="rfq-model"
                  className="text-caption font-medium text-text-secondary"
                >
                  {isArabic ? 'المنتج / الموديل *' : 'Product / Model *'}
                </label>
                <ComboField
                  id="rfq-model"
                  value={quoteForm.model}
                  onChange={(model) => setQuoteForm({ ...quoteForm, model })}
                  options={rfqModelOptions}
                  placeholder={
                    isArabic
                      ? 'مثال: Alpha A7 IV, Osmo Pocket 4'
                      : 'Select or type model (e.g. Alpha 7 IV)'
                  }
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="rfq-qty"
                  className="text-caption font-medium text-text-secondary"
                >
                  {isArabic ? 'الكمية' : 'Quantity'}
                </label>
                <ComboField
                  id="rfq-qty"
                  value={quoteForm.quantity}
                  onChange={(quantity) => setQuoteForm({ ...quoteForm, quantity })}
                  options={rfqQuantityOptions}
                  placeholder={isArabic ? 'مثال: 5 وحدات' : 'Select or type quantity'}
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="rfq-country"
                  className="text-caption font-medium text-text-secondary"
                >
                  {isArabic ? 'المدينة / الدولة' : 'Location / Country'}
                </label>
                <ComboField
                  id="rfq-country"
                  value={quoteForm.country}
                  onChange={(country) => setQuoteForm({ ...quoteForm, country })}
                  options={UAE_GCC_LOCATION_OPTIONS}
                  placeholder={isArabic ? 'دبي، الإمارات' : 'Select or type city / country'}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="rfq-notes"
                className="text-caption font-medium text-text-secondary"
              >
                {isArabic ? 'ملاحظات إضافية' : 'Additional Notes'}
              </label>
              <Input
                id="rfq-notes"
                value={quoteForm.notes}
                onChange={(e) =>
                  setQuoteForm({ ...quoteForm, notes: e.target.value })
                }
                placeholder={
                  isArabic
                    ? 'تفاصيل الحالة المفضلة أو الاستفسار أو متطلبات الشحن'
                    : 'Preferred condition, trade-in inquiry, or delivery requirements'
                }
              />
            </div>

            {quoteError ? (
              <p className="text-caption text-danger">{quoteError}</p>
            ) : null}

            <Button
              type="submit"
              className="w-full whitespace-nowrap sm:w-auto"
            >
              <MessageCircle aria-hidden="true" />
              {isArabic
                ? AR_STRINGS.labels.requestQuoteWhatsapp
                : 'Request Quote on WhatsApp'}
            </Button>
          </form>
        </section>

        {/* Continuous Right-to-Left Brand Logo Train */}
        <BrandMarquee />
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
