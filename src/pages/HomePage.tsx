import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Clock,
  Globe2,
  MessageCircle,
  Search,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import {
  HeroProductShowcase,
  PageMeta,
  PriceTag,
  ProductCard,
  ProductGridSkeleton,
  QuickViewDialog,
  type HeroShowcaseItem,
} from '@/components/common';
import { PageShell } from '@/components/layout';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PRICE_ON_REQUEST_LABEL, siteConfig } from '@/lib/site';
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
      'Authorized distributors and verified trade partners for cameras, optics, and gaming hardware.',
  },
  {
    step: 'STEP 02',
    title: 'Serial & Optics Verification',
    description:
      'Every camera body, lens element, and console is sensor-checked and serial-logged prior to dispatch.',
  },
  {
    step: 'STEP 03',
    title: 'Sealed B2B Logistics',
    description:
      'Carefully packed air, courier, and local UAE fulfillment with transparent quote confirmation.',
  },
] as const;

const PARTNER_GROUPS = [
  'Retailers & Resellers',
  'Production & Rental Studios',
  'Corporate Procurement',
  'Regional Distributors',
] as const;

/**
 * Simple corporate-clean B2B showcase homepage for Maaz Hub Electronics Trading LLC
 * with About Us section, Featured Catalog ("Price on request"), and Wholesale Quote Request.
 */
export function HomePage() {
  const { products, isLoading } = useCatalog();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [mobileSearch, setMobileSearch] = useState('');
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

  const heroProduct = products[0];
  const promoLens =
    products.find((item) => item.id === 'mh-lns-001') ?? products[1];
  const promoConsole =
    products.find((item) => item.id === 'mh-con-001') ?? products[2];
  const promoRetro =
    products.find((item) => item.id === 'mh-cam-004') ?? products[3];

  const heroItems: HeroShowcaseItem[] = useMemo(() => {
    const list: HeroShowcaseItem[] = [];
    if (heroProduct) {
      list.push({
        id: heroProduct.id,
        title: heroProduct.name,
        subtitle: `${heroProduct.brand} • Cameras`,
        image: './images/products/hero-gear.jpg',
        href: `/products/${heroProduct.id}`,
      });
    }
    if (promoLens) {
      list.push({
        id: promoLens.id,
        title: promoLens.name,
        subtitle: `${promoLens.brand} • Optics`,
        image: promoLens.images[0] ?? './images/products/lens-prime-black.jpg',
        href: `/products/${promoLens.id}`,
      });
    }
    if (promoConsole) {
      list.push({
        id: promoConsole.id,
        title: promoConsole.name,
        subtitle: `${promoConsole.brand} • Gaming`,
        image: promoConsole.images[0] ?? './images/products/console-ps-tower.jpg',
        href: `/products/${promoConsole.id}`,
      });
    }
    if (promoRetro) {
      list.push({
        id: promoRetro.id,
        title: promoRetro.name,
        subtitle: `${promoRetro.brand} • Mirrorless`,
        image: promoRetro.images[0] ?? './images/products/cam-retro-silver.jpg',
        href: `/products/${promoRetro.id}`,
      });
    }
    return list;
  }, [heroProduct, promoLens, promoConsole, promoRetro]);

  const [heroIndex, setHeroIndex] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);

  useEffect(() => {
    if (heroPaused || heroItems.length <= 1) return;
    const timer = window.setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroItems.length);
    }, 3500);
    return () => window.clearInterval(timer);
  }, [heroPaused, heroItems.length]);

  const activeHeroItem =
    heroItems.length > 0 ? heroItems[heroIndex % heroItems.length] : undefined;

  const featuredProducts = products.slice(0, 4);

  const handleMobileSearch = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = mobileSearch.trim();
    navigate(trimmed ? `/products?q=${encodeURIComponent(trimmed)}` : '/products');
  };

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
        title={`${siteConfig.name} — ${siteConfig.tagline}`}
        description={siteConfig.description}
      />

      <div className="mx-auto max-w-7xl space-y-14 px-4 py-6 sm:px-6 md:py-10">
        {/* Mobile Hero & Search (< md) */}
        <section className="space-y-4 md:hidden" aria-label="Featured company overview">
          <form onSubmit={handleMobileSearch} role="search" className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-text-muted"
              aria-hidden="true"
            />
            <Input
              type="search"
              value={mobileSearch}
              onChange={(e) => setMobileSearch(e.target.value)}
              placeholder="Search cameras, lenses, consoles..."
              aria-label="Search products"
              className="pl-10"
            />
          </form>

          <div className="rounded-card-lg border border-border bg-surface p-5">
            <div className="space-y-3">
              <Badge>
                <Sparkles aria-hidden="true" />
                {siteConfig.location} &middot; B2B Trading
              </Badge>
              <h1 className="text-h2 font-bold leading-tight text-text-primary">
                Wholesale Cameras, Optics &amp; Gaming Hardware.
              </h1>
              <p className="text-caption leading-relaxed text-text-secondary">
                {siteConfig.name} connects studios, retailers, and buyers with inspected imaging and gaming stock. All items are{' '}
                <strong className="text-lime">{PRICE_ON_REQUEST_LABEL}</strong>.
              </p>
              <div className="flex flex-wrap gap-2.5 pt-1">
                <Button asChild size="sm" className="min-h-11 px-5">
                  <Link to="/products">
                    Explore Catalog
                    <ArrowRight aria-hidden="true" />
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
                  activeIndex={heroIndex}
                  onSelectIndex={setHeroIndex}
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
            <div className="z-10 max-w-lg space-y-4">
              <Badge>
                <Globe2 aria-hidden="true" />
                DUBAI &middot; UAE &middot; GLOBAL B2B TRADING
              </Badge>

              <h1 className="text-display font-bold tracking-tight text-text-primary">
                Electronics &amp; Camera Trading,{' '}
                <span className="text-lime">Simplified.</span>
              </h1>

              <p className="text-body leading-relaxed text-text-secondary">
                {siteConfig.name} supplies verified mirrorless cameras, cinema rigs, lenses, consoles, and accessories for B2B partners and creators. Transparent trade quotes — {PRICE_ON_REQUEST_LABEL.toLowerCase()}.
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
                  B2B &amp; Trade-In Supply
                </span>
              </div>
            </div>

            {heroItems.length > 0 ? (
              <div className="mt-6 shrink-0 lg:mt-0">
                <HeroProductShowcase
                  items={heroItems}
                  activeIndex={heroIndex}
                  onSelectIndex={setHeroIndex}
                  onPauseChange={setHeroPaused}
                />
              </div>
            ) : null}
          </div>

          <div className="grid gap-5 md:col-span-4">
            {promoLens ? (
              <Link
                to={`/products/${promoLens.id}`}
                onMouseEnter={() => {
                  const idx = heroItems.findIndex((item) => item.id === promoLens.id);
                  if (idx >= 0) setHeroIndex(idx);
                }}
                className={cn(
                  'group flex items-center justify-between gap-4 rounded-card-lg border bg-surface p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  activeHeroItem?.id === promoLens.id
                    ? 'border-lime shadow-sm'
                    : 'border-border',
                )}
              >
                <div className="space-y-2">
                  <p className="text-h3 font-semibold text-text-primary transition-colors group-hover:text-lime">
                    {promoLens.name}
                  </p>
                  <p className="text-caption text-text-secondary">
                    {promoLens.shortSpecs}
                  </p>
                  <PriceTag size="sm" />
                </div>
                <div className="relative shrink-0">
                  <img
                    src={promoLens.images[0]}
                    alt={promoLens.name}
                    className="size-24 rounded-input border border-border object-cover"
                  />
                  <span className="mt-2 flex justify-end text-text-secondary transition-colors group-hover:text-lime">
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ) : null}

            {promoConsole ? (
              <Link
                to={`/products/${promoConsole.id}`}
                onMouseEnter={() => {
                  const idx = heroItems.findIndex((item) => item.id === promoConsole.id);
                  if (idx >= 0) setHeroIndex(idx);
                }}
                className={cn(
                  'group flex items-center justify-between gap-4 rounded-card-lg border bg-surface p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  activeHeroItem?.id === promoConsole.id
                    ? 'border-lime shadow-sm'
                    : 'border-border',
                )}
              >
                <div className="space-y-2">
                  <p className="text-h3 font-semibold text-text-primary transition-colors group-hover:text-lime">
                    Gaming &amp; Consoles
                  </p>
                  <p className="text-caption text-text-secondary">
                    {promoConsole.name}
                  </p>
                  <PriceTag size="sm" />
                </div>
                <div className="relative shrink-0">
                  <img
                    src={promoConsole.images[0]}
                    alt={promoConsole.name}
                    className="size-24 rounded-input border border-border object-cover"
                  />
                  <span className="mt-2 flex justify-end text-text-secondary transition-colors group-hover:text-lime">
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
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
                Featured Equipment
              </h2>
            </div>
            <Link
              to="/products"
              className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-text-secondary transition-colors hover:text-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:min-h-9"
            >
              View Full Catalog
              <ArrowRight className="size-4" aria-hidden="true" />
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
              <Badge variant="outline">About Us</Badge>
              <h2
                id="about-home-heading"
                className="text-h1 font-bold tracking-tight text-text-primary"
              >
                {siteConfig.name}
              </h2>
              <p className="text-body leading-relaxed text-text-secondary">
                Based in Dubai, UAE, {siteConfig.name} is an independent electronics and imaging hardware trading partner serving retail resellers, creative studios, and corporate buyers across the Gulf and international markets.
              </p>
              <p className="text-body leading-relaxed text-text-secondary">
                We focus on inspected mirrorless bodies, cinema rigs, precision lenses, and gaming consoles with straightforward B2B quoting—every SKU is quoted directly on request so partners always get current market availability and bulk tiers.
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
              <div className="pt-2">
                <Button asChild variant="outline">
                  <Link to="/about">
                    Read More About Us
                    <ArrowRight aria-hidden="true" />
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
              Need unit pricing, bulk allocation, or UAE/export dispatch timelines? Share your requested models and our trading desk replies directly on WhatsApp.
            </p>
            <ul className="space-y-2.5 text-sm text-text-secondary">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="size-4 shrink-0 text-lime" aria-hidden="true" />
                <span>All cameras, lenses &amp; consoles quoted on request</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="size-4 shrink-0 text-lime" aria-hidden="true" />
                <span>Serial verification &amp; inspection confirmation</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="size-4 shrink-0 text-lime" aria-hidden="true" />
                <span>UAE delivery &amp; international export coordination</span>
              </li>
            </ul>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                const res = openGeneralWhatsApp('wholesale price list');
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
