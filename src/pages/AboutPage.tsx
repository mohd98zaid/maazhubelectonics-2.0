import {
  Building2,
  Camera,
  CheckCircle2,
  Gamepad2,
  Globe2,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageMeta } from '@/components/common';
import { PageShell } from '@/components/layout';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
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
      'Authorized wholesale distribution channels and verified trade-in stock across the UAE.',
  },
  {
    step: 'STEP 02',
    title: 'Inspection & Serial Verification',
    detail:
      'Optical clarity checks, shutter/sensor testing, and serial verification before any item clears dispatch.',
  },
  {
    step: 'STEP 03',
    title: 'Custom B2B Quoting & Logistics',
    detail:
      'Every item is quoted directly on request for accurate daily market pricing and insured delivery.',
  },
] as const;

/**
 * Corporate About Us page for Maaz Hub Electronics Trading LLC.
 */
export function AboutPage() {
  return (
    <PageShell>
      <PageMeta
        title={`About Us — ${siteConfig.name}`}
        description={`Learn about ${siteConfig.name} — UAE electronics & camera trading LLC supplying verified gear on request.`}
      />

      <div className="mx-auto max-w-5xl space-y-10 px-4 py-8 sm:px-6">
        <section className="space-y-4 rounded-card-lg border border-border bg-surface p-6 sm:p-8">
          <Badge>{siteConfig.location} &middot; Electronics Trading LLC</Badge>
          <div className="flex items-center gap-3">
            <span className="h-7 w-1 rounded-pill bg-lime" aria-hidden="true" />
            <h1 className="text-h1 font-bold text-text-primary">
              About {siteConfig.name}
            </h1>
          </div>
          <p className="text-body leading-relaxed text-text-secondary">
            {siteConfig.name} ({siteConfig.domain}) is a UAE-registered trading company specializing in professional photography equipment, cinema lenses, gaming hardware, and studio accessories. Whether you are procuring single camera bodies or commercial stock allocations, our team handles quoting, verification, and dispatch directly on request.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <span className="rounded-pill border border-border bg-surface-raised px-3 py-1 text-caption font-medium text-lime">
              {PRICE_ON_REQUEST_LABEL}
            </span>
            <span className="rounded-pill border border-border bg-surface-raised px-3 py-1 text-caption font-medium text-lime">
              {PRODUCT_ON_DEMAND_LABEL}
            </span>
            <span className="rounded-pill border border-border bg-surface-raised px-3 py-1 text-caption font-medium text-text-primary">
              UAE &amp; Export Logistics
            </span>
            <span className="rounded-pill border border-border bg-surface-raised px-3 py-1 text-caption font-medium text-text-primary">
              B2B &amp; Studio Supply
            </span>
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
              Consoles &amp; Gaming Hardware
            </h2>
            <p className="text-caption text-text-secondary">
              PlayStation, Xbox, Nintendo hardware, controllers, headsets, and simulation accessories sourced for retail and direct buyers.
            </p>
          </div>

          <div className="space-y-2 rounded-card border border-border bg-surface p-5">
            <Building2 className="size-6 text-lime" aria-hidden="true" />
            <h2 className="text-h3 font-semibold text-text-primary">
              Wholesale &amp; Trade Partnerships
            </h2>
            <p className="text-caption text-text-secondary">
              Dedicated pricing tiers for resellers, rental houses, corporate media teams, and regional electronics distributors.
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
              Browse available hardware or request today&apos;s trade quotation.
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
