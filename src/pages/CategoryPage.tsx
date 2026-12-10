import { ChevronRight, MessageCircle, PackageX } from 'lucide-react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { EmptyState, PageMeta, ProductCard } from '@/components/common';
import { PageShell } from '@/components/layout';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  getCategoryBySlug,
  getCategoryProducts,
} from '@/data/categories';
import { AR_STRINGS } from '@/lib/i18n/ar';
import {
  buildCategoryMeta,
  buildCollectionJsonLd,
  buildFaqSchema,
  buildStaticPageMeta,
  getBrandSlug,
  isArabicPathname,
} from '@/lib/seo';
import { PRICE_ON_REQUEST_LABEL } from '@/lib/site';
import { useCatalog } from '@/lib/useCatalog';
import { openProductOnDemandWhatsApp } from '@/lib/whatsapp';

/**
 * Dedicated indexable category/subcategory landing page (/categories/:slug and /ar/categories/:slug).
 */
export function CategoryPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const { pathname } = useLocation();
  const { products } = useCatalog();
  const isArabic = isArabicPathname(pathname);
  const pfx = isArabic ? '/ar' : '';

  const category = getCategoryBySlug(slug);
  const categoryProducts = category
    ? getCategoryProducts(category, products)
    : [];

  if (!category || categoryProducts.length === 0) {
    return (
      <PageShell>
        <PageMeta
          meta={buildStaticPageMeta({
            path: pathname,
            title: isArabic ? 'القسم غير متوفر' : 'Category Not Found',
            description: 'The requested product category does not exist.',
            noIndex: true,
            isArabic,
          })}
          title="Category Not Found"
        />
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
          <EmptyState
            icon={<PackageX className="size-7" aria-hidden="true" />}
            title={isArabic ? 'القسم غير موجود' : 'Category not found'}
            description={
              isArabic
                ? 'استعرض جميع الأقسام المتوفرة في الكتالوج.'
                : 'Browse our stocked camera, lens, gaming, and studio categories.'
            }
            action={
              <Button asChild>
                <Link to={`${pfx}/categories`}>
                  {isArabic ? AR_STRINGS.labels.allCategories : 'All Categories'}
                </Link>
              </Button>
            }
          />
        </div>
      </PageShell>
    );
  }

  const relatedBrands = Array.from(
    new Set(categoryProducts.map((item) => item.brand)),
  );
  const meta = buildCategoryMeta(category, isArabic);

  return (
    <PageShell>
      <PageMeta
        meta={meta}
        title={meta.title}
        jsonLd={buildCollectionJsonLd({
          name: isArabic ? category.headlineAr : category.headline,
          description: meta.description,
          path: `${pfx}/categories/${category.slug}`,
          products: categoryProducts,
          localePrefix: pfx,
          breadcrumbs: [
            {
              name: isArabic ? AR_STRINGS.nav.home : 'Home',
              path: pfx || '/',
            },
            {
              name: isArabic ? AR_STRINGS.nav.categories : 'Categories',
              path: `${pfx}/categories`,
            },
            {
              name: isArabic ? category.nameAr : category.name,
              path: `${pfx}/categories/${category.slug}`,
            },
          ],
          extraNodes: [buildFaqSchema(isArabic ? category.faqsAr : category.faqs)],
        })}
      />

      <div className="w-full space-y-10 px-4 py-6 sm:px-6 md:py-10 lg:px-10 xl:px-12">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-caption text-text-secondary"
        >
          <Link to={pfx || '/'} className="hover:text-lime">
            {isArabic ? AR_STRINGS.nav.home : 'Home'}
          </Link>
          <ChevronRight className="size-3.5 rtl:rotate-180" aria-hidden="true" />
          <Link to={`${pfx}/categories`} className="hover:text-lime">
            {isArabic ? AR_STRINGS.nav.categories : 'Categories'}
          </Link>
          <ChevronRight className="size-3.5 rtl:rotate-180" aria-hidden="true" />
          <span className="text-text-primary">
            {isArabic ? category.nameAr : category.name}
          </span>
        </nav>

        <section className="space-y-4 rounded-card-lg border border-border bg-surface p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <Badge>
              {categoryProducts.length}{' '}
              {isArabic ? AR_STRINGS.labels.modelsAvailable : 'Models Available'}
            </Badge>
            <Badge variant="outline">
              {isArabic
                ? AR_STRINGS.labels.priceOnRequest
                : PRICE_ON_REQUEST_LABEL}
            </Badge>
          </div>
          <h1 className="text-h1 font-bold text-text-primary sm:text-display">
            {isArabic ? category.headlineAr : category.headline}
          </h1>
          <p className="max-w-3xl text-body leading-relaxed text-text-secondary">
            {isArabic ? category.descriptionAr : category.description}
          </p>

          <div className="flex flex-wrap gap-2 pt-1">
            {relatedBrands.map((brand) => (
              <Link
                key={brand}
                to={`${pfx}/brands/${getBrandSlug(brand)}`}
                className="rounded-pill border border-border bg-surface-raised px-3 py-1 text-caption font-medium text-text-primary transition-colors hover:border-lime hover:text-lime"
              >
                {brand}
              </Link>
            ))}
          </div>
        </section>

        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-h2 font-bold text-text-primary">
              {isArabic
                ? `${category.nameAr} المتوفرة`
                : `Available ${category.name}`}
            </h2>
            <Button
              type="button"
              variant="outline"
              onClick={() => openProductOnDemandWhatsApp(category.name)}
            >
              <MessageCircle aria-hidden="true" />
              {isArabic
                ? AR_STRINGS.labels.requestQuoteWhatsapp
                : 'Request Custom Sourcing'}
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {categoryProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} priority={index === 0} />
            ))}
          </div>
        </section>

        <section className="space-y-3 rounded-card-lg border border-border bg-surface p-6">
          <h2 className="text-h3 font-bold text-text-primary">
            {isArabic ? 'نصائح الشراء في الإمارات والخليج' : 'UAE & GCC Buying Notes'}
          </h2>
          <p className="text-body leading-relaxed text-text-secondary">
            {isArabic ? category.buyingGuideAr : category.buyingGuide}
          </p>
        </section>

        {category.faqs.length > 0 ? (
          <section className="space-y-4 rounded-card-lg border border-border bg-surface p-6">
            <h2 className="text-h3 font-bold text-text-primary">
              {isArabic ? AR_STRINGS.labels.faqs : 'Frequently Asked Questions'}
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              {(isArabic ? category.faqsAr : category.faqs).map((faq) => (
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
        ) : null}
      </div>
    </PageShell>
  );
}
