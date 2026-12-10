import {
  Building2,
  CheckCircle2,
  Globe2,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { PageMeta, ProductCard } from '@/components/common';
import { PageShell } from '@/components/layout';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { REGION_PAGES } from '@/data/regions';
import { AR_STRINGS } from '@/lib/i18n/ar';
import {
  buildBreadcrumbSchema,
  buildElectronicsStoreSchema,
  buildFaqSchema,
  buildRegionMeta,
  isArabicPathname,
} from '@/lib/seo';
import { siteConfig } from '@/lib/site';
import { useCatalog } from '@/lib/useCatalog';
import { openGeneralWhatsApp } from '@/lib/whatsapp';

export interface RegionPageProps {
  regionKey: 'dubai' | 'uae-gcc';
}

/**
 * Dedicated local/regional landing page for Dubai Deira Trading Desk (/dubai)
 * and UAE & GCC Supply (/uae-gcc).
 */
export function RegionPage({ regionKey }: RegionPageProps) {
  const { pathname } = useLocation();
  const { products } = useCatalog();
  const isArabic = isArabicPathname(pathname);
  const pfx = isArabic ? '/ar' : '';

  const region = REGION_PAGES[regionKey];
  const meta = buildRegionMeta(region, isArabic);
  const featured = products.slice(0, 4);

  return (
    <PageShell>
      <PageMeta
        meta={meta}
        title={meta.title}
        jsonLd={{
          '@context': 'https://schema.org',
          '@graph': [
            buildElectronicsStoreSchema(),
            buildBreadcrumbSchema([
              {
                name: isArabic ? AR_STRINGS.nav.home : 'Home',
                path: pfx || '/',
              },
              {
                name: isArabic ? region.h1Ar : region.h1,
                path: `${pfx}${region.path}`,
              },
            ]),
            buildFaqSchema(isArabic ? region.faqsAr : region.faqs),
          ],
        }}
      />

      <div className="w-full space-y-10 px-4 py-6 sm:px-6 md:py-10 lg:px-10 xl:px-12">
        <section className="space-y-4 rounded-card-lg border border-border bg-surface p-6 sm:p-8">
          <Badge>
            <Globe2 aria-hidden="true" />
            {isArabic ? region.badgeAr : region.badge}
          </Badge>
          <h1 className="text-h1 font-bold text-text-primary sm:text-display">
            {isArabic ? region.h1Ar : region.h1}
          </h1>
          <p className="max-w-3xl text-body leading-relaxed text-text-secondary">
            {isArabic ? region.leadAr : region.lead}
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Button
              type="button"
              onClick={() => openGeneralWhatsApp(`${region.slug.toUpperCase()} supply enquiry`)}
            >
              <MessageCircle aria-hidden="true" />
              {isArabic
                ? AR_STRINGS.labels.requestQuoteWhatsapp
                : 'Message WhatsApp Desk'}
            </Button>
            <Button asChild variant="outline">
              <a href={`tel:${siteConfig.landlineTel}`}>
                <Phone aria-hidden="true" />
                {siteConfig.landlineDisplay}
              </a>
            </Button>
            <Button asChild variant="secondary">
              <Link to={`${pfx}/products`}>
                {isArabic ? AR_STRINGS.labels.exploreCatalog : 'Browse Full Catalog'}
              </Link>
            </Button>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          {region.highlights.map((item) => (
            <div
              key={item.title}
              className="space-y-2 rounded-card border border-border bg-surface p-5"
            >
              <CheckCircle2 className="size-5 text-lime" aria-hidden="true" />
              <h2 className="text-h3 font-semibold text-text-primary">
                {isArabic ? item.titleAr : item.title}
              </h2>
              <p className="text-caption leading-relaxed text-text-secondary">
                {isArabic ? item.detailAr : item.detail}
              </p>
            </div>
          ))}
        </section>

        <section className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2 rounded-card border border-border bg-surface p-5">
            <MapPin className="size-5 text-lime" aria-hidden="true" />
            <h2 className="text-h3 font-semibold text-text-primary">
              {isArabic ? 'عنوان المكتب في دبي' : 'Verified Office Address'}
            </h2>
            <p className="text-body text-text-secondary">
              {isArabic ? AR_STRINGS.labels.deiraAddress : siteConfig.location}
            </p>
            <p className="text-caption text-text-muted">
              {isArabic ? AR_STRINGS.labels.whatsappLabel : 'WhatsApp'}:{' '}
              {siteConfig.whatsappDisplay} &middot;{' '}
              {isArabic ? AR_STRINGS.labels.landlineLabel : 'Landline'}:{' '}
              {siteConfig.landlineDisplay}
            </p>
          </div>

          <div className="space-y-3 rounded-card border border-border bg-surface p-5">
            <div className="flex items-center gap-2 text-h3 font-semibold text-text-primary">
              <Building2 className="size-5 text-lime" aria-hidden="true" />
              <h2>{isArabic ? 'نطاق التغطية' : 'Coverage Areas'}</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {(isArabic ? region.regionsCoveredAr : region.regionsCovered).map((area) => (
                <span
                  key={area}
                  className="rounded-pill border border-border bg-surface-raised px-3 py-1 text-caption text-text-primary"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="space-y-5">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-h2 font-bold text-text-primary">
              {isArabic ? 'أبرز المعدات الجاهزة للاستفسار' : 'Popular Stock Ready for Quote'}
            </h2>
            <Link
              to={`${pfx}/products`}
              className="text-caption font-semibold text-lime hover:underline"
            >
              {isArabic ? 'عرض الكل' : 'View All'}
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {featured.map((item, index) => (
              <ProductCard key={item.id} product={item} priority={index === 0} />
            ))}
          </div>
        </section>

        <section className="space-y-4 rounded-card-lg border border-border bg-surface p-6">
          <h2 className="text-h3 font-bold text-text-primary">
            {isArabic ? AR_STRINGS.labels.faqs : 'Regional Delivery & Quoting FAQs'}
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {(isArabic ? region.faqsAr : region.faqs).map((faq) => (
              <div
                key={faq.question}
                className="space-y-1.5 rounded-card border border-border bg-surface-raised p-4"
              >
                <h3 className="text-sm font-semibold text-text-primary">
                  {faq.question}
                </h3>
                <p className="text-caption text-text-secondary">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </PageShell>
  );
}
