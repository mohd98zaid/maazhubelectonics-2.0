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
import { Link } from 'react-router-dom';
import { BrandLogoMark, PageMeta } from '@/components/common';
import { PageShell } from '@/components/layout';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  BRAND_SECTORS,
  EXPORT_MARKETS,
  PORTFOLIO_BRANDS,
  SPOTLIGHT_BRANDS,
  type BrandSector,
} from '@/data/brands';
import {
  PRICE_ON_REQUEST_LABEL,
  PRODUCT_ON_DEMAND_LABEL,
  siteConfig,
} from '@/lib/site';
import { useToast } from '@/lib/toastContext';
import { cn } from '@/lib/utils';
import { openGeneralWhatsApp } from '@/lib/whatsapp';

const HERO_STATS = [
  { value: `${PORTFOLIO_BRANDS.length}+`, label: 'Global Brands' },
  { value: '50+', label: 'Export Markets' },
  { value: 'B2B', label: 'Wholesale & Trade' },
  { value: '24h', label: 'Quote Turnaround' },
] as const;

/**
 * Modern wholesale brand portfolio page inspired by whizzfze.com/our-brands/
 * featuring spotlight brands, all 24+ carried brands, global export reach, and sourcing CTAs.
 */
export function BrandsPage() {
  const { showToast } = useToast();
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
        title: 'Demo Mode Active',
        description:
          'WhatsApp dispatch is disabled on this public preview. Configure VITE_SELLER_WHATSAPP to enable live quotes.',
        variant: 'info',
      });
    }
  };

  return (
    <PageShell>
      <PageMeta
        title={`Our Brands — ${siteConfig.name}`}
        description={`Explore ${PORTFOLIO_BRANDS.length}+ global electronics, camera, audio, and gaming brands supplied by ${siteConfig.name}. ${PRICE_ON_REQUEST_LABEL}.`}
      />

      <div className="mx-auto max-w-7xl space-y-14 px-4 py-6 sm:px-6 md:py-10">
        {/* Hero Header */}
        <section
          aria-label="Brands portfolio overview"
          className="rounded-card-lg border border-border bg-surface p-6 sm:p-8 lg:p-10"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="min-w-0 space-y-4 lg:col-span-7">
              <Badge className="h-auto min-h-6 max-w-full whitespace-normal py-1 text-left leading-snug">
                <Sparkles className="shrink-0" aria-hidden="true" />
                <span>{siteConfig.name} &middot; Wholesale Portfolio</span>
              </Badge>

              <h1 className="text-h1 font-bold tracking-tight text-text-primary sm:text-display">
                Trusted Global Brands,{' '}
                <span className="text-lime">All in One Place.</span>
              </h1>

              <p className="text-body leading-relaxed text-text-secondary">
                We supply {PORTFOLIO_BRANDS.length}+ world-class camera, audio, gaming, smart tech, and appliance brands from approved regional hubs to B2B partners across the UAE and 50+ export destinations.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <Button
                  type="button"
                  size="lg"
                  onClick={() => {
                    document
                      .getElementById('all-brands')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Browse All Brands
                  <ArrowDown aria-hidden="true" />
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  onClick={() =>
                    handleWhatsAppEnquiry('wholesale brand pricing list')
                  }
                >
                  <MessageCircle aria-hidden="true" />
                  Get Wholesale Price
                </Button>
              </div>
            </div>

            <div className="grid min-w-0 grid-cols-2 gap-3 sm:gap-4 lg:col-span-5">
              {HERO_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-card border border-border bg-surface-raised p-4 sm:p-5"
                >
                  <p className="text-h1 font-bold text-lime">{stat.value}</p>
                  <p className="mt-1 text-caption font-medium text-text-secondary">
                    {stat.label}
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
                Our Spotlight Brands
              </h2>
            </div>
            <p className="text-body text-text-secondary">
              Core brands we supply in depth — backed by serial inspection and dedicated B2B allocation.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {SPOTLIGHT_BRANDS.map((brand) => (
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
                      {brand.sectorLabel}
                    </span>
                  </div>

                  <h3 className="text-h2 font-bold text-text-primary">
                    {brand.name}
                  </h3>
                  <p className="text-body leading-relaxed text-text-secondary">
                    {brand.description}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {brand.tags.map((tag) => (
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
                    {PRICE_ON_REQUEST_LABEL}
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    {brand.catalogBrand ? (
                      <Button asChild variant="outline" size="sm">
                        <Link
                          to={`/products?brand=${encodeURIComponent(brand.catalogBrand)}`}
                        >
                          View Stock
                          <ArrowUpRight aria-hidden="true" />
                        </Link>
                      </Button>
                    ) : null}
                    <Button
                      type="button"
                      size="sm"
                      onClick={() =>
                        handleWhatsAppEnquiry(`${brand.name} wholesale pricing`)
                      }
                    >
                      <MessageCircle aria-hidden="true" />
                      Enquire on WhatsApp
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Mid-Page Wholesale Pricing Callout */}
        <section
          aria-label="Wholesale price list inquiry"
          className="flex flex-col justify-between gap-5 rounded-card-lg border border-border bg-surface p-6 sm:flex-row sm:items-center sm:p-8"
        >
          <div className="min-w-0 space-y-1.5">
            <p className="inline-flex items-center gap-2 text-caption font-semibold uppercase tracking-wide text-lime">
              <Clock className="size-4" aria-hidden="true" />
              B2B Trading Desk &middot; 24h Turnaround
            </p>
            <h2 className="text-h2 font-bold text-text-primary">
              Looking for Wholesale Pricing?
            </h2>
            <p className="text-body text-text-secondary">
              Send us your brand, model, and estimated quantity — our Dubai team replies with current trade quotes.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Button
              type="button"
              onClick={() =>
                handleWhatsAppEnquiry('wholesale brand price list')
              }
            >
              <MessageCircle aria-hidden="true" />
              WhatsApp for Price List
            </Button>
            <Button asChild variant="outline">
              <a href={`mailto:${siteConfig.supportEmail}`}>
                <Mail aria-hidden="true" />
                Email Us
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
                  All Brands We Carry ({PORTFOLIO_BRANDS.length})
                </h2>
              </div>
              <p className="text-body text-text-secondary">
                Authorized &amp; genuine wholesale lines — tap any brand to request availability or pricing.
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
                placeholder="Search brands..."
                aria-label="Search brands"
                className="pr-10 pl-10"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear brand search"
                  className="absolute top-1/2 right-2 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-pill text-text-secondary hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              ) : null}
            </div>
          </div>

          <div
            role="group"
            aria-label="Filter brands by line"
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
                  {sector}
                </button>
              );
            })}
          </div>

          {filteredBrands.length === 0 ? (
            <div className="rounded-card border border-border bg-surface p-8 text-center">
              <p className="text-body text-text-secondary">
                No brands matched &ldquo;{searchQuery}&rdquo;. Try another keyword or ask our sourcing desk directly.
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
                Reset Brand Filters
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
                      <h3 className="truncate text-base font-bold text-text-primary">
                        {brand.name}
                      </h3>
                      <p className="line-clamp-1 text-caption text-text-secondary">
                        {brand.categoryLine}
                      </p>
                      <p className="text-[11px] font-medium text-lime">
                        {PRICE_ON_REQUEST_LABEL}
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
                          `${brand.name} wholesale pricing and availability`,
                        )
                      }
                    >
                      <MessageCircle aria-hidden="true" />
                      Enquire
                    </Button>
                    {brand.catalogBrand ? (
                      <Button
                        asChild
                        variant="outline"
                        size="sm"
                        className="min-h-11 rounded-pill text-xs sm:min-h-9"
                      >
                        <Link
                          to={`/products?brand=${encodeURIComponent(brand.catalogBrand)}`}
                          aria-label={`Browse ${brand.name} products`}
                        >
                          Stock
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

        {/* Global Export Reach */}
        <section
          id="markets"
          aria-labelledby="markets-heading"
          className="space-y-5 rounded-card-lg border border-border bg-surface p-6 sm:p-8"
        >
          <div className="space-y-2">
            <Badge variant="outline">
              <Globe2 aria-hidden="true" />
              Global Reach
            </Badge>
            <h2
              id="markets-heading"
              className="text-h2 font-bold text-text-primary"
            >
              Supplying Across the UAE &amp; 50+ Countries
            </h2>
            <p className="max-w-2xl text-body text-text-secondary">
              From our Dubai trading hub, we coordinate air freight, sea cargo, and insured UAE courier dispatch for B2B buyers worldwide.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {EXPORT_MARKETS.map((market) => (
              <span
                key={market}
                className={cn(
                  'rounded-pill border px-3 py-1 text-caption font-medium',
                  market.startsWith('+')
                    ? 'border-lime/50 bg-surface-raised text-lime'
                    : 'border-border bg-surface-raised text-text-primary',
                )}
              >
                {market}
              </span>
            ))}
          </div>
        </section>

        {/* Bottom Sourcing CTA */}
        <section
          aria-label="Custom brand sourcing"
          className="flex flex-col justify-between gap-5 rounded-card-lg border border-border bg-surface p-6 sm:flex-row sm:items-center sm:p-8"
        >
          <div className="min-w-0 space-y-1.5">
            <p className="inline-flex items-center gap-2 text-caption font-semibold text-lime">
              <Building2 className="size-4" aria-hidden="true" />
              {PRODUCT_ON_DEMAND_LABEL} &amp; Custom Sourcing
            </p>
            <h2 className="text-h2 font-bold text-text-primary">
              Can&apos;t Find a Specific Brand or Model?
            </h2>
            <p className="text-body text-text-secondary">
              Our sourcing network expands weekly. Share any brand, SKU, or quantity and we source products directly on demand.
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
              Ask About a Brand
            </Button>
            <Button asChild variant="outline">
              <Link to="/contact?topic=brand-sourcing">
                Contact Us
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
