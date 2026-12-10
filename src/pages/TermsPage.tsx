import { PageMeta } from '@/components/common';
import { PageShell } from '@/components/layout';
import { buildStaticPageMeta } from '@/lib/seo';
import { PRICE_ON_REQUEST_LABEL, siteConfig } from '@/lib/site';

/**
 * Terms of Service page for Maaz Hub Electronics Trading LLC.
 */
export function TermsPage() {
  const meta = buildStaticPageMeta({
    path: '/terms',
    title: `Terms of Service - ${siteConfig.name}`,
    description:
      'Review trade inquiry terms, Price on request quotations, pre-owned inspection checks, and UAE/GCC delivery policies for verified hardware orders.',
    includeArabicAlternates: false,
  });
  return (
    <PageShell>
      <PageMeta meta={meta} title={meta.title} />

      <div className="w-full space-y-6 px-4 py-8 sm:px-6 lg:px-10 xl:px-12">
        <div className="flex items-center gap-3">
          <span className="h-7 w-1 rounded-pill bg-lime" aria-hidden="true" />
          <h1 className="text-h1 font-bold text-text-primary">
            Terms of Service
          </h1>
        </div>

        <div className="space-y-5 rounded-card-lg border border-border bg-surface p-6 text-body text-text-secondary sm:p-8">
          <section className="space-y-1.5">
            <h2 className="text-h3 font-semibold text-text-primary">
              1. Quote Inquiries &amp; Confirmation
            </h2>
            <p>
              Catalog listings on {siteConfig.name} ({siteConfig.domain}) are informational and subject to live allocation. Formal orders are confirmed only after our trading desk verifies stock availability, serial details, and written quotation with you via WhatsApp or email.
            </p>
          </section>

          <section className="space-y-1.5">
            <h2 className="text-h3 font-semibold text-text-primary">
              2. Pricing &amp; Payment
            </h2>
            <p>
              All products are listed on a <strong className="text-text-primary">{PRICE_ON_REQUEST_LABEL}</strong> basis. Final commercial pricing, bulk tiers, and accepted B2B/trade settlement methods are provided directly during quotation.
            </p>
          </section>

          <section className="space-y-1.5">
            <h2 className="text-h3 font-semibold text-text-primary">
              3. Pre-Owned &amp; Trade-In Equipment
            </h2>
            <p>
              Pre-owned cameras, optics, and consoles undergo optical and functional inspection prior to dispatch. Trade-in valuations remain preliminary until physical verification is completed.
            </p>
          </section>

          <section className="space-y-1.5">
            <h2 className="text-h3 font-semibold text-text-primary">
              4. Dispatch, Inspection &amp; Regional Coverage
            </h2>
            <p>
              Orders confirmed by our trading desk at {siteConfig.location} ship via Dubai courier, UAE Emirates-wide delivery, or insured GCC transport across Saudi Arabia, Qatar, Kuwait, Oman, and Bahrain, subject to our 7-day inspection policy upon arrival.
            </p>
          </section>

          <section className="space-y-1.5">
            <h2 className="text-h3 font-semibold text-text-primary">
              5. Contact
            </h2>
            <p>
              Questions about these terms or live trade quotations may be directed to{' '}
              <a
                href={`mailto:${siteConfig.supportEmail}`}
                className="text-lime hover:underline"
              >
                {siteConfig.supportEmail}
              </a>
              , WhatsApp {siteConfig.whatsappDisplay}, or landline {siteConfig.landlineDisplay} during trading hours (Monday to Saturday, 10:00 AM - 8:00 PM UAE Time).
            </p>
          </section>
        </div>
      </div>
    </PageShell>
  );
}
