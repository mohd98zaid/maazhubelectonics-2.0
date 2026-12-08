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
  Sparkles,
  Star,
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import {
  BrandMarquee,
  HeroProductShowcase,
  HeroPromoSlot,
  PageMeta,
  ProductCard,
  ProductGridSkeleton,
  QuickViewDialog,
  type HeroShowcaseItem,
} from '@/components/common';
import { PageShell } from '@/components/layout';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { SELLER_PROFILE, SELLER_REVIEWS } from '@/data/sellerProfile';
import { AR_STRINGS } from '@/lib/i18n/ar';
import { buildHomeJsonLd, buildHomeMeta, isArabicPathname } from '@/lib/seo';
import { getProductSlug } from '@/lib/seo/slug';
import {
  PRICE_ON_REQUEST_LABEL,
  PRODUCT_ON_DEMAND_LABEL,
  siteConfig,
} from '@/lib/site';
import { useToast } from '@/lib/toastContext';
import { useCatalog } from '@/lib/useCatalog';
import { cn } from '@/lib/utils';
import { openGeneralWhatsApp, openQuoteRequestWhatsApp } from '@/lib/whatsapp';
import type { Product } from '@/types/store';

const QUALITY_STEPS = [
  {
    step: 'STEP 01',
    title: 'Direct Sourcing',
    description:
      'Verified trading partners and authorized channels for cameras, optics, and gaming hardware.',
  },
  {
    step: 'STEP 02',
    title: 'Serial & Optics Verification',
    description:
      'Every camera body, lens element, and console is sensor-checked and serial-logged prior to dispatch.',
  },
  {
    step: 'STEP 03',
    title: 'UAE & GCC Logistics',
    description:
      'Carefully packed same-day UAE courier and insured GCC shipping across neighboring Gulf states.',
  },
] as const;

const PARTNER_GROUPS = [
  'Photographers & Filmmakers',
  'Production Studios',
  'Gaming Enthusiasts',
  'UAE & GCC Corporate Buyers',
] as const;

/**
 * Simple corporate-clean B2B showcase homepage for Maaz Hub Electronics Trading LLC
 * with About Us section, Featured Catalog ("Price on request"), and Wholesale Quote Request.
 */
export function HomePage() {
  const { products, isLoading } = useCatalog();
  const { showToast } = useToast();
  const { pathname } = useLocation();
  const isArabic = isArabicPathname(pathname);
  const pfx = isArabic ? '/ar' : '';
  const homeMeta = buildHomeMeta(isArabic);

  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [quoteForm, setQuoteForm] = useState({
    requestType: 'Quote Inquiry' as 'Quote Inquiry' | 'Product on Demand',
    name: '',
    company: '',
    country: 'UAE',
    brand: '',
    model: '',
    quantity: '',
    notes: '',
  });
  const [quoteError, setQuoteError] = useState('');

  const heroItems: HeroShowcaseItem[] = useMemo(() => {
    const isHeroTagged = (item: Product) =>
      item.tags.some((tag) => {
        const normalized = tag.trim().toLowerCase();
        return normalized === 'hero featured' || normalized === 'hero';
      });

    const selected: Product[] = [];
    const seenIds = new Set<string>();

    const addUnique = (item?: Product) => {
      if (!item || seenIds.has(item.id) || selected.length >= 3) return;
      seenIds.add(item.id);
      selected.push(item);
    };

    for (const item of products) {
      if (item.source === 'seller' && isHeroTagged(item)) addUnique(item);
    }
    for (const item of products) {
      if (isHeroTagged(item)) addUnique(item);
    }
    addUnique(products.find((item) => item.id === 'mh-cam-sony-a7iv'));
    addUnique(products.find((item) => item.id === 'mh-lns-sigma-2470'));
    for (const item of products) {
      addUnique(item);
    }

    return selected.map((item) => ({
      id: item.id,
      title: item.name,
      subtitle: `${item.brand} • ${item.category}`,
      specs: item.shortSpecs,
      image: item.images[0] ?? '/images/products/angle-detail.svg',
      href: `${pfx}/products/${getProductSlug(item)}`,
    }));
  }, [products, pfx]);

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

  const handleQuoteSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (
      quoteForm.name.trim().length < 2 ||
      quoteForm.model.trim().length < 2
    ) {
      setQuoteError('Please enter your name and the product or model you need.');
      return;
    }

    setQuoteError('');
    const result = openQuoteRequestWhatsApp({
      requestType: quoteForm.requestType,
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
        title: 'Quote Inquiry Prepared (Demo Mode)',
        description:
          'Configure VITE_SELLER_WHATSAPP to launch WhatsApp directly with your structured RFQ message.',
        variant: 'info',
      });
    } else {
      showToast({
        title: 'Opening WhatsApp Quote',
        description: 'Your quote details are ready to send to our trading desk.',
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
        {/* Mobile Hero (< md) - Single Navbar search handles search cleanly */}
        <section className="space-y-4 md:hidden" aria-label="Featured company overview">
          <div className="rounded-card-lg border border-border bg-surface p-5">
            <div className="space-y-3">
              <Badge>
                <Sparkles aria-hidden="true" />
                UAE &amp; GCC Trading
              </Badge>
              <h1 className="text-h2 font-bold leading-tight text-text-primary">
                {isArabic
                  ? 'كاميرات، عدسات ومعدات ألعاب في دبي والخليج.'
                  : 'Cameras, Optics & Gaming Hardware.'}
              </h1>
              <p className="text-caption leading-relaxed text-text-secondary">
                {isArabic
                  ? `${AR_STRINGS.brandName} توفر أجهزة تصوير وألعاب مفحوصة في الإمارات والخليج.`
                  : `${siteConfig.name} supplies inspected imaging and gaming gear.`}{' '}
                <strong className="text-lime">
                  {isArabic ? AR_STRINGS.labels.priceOnRequest : PRICE_ON_REQUEST_LABEL}
                </strong>{' '}
                &middot;{' '}
                <strong className="text-text-primary">
                  {isArabic ? AR_STRINGS.labels.productOnDemand : PRODUCT_ON_DEMAND_LABEL}
                </strong>
                .
              </p>
              <div className="flex flex-wrap gap-2.5 pt-1">
                <Button asChild size="sm" className="min-h-11 px-5">
                  <Link to={`${pfx}/products`}>
                    {isArabic ? AR_STRINGS.labels.exploreCatalog : 'Explore Catalog'}
                    <ArrowRight className="rtl:rotate-180" aria-hidden="true" />
                  </Link>
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="min-h-11 px-4"
                  onClick={() => {
                    const el = document.getElementById('quote-request');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Request Quote
                </Button>
              </div>
            </div>

            {heroItems.length > 0 ? (
              <div className="mt-4">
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
        </section>

        {/* Desktop Split Hero (>= md) */}
        <section
          className="hidden gap-5 md:grid md:grid-cols-12"
          aria-label="Hero showcase"
        >
          <div className="relative flex flex-col justify-between overflow-hidden rounded-card-lg border border-border bg-surface p-8 md:col-span-8 lg:flex-row lg:items-center lg:gap-8">
            <div className="z-10 max-w-xl space-y-4">
              <Badge>
                <Globe2 aria-hidden="true" />
                DUBAI &middot; UAE &amp; GCC
              </Badge>

              <h1 className="text-display font-bold tracking-tight text-text-primary">
                Electronics &amp; Camera Trading,{' '}
                <span className="text-lime">Simplified.</span>
              </h1>

              <p className="text-body leading-relaxed text-text-secondary">
                {siteConfig.name} supplies verified mirrorless cameras, cinema rigs, lenses, consoles, and accessories across the UAE and GCC. {PRICE_ON_REQUEST_LABEL} &amp; {PRODUCT_ON_DEMAND_LABEL.toLowerCase()}.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <Button asChild size="lg">
                  <Link to="/products">
                    Explore Catalog
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link to="/about">About Us</Link>
                </Button>
              </div>

              <div className="flex flex-wrap gap-4 pt-3 text-caption text-text-secondary">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="size-4 text-lime" aria-hidden="true" />
                  Verified Hardware
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="size-4 text-lime" aria-hidden="true" />
                  24h Quote Turnaround
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Building2 className="size-4 text-lime" aria-hidden="true" />
                  {PRODUCT_ON_DEMAND_LABEL}
                </span>
              </div>
            </div>

            {heroItems.length > 0 ? (
              <div className="mt-6 shrink-0 lg:mt-0">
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

          <div className="grid grid-rows-2 gap-5 md:col-span-4">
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

          {isLoading ? (
            <ProductGridSkeleton count={4} />
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
              {featuredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  showQuickView
                  onQuickView={setQuickViewProduct}
                />
              ))}
            </div>
          )}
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
                <Badge variant="outline">About Us</Badge>
                <Badge>Established 2013 &middot; Since 2013</Badge>
              </div>
              <h2
                id="about-home-heading"
                className="text-h1 font-bold tracking-tight text-text-primary"
              >
                {siteConfig.name}
              </h2>
              <p className="text-body leading-relaxed text-text-secondary">
                Operating since 2013 from Dubai, UAE, {siteConfig.name} has over a decade of trusted experience supplying verified mirrorless cameras, cinema rigs, precision lenses, and gaming hardware across the Emirates and wider GCC (Saudi Arabia, Qatar, Kuwait, Oman, and Bahrain).
              </p>
              <p className="text-body leading-relaxed text-text-secondary">
                Whether you need ready stock or a specific model sourced on demand, every item is quoted directly on request with straightforward UAE and GCC delivery.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {PARTNER_GROUPS.map((partner) => (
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
                    {item.step}
                  </span>
                  <h3 className="mt-2 text-sm font-semibold text-text-primary">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-caption text-text-secondary">
                    {item.description}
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
                  Verified UAE &amp; GCC Customer Rating &middot; Since 2013
                </p>
                <h3 className="text-h3 font-bold text-text-primary">
                  Rated {SELLER_PROFILE.rating}/5 across {SELLER_PROFILE.ratingsCount} Customer Ratings ({SELLER_PROFILE.reviewsCount} Reviews)
                </h3>
              </div>
              <Link
                to="/about"
                className="inline-flex min-h-10 items-center gap-1.5 rounded-pill border border-border bg-surface-raised px-4 text-xs font-semibold text-lime transition-colors hover:border-lime"
              >
                <span>View Track Record</span>
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-input border border-border bg-surface-raised p-3.5">
                <p className="flex items-center gap-1.5 text-lg font-bold text-lime">
                  <Star className="size-4 fill-rating text-rating" aria-hidden="true" />
                  {SELLER_PROFILE.rating}
                </p>
                <p className="text-caption text-text-secondary">
                  {SELLER_PROFILE.positiveRatingPercent} Positive Ratings
                </p>
              </div>
              <div className="rounded-input border border-border bg-surface-raised p-3.5">
                <p className="text-lg font-bold text-text-primary">
                  {SELLER_PROFILE.customersLast90Days}
                </p>
                <p className="text-caption text-text-secondary">
                  Customers (Last 90 Days)
                </p>
              </div>
              <div className="rounded-input border border-border bg-surface-raised p-3.5">
                <p className="text-lg font-bold text-text-primary">
                  {SELLER_PROFILE.productAsDescribedPercent}
                </p>
                <p className="text-caption text-text-secondary">
                  Product as Described
                </p>
              </div>
              <div className="rounded-input border border-border bg-surface-raised p-3.5">
                <p className="text-lg font-bold text-text-primary">
                  {SELLER_PROFILE.partnerSince}
                </p>
                <p className="text-caption text-text-secondary">
                  {SELLER_PROFILE.partnerTenure}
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
                      <span className="text-xs font-semibold text-text-primary">
                        {review.author}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-lime">
                        <Star className="size-3 fill-rating text-rating" aria-hidden="true" />
                        {review.rating}.0
                      </span>
                    </div>
                    <p className="text-caption text-text-secondary">
                      &ldquo;{review.comment}&rdquo;
                    </p>
                  </div>
                  <p className="text-[11px] text-text-muted">
                    Verified Purchase &middot; {review.date}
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
              Direct Trading Desk
            </Badge>
            <h2
              id="quote-heading"
              className="text-h1 font-bold text-text-primary"
            >
              Get a Quote in 24 Hours
            </h2>
            <p className="text-body text-text-secondary">
              Need live pricing, product on demand sourcing, or UAE &amp; GCC delivery timelines? Share your requested models and our trading desk replies directly on WhatsApp.
            </p>
            <ul className="space-y-2.5 text-sm text-text-secondary">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="size-4 shrink-0 text-lime" aria-hidden="true" />
                <span>All cameras, lenses &amp; consoles quoted on request</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="size-4 shrink-0 text-lime" aria-hidden="true" />
                <span>{PRODUCT_ON_DEMAND_LABEL} - custom model sourcing</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="size-4 shrink-0 text-lime" aria-hidden="true" />
                <span>Serial verification &amp; inspection confirmation</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="size-4 shrink-0 text-lime" aria-hidden="true" />
                <span>UAE &amp; GCC courier delivery</span>
              </li>
            </ul>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                const res = openGeneralWhatsApp('UAE & GCC quote inquiry');
                if (res.demoMode) {
                  showToast({
                    title: 'Demo Mode Active',
                    description:
                      'WhatsApp dispatch is disabled on this public preview.',
                    variant: 'info',
                  });
                }
              }}
            >
              <MessageCircle aria-hidden="true" />
              Chat Directly on WhatsApp
            </Button>
          </div>

          <form
            onSubmit={handleQuoteSubmit}
            className="min-w-0 space-y-4 rounded-card border border-border bg-surface-raised p-4 sm:p-6 lg:col-span-7"
          >
            <div
              role="group"
              aria-label="Request type"
              className="flex flex-wrap gap-2"
            >
              {(['Quote Inquiry', 'Product on Demand'] as const).map((mode) => {
                const active = quoteForm.requestType === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() =>
                      setQuoteForm({ ...quoteForm, requestType: mode })
                    }
                    aria-pressed={active}
                    className={cn(
                      'min-h-10 rounded-pill px-4 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                      active
                        ? 'bg-lime text-on-lime'
                        : 'border border-border bg-surface text-text-secondary hover:text-text-primary',
                    )}
                  >
                    {mode}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label
                  htmlFor="rfq-name"
                  className="text-caption font-medium text-text-secondary"
                >
                  Full Name *
                </label>
                <Input
                  id="rfq-name"
                  value={quoteForm.name}
                  onChange={(e) =>
                    setQuoteForm({ ...quoteForm, name: e.target.value })
                  }
                  placeholder="Your name"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="rfq-company"
                  className="text-caption font-medium text-text-secondary"
                >
                  Company / Studio
                </label>
                <Input
                  id="rfq-company"
                  value={quoteForm.company}
                  onChange={(e) =>
                    setQuoteForm({ ...quoteForm, company: e.target.value })
                  }
                  placeholder="Company name"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="rfq-brand"
                  className="text-caption font-medium text-text-secondary"
                >
                  Brand
                </label>
                <Input
                  id="rfq-brand"
                  value={quoteForm.brand}
                  onChange={(e) =>
                    setQuoteForm({ ...quoteForm, brand: e.target.value })
                  }
                  placeholder="e.g. Sony, Canon, Fujifilm"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="rfq-model"
                  className="text-caption font-medium text-text-secondary"
                >
                  Product / Model *
                </label>
                <Input
                  id="rfq-model"
                  value={quoteForm.model}
                  onChange={(e) =>
                    setQuoteForm({ ...quoteForm, model: e.target.value })
                  }
                  placeholder="e.g. Alpha A7 IV, X-T5, PS5 Slim"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="rfq-qty"
                  className="text-caption font-medium text-text-secondary"
                >
                  Quantity
                </label>
                <Input
                  id="rfq-qty"
                  value={quoteForm.quantity}
                  onChange={(e) =>
                    setQuoteForm({ ...quoteForm, quantity: e.target.value })
                  }
                  placeholder="e.g. 5 units"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="rfq-country"
                  className="text-caption font-medium text-text-secondary"
                >
                  Location / Country
                </label>
                <Input
                  id="rfq-country"
                  value={quoteForm.country}
                  onChange={(e) =>
                    setQuoteForm({ ...quoteForm, country: e.target.value })
                  }
                  placeholder="Dubai, UAE"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="rfq-notes"
                className="text-caption font-medium text-text-secondary"
              >
                Additional Notes
              </label>
              <Input
                id="rfq-notes"
                value={quoteForm.notes}
                onChange={(e) =>
                  setQuoteForm({ ...quoteForm, notes: e.target.value })
                }
                placeholder="Preferred condition, trade-in inquiry, or delivery requirements"
              />
            </div>

            {quoteError ? (
              <p className="text-caption text-danger">{quoteError}</p>
            ) : null}

            <Button
              type="submit"
              size="lg"
              className="h-auto min-h-11 w-full whitespace-normal py-2.5 text-center sm:w-auto sm:whitespace-nowrap"
            >
              <MessageCircle aria-hidden="true" />
              Request Quote on WhatsApp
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
