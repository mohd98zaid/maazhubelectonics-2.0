import { ArrowRight, ChevronRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { PageMeta } from '@/components/common';
import { PageShell } from '@/components/layout';
import { Badge } from '@/components/ui/badge';
import {
  CATEGORY_DEFINITIONS,
  getCategoryProducts,
} from '@/data/categories';
import { AR_STRINGS } from '@/lib/i18n/ar';
import { buildHubListJsonLd, buildStaticPageMeta, isArabicPathname } from '@/lib/seo';
import { useCatalog } from '@/lib/useCatalog';

/**
 * Indexable hub of all verified, stocked equipment categories across UAE & GCC.
 */
export function CategoriesIndexPage() {
  const { products } = useCatalog();
  const { pathname } = useLocation();
  const isArabic = isArabicPathname(pathname);
  const pfx = isArabic ? '/ar' : '';

  const populatedCategories = CATEGORY_DEFINITIONS.map((cat) => ({
    cat,
    count: getCategoryProducts(cat, products).length,
  })).filter((entry) => entry.count > 0);

  const meta = buildStaticPageMeta({
    path: `${pfx}/categories`,
    title: isArabic
      ? `${AR_STRINGS.labels.allCategories} - ${AR_STRINGS.brandName}`
      : 'Camera, Lens & Gaming Categories Dubai',
    description: isArabic
      ? 'تصفح أقسام الكاميرات والعدسات والمثبتات والميكروفونات وأجهزة الألعاب المتوفرة في دبي والإمارات.'
      : 'Browse verified mirrorless cameras, 360 action cameras, zoom lenses, wireless microphones, gimbals, and gaming gear in Dubai & UAE.',
    isArabic,
  });

  return (
    <PageShell>
      <PageMeta
        meta={meta}
        title={meta.title}
        jsonLd={buildHubListJsonLd({
          name: isArabic ? 'أقسام المعدات في معاذ هاب دبي' : 'Equipment Categories',
          description: meta.description,
          path: `${pfx}/categories`,
          breadcrumbs: [
            { name: isArabic ? AR_STRINGS.nav.home : 'Home', path: pfx || '/' },
            { name: isArabic ? AR_STRINGS.nav.categories : 'Categories', path: `${pfx}/categories` },
          ],
          items: populatedCategories.map(({ cat }) => ({
            name: isArabic ? cat.nameAr : cat.name,
            path: `${pfx}/categories/${cat.slug}`,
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
            {isArabic ? AR_STRINGS.nav.categories : 'Categories'}
          </span>
        </nav>

        <section className="space-y-3 rounded-card-lg border border-border bg-surface p-6 sm:p-8">
          <Badge>{isArabic ? AR_STRINGS.labels.uaeGccCoverage : 'UAE & GCC Equipment Categories'}</Badge>
          <h1 className="text-h1 font-bold text-text-primary sm:text-display">
            {isArabic
              ? 'أقسام المعدات في معاذ هاب دبي'
              : 'Browse Equipment by Category'}
          </h1>
          <p className="max-w-3xl text-body text-text-secondary">
            {isArabic
              ? 'اختر القسم المناسب لمشاهدة المنتجات المتوفرة وطلب السعر الفوري عبر واتساب.'
              : 'Every category below lists genuine cameras, optics, audio gear, or gaming hardware verified at our Deira, Dubai trading office.'}
          </p>
        </section>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {populatedCategories.map(({ cat, count }) => (
            <Link
              key={cat.slug}
              to={`${pfx}/categories/${cat.slug}`}
              className="group flex flex-col justify-between gap-4 rounded-card border border-border bg-surface p-5 transition-all hover:-translate-y-0.5 hover:border-lime"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-caption font-semibold text-lime">
                    {count} {isArabic ? 'منتج' : count === 1 ? 'Model' : 'Models'}
                  </span>
                  <ArrowRight
                    className="size-4 text-text-muted transition-colors group-hover:text-lime rtl:rotate-180"
                    aria-hidden="true"
                  />
                </div>
                <h2 className="text-h3 font-bold text-text-primary transition-colors group-hover:text-lime">
                  {isArabic ? cat.nameAr : cat.name}
                </h2>
                <p className="text-caption leading-relaxed text-text-secondary">
                  {isArabic ? cat.descriptionAr : cat.description}
                </p>
              </div>
            </Link>
          ))}
        </section>
      </div>
    </PageShell>
  );
}
