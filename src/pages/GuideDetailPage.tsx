import { BookOpen, ChevronRight, MessageCircle, PackageX } from 'lucide-react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { EmptyState, PageMeta, ProductCard } from '@/components/common';
import { PageShell } from '@/components/layout';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { getGuideBySlug } from '@/data/guides';
import { AR_STRINGS } from '@/lib/i18n/ar';
import {
  buildArticleJsonLd,
  buildGuideMeta,
  buildStaticPageMeta,
  getProductSlug,
  isArabicPathname,
} from '@/lib/seo';
import { useCatalog } from '@/lib/useCatalog';
import { openGeneralWhatsApp } from '@/lib/whatsapp';

/**
 * Individual buying guide / comparison article (/guides/:slug and /ar/guides/:slug).
 */
export function GuideDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const { pathname } = useLocation();
  const { products } = useCatalog();
  const isArabic = isArabicPathname(pathname);
  const pfx = isArabic ? '/ar' : '';

  const guide = getGuideBySlug(slug);

  if (!guide) {
    return (
      <PageShell>
        <PageMeta
          meta={buildStaticPageMeta({
            path: pathname,
            title: isArabic ? 'الدليل غير موجود' : 'Guide Not Found',
            description: 'The requested buying guide does not exist.',
            noIndex: true,
            isArabic,
          })}
          title="Guide Not Found"
        />
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
          <EmptyState
            icon={<PackageX className="size-7" aria-hidden="true" />}
            title={isArabic ? 'الدليل غير موجود' : 'Guide not found'}
            description={
              isArabic
                ? 'تصفح جميع أدلة الشراء المتوفرة.'
                : 'Browse all available UAE camera and procurement guides.'
            }
            action={
              <Button asChild>
                <Link to={`${pfx}/guides`}>
                  {isArabic ? AR_STRINGS.nav.guides : 'All Buying Guides'}
                </Link>
              </Button>
            }
          />
        </div>
      </PageShell>
    );
  }

  const relatedProducts = products.filter((item) =>
    guide.relatedProductSlugs.includes(getProductSlug(item)),
  );
  const meta = buildGuideMeta(guide, isArabic);

  return (
    <PageShell>
      <PageMeta
        meta={meta}
        title={meta.title}
        jsonLd={buildArticleJsonLd({
          title: isArabic ? guide.titleAr : guide.title,
          description: meta.description,
          path: `${pfx}/guides/${guide.slug}`,
          datePublished: guide.datePublished,
          dateModified: guide.dateModified,
          breadcrumbs: [
            {
              name: isArabic ? AR_STRINGS.nav.home : 'Home',
              path: pfx || '/',
            },
            {
              name: isArabic ? AR_STRINGS.nav.guides : 'Buying Guides',
              path: `${pfx}/guides`,
            },
            {
              name: isArabic ? guide.titleAr : guide.title,
              path: `${pfx}/guides/${guide.slug}`,
            },
          ],
          faqs: isArabic ? guide.faqsAr : guide.faqs,
        })}
      />

      <article className="w-full space-y-10 px-4 py-6 sm:px-6 md:py-10 lg:px-10 xl:px-12">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-caption text-text-secondary"
        >
          <Link to={pfx || '/'} className="hover:text-lime">
            {isArabic ? AR_STRINGS.nav.home : 'Home'}
          </Link>
          <ChevronRight className="size-3.5 rtl:rotate-180" aria-hidden="true" />
          <Link to={`${pfx}/guides`} className="hover:text-lime">
            {isArabic ? AR_STRINGS.nav.guides : 'Buying Guides'}
          </Link>
          <ChevronRight className="size-3.5 rtl:rotate-180" aria-hidden="true" />
          <span className="line-clamp-1 text-text-primary">
            {isArabic ? guide.titleAr : guide.title}
          </span>
        </nav>

        <header className="space-y-4 rounded-card-lg border border-border bg-surface p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <Badge>
              <BookOpen aria-hidden="true" />
              {isArabic ? guide.categoryLabelAr : guide.categoryLabel}
            </Badge>
            <Badge variant="outline">
              {isArabic ? AR_STRINGS.labels.updatedPrefix : 'Updated'}{' '}
              {guide.dateModified}
            </Badge>
          </div>
          <h1 className="text-h1 font-bold text-text-primary sm:text-display">
            {isArabic ? guide.titleAr : guide.title}
          </h1>
          <p className="max-w-3xl text-body leading-relaxed text-text-secondary">
            {isArabic ? guide.excerptAr : guide.excerpt}
          </p>
        </header>

        <div className="grid gap-5 md:grid-cols-2">
          {guide.sections.map((section) => (
            <section
              key={section.heading}
              className="space-y-2 rounded-card border border-border bg-surface p-6"
            >
              <h2 className="text-h3 font-bold text-text-primary">
                {isArabic ? section.headingAr : section.heading}
              </h2>
              <p className="text-body leading-relaxed text-text-secondary">
                {isArabic ? section.bodyAr : section.body}
              </p>
            </section>
          ))}
        </div>

        {relatedProducts.length > 0 ? (
          <section className="space-y-5">
            <h2 className="text-h2 font-bold text-text-primary">
              {isArabic
                ? 'الموديلات المذكورة في هذا الدليل'
                : 'Featured Equipment Mentioned in This Guide'}
            </h2>
            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
              {relatedProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} priority={index === 0} />
              ))}
            </div>
          </section>
        ) : null}

        <section className="flex flex-col justify-between gap-4 rounded-card-lg border border-border bg-surface p-6 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <h2 className="text-h3 font-bold text-text-primary">
              {isArabic
                ? 'هل تحتاج عرض سعر مخصص؟'
                : 'Need Pricing or Availability in UAE & GCC?'}
            </h2>
            <p className="text-caption text-text-secondary">
              {isArabic
                ? 'تواصل مع فريقنا في ديرة دبي عبر واتساب للحصول على الأسعار المحدثة.'
                : 'Message our Deira, Dubai trading desk on WhatsApp for live unit quotes.'}
            </p>
          </div>
          <Button
            type="button"
            onClick={() => openGeneralWhatsApp(guide.title)}
          >
            <MessageCircle aria-hidden="true" />
            {isArabic
              ? AR_STRINGS.labels.requestQuoteWhatsapp
              : 'Request Quote on WhatsApp'}
          </Button>
        </section>
      </article>
    </PageShell>
  );
}
