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
      : 'Contact Deira Dubai Desk (+971 55 634 7555) | Maaz Hub',
    description: isArabic
      ? `تواصل مع ${AR_STRINGS.brandName} في ديرة دبي عبر واتساب (${siteConfig.whatsappDisplay}) أو الهاتف (${siteConfig.landlineDisplay}).`
      : `Message Maaz Hub Deira, Dubai on WhatsApp (${siteConfig.whatsappDisplay}), call ${siteConfig.landlineDisplay}, or email ${siteConfig.supportEmail} for quotes.`,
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
            <h1 className="text-h1 font-bold text-text-primary sm:text-display">
              {isArabic
                ? `تواصل مع ${AR_STRINGS.brandName}`
                : `Contact ${siteConfig.name}`}
            </h1>
          </div>
          <p className="text-body text-text-secondary">
            {isArabic
              ? `اطلب الأسعار (${AR_STRINGS.labels.priceOnRequest}) أو توفير الموديلات غير المدرجة (${AR_STRINGS.labels.productOnDemand}) أو عروض الكميات مباشرة من مكتبنا في دبي.`
              : `Request pricing (${PRICE_ON_REQUEST_LABEL.toLowerCase()}), product on demand sourcing, or trade-in valuations directly from our UAE & GCC trading desk.`}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <section className="flex flex-col justify-between gap-4 rounded-card-lg border border-border bg-surface p-6">
            <div className="space-y-2">
              <div className="inline-flex size-12 items-center justify-center rounded-pill bg-surface-raised text-lime">
                <MessageCircle className="size-6" aria-hidden="true" />
              </div>
              <h2 className="text-h3 font-semibold text-text-primary">
                {isArabic
                  ? AR_STRINGS.labels.whatsappDesk
                  : 'WhatsApp Trading & Quotes'}
              </h2>
              <p className="text-body text-text-secondary">
                {isArabic
                  ? 'أسرع طريقة للتحقق من الأسعار الفورية وصور الفحص وتوقيت التوصيل داخل الإمارات ودول الخليج.'
                  : 'Fastest way to check real-time pricing, inspection photos, trade-in quotes, or UAE & GCC delivery timelines.'}
              </p>
              <p className="pt-1 text-base font-semibold text-lime" dir="ltr">
                {siteConfig.whatsappDisplay}
              </p>
            </div>
            <Button
              type="button"
              onClick={() => {
                trackSeoEvent('contact_form_submit', {
                  channel: 'whatsapp',
                  topic: topic ?? 'general',
                });
                const result = openGeneralWhatsApp(topic);
                if (result.demoMode) {
                  showToast({
                    title: isArabic
                      ? AR_STRINGS.labels.demoModeTitle
                      : 'Demo Mode Active',
                    description: isArabic
                      ? AR_STRINGS.labels.demoModeDesc
                      : 'WhatsApp dispatch is disabled on this preview.',
                    variant: 'info',
                  });
                }
              }}
            >
              <MessageCircle aria-hidden="true" />
              {isArabic
                ? AR_STRINGS.labels.requestQuoteWhatsapp
                : 'Message on WhatsApp'}
            </Button>
          </section>

          <section className="flex flex-col justify-between gap-4 rounded-card-lg border border-border bg-surface p-6">
            <div className="space-y-2">
              <div className="inline-flex size-12 items-center justify-center rounded-pill bg-surface-raised text-lime">
                <Phone className="size-6" aria-hidden="true" />
              </div>
              <h2 className="text-h3 font-semibold text-text-primary">
                {isArabic ? AR_STRINGS.labels.landlineDesk : 'Office Landline'}
              </h2>
              <p className="text-body text-text-secondary">
                {isArabic
                  ? 'تحدث مباشرة مع مكتب المبيعات في دبي خلال ساعات العمل للتحقق من المخزون وتنسيق الطلبات.'
                  : 'Speak directly with our Dubai trading desk during business hours for stock checks and order coordination.'}
              </p>
              <p className="pt-1 text-base font-semibold text-lime" dir="ltr">
                {siteConfig.landlineDisplay}
              </p>
            </div>
            <Button asChild variant="outline">
              <a href={`tel:${siteConfig.landlineTel}`}>
                <Phone aria-hidden="true" />
                {isArabic
                  ? `اتصل على ${siteConfig.landlineDisplay}`
                  : `Call ${siteConfig.landlineDisplay}`}
              </a>
            </Button>
          </section>

          <section className="flex flex-col justify-between gap-4 rounded-card-lg border border-border bg-surface p-6">
            <div className="space-y-2">
              <div className="inline-flex size-12 items-center justify-center rounded-pill bg-surface-raised text-lime">
                <Mail className="size-6" aria-hidden="true" />
              </div>
              <h2 className="text-h3 font-semibold text-text-primary">
                {isArabic
                  ? AR_STRINGS.labels.emailDesk
                  : 'Email Trading Desk'}
              </h2>
              <p className="text-body text-text-secondary">
                {isArabic
                  ? 'لعروض الأسعار الرسمية وطلبات الاستوديوهات والشركات أو استفسارات التوريد المخصصة.'
                  : 'For formal UAE & GCC quotations, studio procurement lists, or custom sourcing inquiries, write directly to our team.'}
              </p>
              <p className="pt-1 break-all text-base font-semibold text-lime" dir="ltr">
                {siteConfig.supportEmail}
              </p>
            </div>
            <Button asChild variant="outline">
              <a href={`mailto:${siteConfig.supportEmail}`}>
                <Mail aria-hidden="true" />
                {isArabic ? 'إرسال بريد إلكتروني' : 'Send Email'}
              </a>
            </Button>
          </section>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="flex items-start gap-3 rounded-card border border-border bg-surface p-5 text-caption text-text-secondary">
            <MapPin className="mt-0.5 size-5 shrink-0 text-lime" aria-hidden="true" />
            <div className="space-y-0.5">
              <p className="font-semibold text-text-primary">
                {isArabic ? 'عنوان المكتب في دبي' : 'Dubai Office Address'}
              </p>
              <p>{isArabic ? AR_STRINGS.labels.deiraAddress : siteConfig.location}</p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-card border border-border bg-surface p-5 text-caption text-text-secondary">
            <ShieldCheck className="mt-0.5 size-5 shrink-0 text-lime" aria-hidden="true" />
            <div className="space-y-0.5">
              <p className="font-semibold text-text-primary">
                {isArabic ? 'ساعات عمل مكتب المبيعات' : 'Trading Desk Hours'}
              </p>
              <p>
                {isArabic
                  ? 'من الاثنين إلى السبت، 10:00 صباحاً حتى 8:00 مساءً بتوقيت الإمارات. أرسل اسم الموديل والكمية لأسرع استجابة.'
                  : 'Monday to Saturday, 10:00 AM - 8:00 PM UAE Time. Include the model name and quantity for the fastest quote response.'}
              </p>
            </div>
          </div>
        </div>
        <section className="rounded-card-lg border border-border bg-surface p-6 text-caption leading-relaxed text-text-secondary">
          <h2 className="mb-2 text-h3 font-semibold text-text-primary">
            {isArabic
              ? 'نطاق التوصيل وإرشادات طلب السعر السريع'
              : 'UAE & GCC Coverage & Fast Quotation Checklist'}
          </h2>
          <p>
            {isArabic
              ? 'نخدم جميع إمارات الدولة السبع بما في ذلك دبي وأبوظبي والشارقة والعين، بالإضافة إلى التوريد والشحن لدول الخليج: السعودية وقطر والكويت وعُمان والبحرين. لسرعة الرد، اذكر اسم الموديل والكمية ومدينة الاستلام.'
              : `From our Deira, Dubai trading office, ${siteConfig.name} supports direct local courier handoffs across Dubai, Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Fujairah, and Al Ain, alongside insured commercial and creator dispatches to Saudi Arabia, Qatar, Kuwait, Oman, and Bahrain. Share the exact camera model, lens mount, accessory bundle, quantity, and delivery city for a fast live quotation or Product on demand availability check.`}
          </p>
        </section>
      </div>
    </PageShell>
  );
}
