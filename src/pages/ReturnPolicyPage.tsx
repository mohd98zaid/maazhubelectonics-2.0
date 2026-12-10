import { Link } from 'react-router-dom';
import { PageMeta } from '@/components/common';
import { PageShell } from '@/components/layout';
import { Button } from '@/components/ui/button';
import { buildStaticPageMeta } from '@/lib/seo';
import { siteConfig } from '@/lib/site';

/**
 * Return and inspection policy page for Maaz Hub Electronics Trading LLC.
 */
export function ReturnPolicyPage() {
  const meta = buildStaticPageMeta({
    path: '/returns',
    title: `Return Policy - ${siteConfig.name}`,
    description:
      'Review our 7-day inspection window, matching serial verification rules, and UAE/GCC return support process through our Deira, Dubai trading desk.',
    includeArabicAlternates: false,
  });
  return (
    <PageShell>
      <PageMeta meta={meta} title={meta.title} />

      <div className="w-full space-y-6 px-4 py-8 sm:px-6 lg:px-10 xl:px-12">
        <div className="flex items-center gap-3">
          <span className="h-7 w-1 rounded-pill bg-lime" aria-hidden="true" />
          <h1 className="text-h1 font-bold text-text-primary">Return Policy</h1>
        </div>

        <div className="space-y-5 rounded-card-lg border border-border bg-surface p-6 text-body text-text-secondary sm:p-8">
          <section className="space-y-1.5">
            <h2 className="text-h3 font-semibold text-text-primary">
              7-Day Inspection &amp; Verification Window
            </h2>
            <p>
              If supplied equipment arrives damaged in transit, incomplete, or differs materially from the specification confirmed on your quotation, notify our trading desk within 7 days of delivery with unboxing photos and your invoice reference.
            </p>
          </section>

          <section className="space-y-1.5">
            <h2 className="text-h3 font-semibold text-text-primary">
              Eligibility Requirements
            </h2>
            <p>
              Returned cameras, lenses, consoles, and accessories must include all original accessories, matching serial numbers, and manufacturer packaging shipped with the consignment.
            </p>
          </section>

          <section className="space-y-1.5">
            <h2 className="text-h3 font-semibold text-text-primary">
              How to Request Inspection Support
            </h2>
            <p>
              Message our trading desk on WhatsApp ({siteConfig.whatsappDisplay}), call landline {siteConfig.landlineDisplay}, or email{' '}
              <a
                href={`mailto:${siteConfig.supportEmail}`}
                className="text-lime hover:underline"
              >
                {siteConfig.supportEmail}
              </a>{' '}
              with your company or buyer reference and serial confirmation photos so we can coordinate assessment and replacement cleanly.
            </p>
          </section>

          <section className="space-y-1.5">
            <h2 className="text-h3 font-semibold text-text-primary">
              UAE &amp; GCC Office Verification Desk
            </h2>
            <p>
              Returns and inspection verifications are processed directly through {siteConfig.name} at {siteConfig.location} during Monday to Saturday business hours (10:00 AM - 8:00 PM UAE Time) for orders dispatched across all UAE Emirates and neighboring GCC countries.
            </p>
          </section>

          <div className="pt-2">
            <Button asChild variant="outline">
              <Link to="/contact">Contact Trading Desk</Link>
            </Button>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
