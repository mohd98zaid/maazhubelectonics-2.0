import {
  ArrowUpRight,
  Building2,
  Camera,
  CheckCircle2,
  Gamepad2,
  Globe2,
  MessageCircle,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageMeta } from '@/components/common';
import { PageShell } from '@/components/layout';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { NOON_SELLER_PROFILE, NOON_SELLER_REVIEWS } from '@/data/noonSeller';
import {
  PRICE_ON_REQUEST_LABEL,
  PRODUCT_ON_DEMAND_LABEL,
  siteConfig,
} from '@/lib/site';

const PROCESS_CARDS = [
  {
    step: 'STEP 01',
    title: 'Direct Sourcing',
    detail:
      'Authorized channels and verified hardware stock across the UAE.',
  },
  {
    step: 'STEP 02',
    title: 'Inspection & Serial Verification',
    detail:
      'Optical clarity checks, shutter/sensor testing, and serial verification before any item clears dispatch.',
  },
  {
    step: 'STEP 03',
    title: 'On-Request Quoting & GCC Delivery',
    detail:
      'Every item is quoted directly on request (or sourced on demand) with UAE & GCC delivery.',
  },
] as const;

/**
 * Corporate About Us page for Maaz Hub Electronics Trading LLC (Est. 2013),
 * including verified Noon UAE seller metrics & customer reviews (p-18706).
 */
export function AboutPage() {
  return (
    <PageShell>
      <PageMeta
        title={`About Us — ${siteConfig.name}`}
        description={`Learn about ${siteConfig.name} (Est. ${siteConfig.establishedYear}) — UAE & GCC electronics trading with 4.8★ verified Noon UAE seller track record.`}
      />

      <div className="w-full space-y-10 px-4 py-8 sm:px-6 lg:px-10 xl:px-12">
        <section className="space-y-4 rounded-card-lg border border-border bg-surface p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <Badge>{siteConfig.location} &middot; Electronics Trading LLC</Badge>
            <Badge variant="outline">Est. {siteConfig.establishedYear}</Badge>
            <Badge variant="secondary">
              Noon UAE Seller: {NOON_SELLER_PROFILE.rating}★ ({NOON_SELLER_PROFILE.ratingsCount} Ratings)
            </Badge>
          </div>
          <div className="flex items-center gap-3">
            <span className="h-7 w-1 rounded-pill bg-lime" aria-hidden="true" />
            <h1 className="text-h1 font-bold text-text-primary">
              About {siteConfig.name}
            </h1>
          </div>
          <p className="text-body leading-relaxed text-text-secondary">
            Established in {siteConfig.establishedYear} in Dubai, {siteConfig.name} ({siteConfig.domain}) is a UAE-registered trading company specializing in cameras, cinema lenses, gaming hardware, and studio accessories across the UAE and GCC. For over a decade—including 7+ years as a verified Noon UAE seller ({NOON_SELLER_PROFILE.sellerId})—our team has handled quoting, verification, product-on-demand sourcing, and regional delivery directly on request.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <span className="rounded-pill border border-border bg-surface-raised px-3 py-1 text-caption font-medium text-lime">
              Est. {siteConfig.establishedYear}
            </span>
            <span className="rounded-pill border border-border bg-surface-raised px-3 py-1 text-caption font-medium text-lime">
              {PRICE_ON_REQUEST_LABEL}
            </span>
            <span className="rounded-pill border border-border bg-surface-raised px-3 py-1 text-caption font-medium text-lime">
              {PRODUCT_ON_DEMAND_LABEL}
            </span>
            <span className="rounded-pill border border-border bg-surface-raised px-3 py-1 text-caption font-medium text-text-primary">
              UAE &amp; GCC Coverage
            </span>
          </div>
        </section>

        {/* Verified Noon UAE Seller Scorecard & Reviews */}
        <section
          aria-labelledby="noon-scorecard-heading"
          className="space-y-6 rounded-card-lg border border-border bg-surface p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-caption font-semibold uppercase tracking-wider text-lime">
                Verified Marketplace Track Record &middot; Noon UAE ({NOON_SELLER_PROFILE.sellerId})
              </p>
              <h2
                id="noon-scorecard-heading"
                className="text-h2 font-bold text-text-primary"
              >
                {NOON_SELLER_PROFILE.sellerName}
              </h2>
            </div>

            <Button asChild variant="outline">
              <a
                href={NOON_SELLER_PROFILE.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open Noon Seller Profile
                <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
            <div className="rounded-card border border-border bg-surface-raised p-4">
              <p className="flex items-center gap-1.5 text-h2 font-bold text-lime">
                <Star className="size-5 fill-rating text-rating" aria-hidden="true" />
                {NOON_SELLER_PROFILE.rating}
              </p>
              <p className="mt-1 text-caption text-text-secondary">
                {NOON_SELLER_PROFILE.ratingsCount} Ratings &middot; {NOON_SELLER_PROFILE.reviewsCount} Reviews
              </p>
            </div>
            <div className="rounded-card border border-border bg-surface-raised p-4">
              <p className="text-h2 font-bold text-text-primary">
                {NOON_SELLER_PROFILE.positiveRatingPercent}
              </p>
              <p className="mt-1 text-caption text-text-secondary">
                Positive Seller Ratings
              </p>
            </div>
            <div className="rounded-card border border-border bg-surface-raised p-4">
              <p className="text-h2 font-bold text-text-primary">
                {NOON_SELLER_PROFILE.customersLast90Days}
              </p>
              <p className="mt-1 text-caption text-text-secondary">
                Customers (Last 90 Days)
              </p>
            </div>
            <div className="rounded-card border border-border bg-surface-raised p-4">
              <p className="text-h2 font-bold text-text-primary">
                {NOON_SELLER_PROFILE.productAsDescribedPercent}
              </p>
              <p className="mt-1 text-caption text-text-secondary">
                Product as Described
              </p>
            </div>
            <div className="col-span-2 rounded-card border border-border bg-surface-raised p-4 lg:col-span-1">
              <p className="text-h3 font-bold text-lime">
                {NOON_SELLER_PROFILE.partnerSince}
              </p>
              <p className="mt-1 text-caption text-text-secondary">
                {NOON_SELLER_PROFILE.activeListingsLabel}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-caption font-semibold text-text-secondary">
              Rating Breakdown:
            </span>
            {NOON_SELLER_PROFILE.starBreakdown.map((row) => (
              <span
                key={row.stars}
                className="rounded-pill border border-border bg-surface-raised px-3 py-1 text-caption font-medium text-text-primary"
              >
                {row.stars}★: {row.percent}%
              </span>
            ))}
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {NOON_SELLER_REVIEWS.slice(0, 3).map((review) => (
              <article
                key={review.id}
                className="flex flex-col justify-between gap-2 rounded-card border border-border bg-surface-raised p-4"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-text-primary">
                      {review.author}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-lime">
                      <Star className="size-3.5 fill-rating text-rating" aria-hidden="true" />
                      {review.rating}.0
                    </span>
                  </div>
                  <p className="text-caption text-text-secondary">
                    &ldquo;{review.comment}&rdquo;
                  </p>
                </div>
                <p className="text-[11px] text-text-muted">
                  Verified Noon UAE Purchase &middot; {review.date}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2 rounded-card border border-border bg-surface p-5">
            <Camera className="size-6 text-lime" aria-hidden="true" />
            <h2 className="text-h3 font-semibold text-text-primary">
              Imaging &amp; Cinema Equipment
            </h2>
            <p className="text-caption text-text-secondary">
              Full-frame mirrorless cameras, cinema bodies, prime lenses, and zoom glass checked for optical precision and reliable autofocus.
            </p>
          </div>

          <div className="space-y-2 rounded-card border border-border bg-surface p-5">
            <Gamepad2 className="size-6 text-lime" aria-hidden="true" />
            <h2 className="text-h3 font-semibold text-text-primary">
              Controllers, Displays &amp; Gaming Gear
            </h2>
            <p className="text-caption text-text-secondary">
              Xbox Elite wireless controllers, portable GAEMS / bebouze HD gaming monitors, and sealed PlayStation titles across the UAE and GCC.
            </p>
          </div>

          <div className="space-y-2 rounded-card border border-border bg-surface p-5">
            <Building2 className="size-6 text-lime" aria-hidden="true" />
            <h2 className="text-h3 font-semibold text-text-primary">
              UAE &amp; GCC Product on Demand
            </h2>
            <p className="text-caption text-text-secondary">
              Looking for a specific camera body, specialty lens, or studio accessory across the UAE or GCC? Request any unlisted hardware on demand.
            </p>
          </div>

          <div className="space-y-2 rounded-card border border-border bg-surface p-5">
            <MessageCircle className="size-6 text-lime" aria-hidden="true" />
            <h2 className="text-h3 font-semibold text-text-primary">
              Direct Quote Desk
            </h2>
            <p className="text-caption text-text-secondary">
              No rigid online checkout carts. Request a live quotation for any model and confirm inspection photos and shipping directly on WhatsApp or email.
            </p>
          </div>
        </section>

        <section id="process" className="space-y-5">
          <div className="flex items-center gap-3">
            <span className="h-6 w-1 rounded-pill bg-lime" aria-hidden="true" />
            <h2 className="text-h2 font-bold text-text-primary">
              Our Quality &amp; Trading Process
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {PROCESS_CARDS.map((card) => (
              <div
                key={card.step}
                className="space-y-2 rounded-card border border-border bg-surface p-5"
              >
                <span className="inline-block rounded-pill bg-lime px-2.5 py-0.5 text-[11px] font-bold text-on-lime">
                  {card.step}
                </span>
                <h3 className="text-base font-semibold text-text-primary">
                  {card.title}
                </h3>
                <p className="text-caption leading-relaxed text-text-secondary">
                  {card.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="flex flex-col justify-between gap-4 rounded-card-lg border border-border bg-surface p-6 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-sm font-semibold text-lime">
              <ShieldCheck className="size-4" aria-hidden="true" />
              <Globe2 className="size-4" aria-hidden="true" />
              <span>Partner With {siteConfig.name}</span>
            </div>
            <p className="text-body text-text-secondary">
              Browse available hardware or request today&apos;s UAE &amp; GCC quotation.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <Link to="/products">
                <CheckCircle2 aria-hidden="true" />
                Explore Catalog
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/contact">Contact Team</Link>
            </Button>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
