import { ArrowRight, BookOpen, ChevronRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { PageMeta } from '@/components/common';
import { PageShell } from '@/components/layout';
import { Badge } from '@/components/ui/badge';
import { BUYING_GUIDES } from '@/data/guides';
import { AR_STRINGS } from '@/lib/i18n/ar';
import { buildHubListJsonLd, buildStaticPageMeta, isArabicPathname } from '@/lib/seo';

/**
 * Hub page listing all UAE & GCC camera, lens, and procurement guides (/guides and /ar/guides).
 */
export function GuidesPage() {
  const { pathname } = useLocation();
  const isArabic = isArabicPathname(pathname);
  const pfx = isArabic ? '/ar' : '';

  const meta = buildStaticPageMeta({
    path: `${pfx}/guides`,
    title: isArabic
      ? `أدلة شراء الكاميرات والعدسات في الإمارات - ${AR_STRINGS.shortBrand}`
      : 'Camera, Lens & UAE Procurement Buying Guides',
    description: isArabic
      ? 'مقارنات وأدلة شراء موثوقة لكاميرات سوني وكانون وDJI والعدسات وفحص الضمان في دبي والإمارات.'
      : 'Practical buying guides and comparisons for mirrorless cameras, Sony E-Mount lenses, DJI creator gear, and Dubai procurement.',
    isArabic,
  });

  return (
    <PageShell>
      <PageMeta
        meta={meta}
        title={meta.title}
        jsonLd={buildHubListJsonLd({
          name: isArabic ? 'أدلة شراء الكاميرات' : 'UAE & GCC Camera & Lens Buying Guides',
          description: meta.description,
          path: `${pfx}/guides`,
          breadcrumbs: [
            { name: isArabic ? AR_STRINGS.nav.home : 'Home', path: pfx || '/' },
            { name: isArabic ? AR_STRINGS.nav.guides : 'Buying Guides', path: `${pfx}/guides` },
          ],
          items: BUYING_GUIDES.map((guide) => ({
            name: isArabic ? guide.titleAr : guide.title,
            path: `${pfx}/guides/${guide.slug}`,
          })),
        })}
      />

      <div className="w-full space-y-8 px-4 py-6 sm:px-6 md:py-10 lg:px-10 xl:px-12">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-caption text-text-secondary"
        >
          <Link to={pfx || '/'} className="hover:text-lime">
            {isArabic ? AR_STRINGS.nav.home : 'Home'}
          </Link>
          <ChevronRight className="size-3.5 rtl:rotate-180" aria-hidden="true" />
          <span className="text-text-primary">
            {isArabic ? AR_STRINGS.nav.guides : 'Buying Guides'}
          </span>
        </nav>

        <section className="space-y-3 rounded-card-lg border border-border bg-surface p-6 sm:p-8">
          <Badge>
            <BookOpen aria-hidden="true" />
            {isArabic ? 'أدلة ومقارنات عملية' : 'UAE & GCC Equipment Guides'}
          </Badge>
          <h1 className="text-h1 font-bold text-text-primary sm:text-display">
            {isArabic
              ? 'أدلة شراء ومقارنة الكاميرات في الإمارات'
              : 'Camera, Lens & Trading Buying Guides'}
          </h1>
          <p className="max-w-3xl text-body text-text-secondary">
            {isArabic
              ? 'أدلة مكتوبة بناءً على المعدات المتوفرة فعلياً لدينا وإجراءات الفحص والشحن من دبي.'
              : 'Factual model comparisons, mount advice, and inspection workflows grounded in our verified UAE catalog.'}
          </p>
        </section>

        <section className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {BUYING_GUIDES.map((guide) => (
            <Link
              key={guide.slug}
              to={`${pfx}/guides/${guide.slug}`}
              className="group flex flex-col justify-between gap-4 rounded-card border border-border bg-surface p-6 transition-all hover:-translate-y-0.5 hover:border-lime"
            >
              <div className="space-y-2.5">
                <span className="inline-block rounded-pill border border-border bg-surface-raised px-2.5 py-0.5 text-[11px] font-semibold text-lime">
                  {isArabic ? guide.categoryLabelAr : guide.categoryLabel}
                </span>
                <h2 className="text-h3 font-bold text-text-primary transition-colors group-hover:text-lime">
                  {isArabic ? guide.titleAr : guide.title}
                </h2>
                <p className="text-caption leading-relaxed text-text-secondary">
                  {isArabic ? guide.excerptAr : guide.excerpt}
                </p>
              </div>
              <div className="flex items-center justify-between text-caption font-semibold text-lime">
                <span>{isArabic ? 'اقرأ الدليل' : 'Read Guide'}</span>
                <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
              </div>
            </Link>
          ))}
        </section>
      </div>
    </PageShell>
  );
}
