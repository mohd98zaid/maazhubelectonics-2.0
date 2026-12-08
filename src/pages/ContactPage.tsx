import { Mail, MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { PageMeta } from '@/components/common';
import { PageShell } from '@/components/layout';
import { Button } from '@/components/ui/button';
import { trackSeoEvent } from '@/lib/analytics';
import { AR_STRINGS } from '@/lib/i18n/ar';
import {
  buildContactJsonLd,
  buildStaticPageMeta,
  isArabicPathname,
} from '@/lib/seo';
import { PRICE_ON_REQUEST_LABEL, siteConfig } from '@/lib/site';
import { useToast } from '@/lib/toastContext';
import { openGeneralWhatsApp } from '@/lib/whatsapp';

/**
 * Contact and trading desk page for Maaz Hub Electronics Trading LLC.
 */
export function ContactPage() {
  const [searchParams] = useSearchParams();
  const { pathname } = useLocation();
  const isArabic = isArabicPathname(pathname);
  const topic = searchParams.get('topic') ?? undefined;
  const { showToast } = useToast();
  const contactPath = isArabic ? '/ar/contact' : '/contact';
  const contactMeta = buildStaticPageMeta({
    path: contactPath,
    title: isArabic
      ? `تواصل معنا - ${AR_STRINGS.brandName}`
      : `Contact Us - ${siteConfig.name}`,
    description: isArabic
      ? `تواصل مع ${AR_STRINGS.brandName} في ديرة دبي عبر واتساب (${siteConfig.whatsappDisplay}) أو الهاتف (${siteConfig.landlineDisplay}).`
      : `Contact ${siteConfig.name} at ${siteConfig.location} on WhatsApp (${siteConfig.whatsappDisplay}), landline ${siteConfig.landlineDisplay}, or ${siteConfig.supportEmail}.`,
    isArabic,
  });

  return (
    <PageShell>
      <PageMeta
        meta={contactMeta}
        title={contactMeta.title}
        jsonLd={buildContactJsonLd(contactPath)}
      />

      <div className="w-full space-y-8 px-4 py-8 sm:px-6 lg:px-10 xl:px-12">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="h-7 w-1 rounded-pill bg-lime" aria-hidden="true" />
            <h1 className="text-h1 font-bold text-text-primary">
              Contact {siteConfig.name}
            </h1>
          </div>
          <p className="text-body text-text-secondary">
            Request pricing ({PRICE_ON_REQUEST_LABEL.toLowerCase()}), product on demand sourcing, or trade-in valuations directly from our UAE &amp; GCC trading desk.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <section className="flex flex-col justify-between gap-4 rounded-card-lg border border-border bg-surface p-6">
            <div className="space-y-2">
              <div className="inline-flex size-12 items-center justify-center rounded-pill bg-surface-raised text-lime">
                <MessageCircle className="size-6" aria-hidden="true" />
              </div>
              <h2 className="text-h3 font-semibold text-text-primary">
                WhatsApp Trading &amp; Quotes
              </h2>
              <p className="text-body text-text-secondary">
                Fastest way to check real-time pricing, inspection photos, trade-in quotes, or UAE &amp; GCC delivery timelines.
              </p>
              <p className="pt-1 text-base font-semibold text-lime">
                {siteConfig.whatsappDisplay}
              </p>
            </div>
            <Button
              type="button"
              size="lg"
              onClick={() => {
                trackSeoEvent('contact_form_submit', {
                  channel: 'whatsapp',
                  topic: topic ?? 'general',
                });
                const result = openGeneralWhatsApp(topic);
                if (result.demoMode) {
                  showToast({
                    title: 'Demo Mode Active',
                    description:
                      'WhatsApp dispatch is disabled on this preview.',
                    variant: 'info',
                  });
                }
              }}
            >
              <MessageCircle aria-hidden="true" />
              Message on WhatsApp
            </Button>
          </section>

          <section className="flex flex-col justify-between gap-4 rounded-card-lg border border-border bg-surface p-6">
            <div className="space-y-2">
              <div className="inline-flex size-12 items-center justify-center rounded-pill bg-surface-raised text-lime">
                <Phone className="size-6" aria-hidden="true" />
              </div>
              <h2 className="text-h3 font-semibold text-text-primary">
                Office Landline
              </h2>
              <p className="text-body text-text-secondary">
                Speak directly with our Dubai trading desk during business hours for stock checks and order coordination.
              </p>
              <p className="pt-1 text-base font-semibold text-lime">
                {siteConfig.landlineDisplay}
              </p>
            </div>
            <Button asChild variant="outline" size="lg">
              <a href={`tel:${siteConfig.landlineTel}`}>
                <Phone aria-hidden="true" />
                Call {siteConfig.landlineDisplay}
              </a>
            </Button>
          </section>

          <section className="flex flex-col justify-between gap-4 rounded-card-lg border border-border bg-surface p-6">
            <div className="space-y-2">
              <div className="inline-flex size-12 items-center justify-center rounded-pill bg-surface-raised text-lime">
                <Mail className="size-6" aria-hidden="true" />
              </div>
              <h2 className="text-h3 font-semibold text-text-primary">
                Email Trading Desk
              </h2>
              <p className="text-body text-text-secondary">
                For formal UAE &amp; GCC quotations, studio procurement lists, or custom sourcing inquiries, write directly to our team.
              </p>
              <p className="pt-1 break-all text-base font-semibold text-lime">
                {siteConfig.supportEmail}
              </p>
            </div>
            <Button asChild variant="outline" size="lg">
              <a href={`mailto:${siteConfig.supportEmail}`}>
                <Mail aria-hidden="true" />
                Send Email
              </a>
            </Button>
          </section>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="flex items-start gap-3 rounded-card border border-border bg-surface p-5 text-caption text-text-secondary">
            <MapPin className="mt-0.5 size-5 shrink-0 text-lime" aria-hidden="true" />
            <div className="space-y-0.5">
              <p className="font-semibold text-text-primary">Dubai Office Address</p>
              <p>{siteConfig.location}</p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-card border border-border bg-surface p-5 text-caption text-text-secondary">
            <ShieldCheck className="mt-0.5 size-5 shrink-0 text-lime" aria-hidden="true" />
            <div className="space-y-0.5">
              <p className="font-semibold text-text-primary">Trading Desk Hours</p>
              <p>
                Monday to Saturday, 10:00 AM - 8:00 PM GST. Include the model name and quantity for the fastest quote response.
              </p>
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
