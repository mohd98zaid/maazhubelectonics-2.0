import {
  ChevronRight,
  MessageCircle,
  PackageX,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Link, useLocation, useParams } from 'react-router-dom';
import {
  BrandLogoMark,
  EmptyState,
  PageMeta,
  ProductCard,
} from '@/components/common';
import { PageShell } from '@/components/layout';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { getEligibleBrandBySlug } from '@/data/brandDetails';
import { AR_STRINGS } from '@/lib/i18n/ar';
import {
  buildBrandMeta,
  buildCollectionJsonLd,
  buildFaqSchema,
  buildStaticPageMeta,
  getBrandSlug,
  getCategorySlug,
  isArabicPathname,
} from '@/lib/seo';
import { PRICE_ON_REQUEST_LABEL, PRODUCT_ON_DEMAND_LABEL } from '@/lib/site';
import { useCatalog } from '@/lib/useCatalog';
import { openProductOnDemandWhatsApp } from '@/lib/whatsapp';

/**
 * Dedicated indexable brand landing page (/brands/:slug and /ar/brands/:slug)
 * rendered only for eligible brands backed by genuine catalog hardware.
 */
export function BrandDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const { pathname } = useLocation();
  const { products } = useCatalog();
  const isArabic = isArabicPathname(pathname);
  const pfx = isArabic ? '/ar' : '';

  const publishedProducts = products.filter((p) => p.published !== false);
  const brand = getEligibleBrandBySlug(slug, publishedProducts);

  if (!brand) {
    return (
      <PageShell>
        <PageMeta
          meta={buildStaticPageMeta({
            path: pathname,
            title: isArabic ? 'العلامة غير موجودة' : 'Brand Not Found',
            description: 'The requested brand page does not exist.',
            noIndex: true,
            isArabic,
          })}
          title="Brand Not Found"
        />
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
          <EmptyState
            icon={<PackageX className="size-7" aria-hidden="true" />}
            title={isArabic ? 'العلامة التجارية غير متوفرة' : 'Brand not found'}
            description={
              isArabic
                ? 'تصفح جميع العلامات التجارية المتوفرة في معاذ هاب.'
                : 'Explore all stocked and sourced electronics brands at Maaz Hub Electronics.'
            }
            action={
              <Button asChild>
                <Link to={`${pfx}/brands`}>
                  {isArabic ? AR_STRINGS.labels.allBrands : 'All Brands'}
                </Link>
              </Button>
            }
          />
        </div>
      </PageShell>
    );
  }

  const brandProducts = publishedProducts.filter(
    (item) => getBrandSlug(item.brand) === brand.slug,
  );
  const categories = Array.from(new Set(brandProducts.map((p) => p.category)));
  const meta = buildBrandMeta(brand, isArabic);

  return (
    <PageShell>
      <PageMeta
        meta={meta}
        title={meta.title}
        jsonLd={buildCollectionJsonLd({
          name: isArabic ? brand.titleHeadlineAr : brand.titleHeadline,
          description: meta.description,
          path: `${pfx}/brands/${brand.slug}`,
          products: brandProducts,
          localePrefix: pfx,
          breadcrumbs: [
            {
              name: isArabic ? AR_STRINGS.nav.home : 'Home',
              path: pfx || '/',
            },
            {
              name: isArabic ? AR_STRINGS.nav.brands : 'Brands',
              path: `${pfx}/brands`,
            },
            {
              name: brand.name,
              path: `${pfx}/brands/${brand.slug}`,
            },
          ],
          extraNodes: [
            {
              '@type': 'Brand',
              name: brand.name,
              url: meta.canonical,
            },
            buildFaqSchema(isArabic ? brand.faqsAr : brand.faqs),
          ],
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
          <Link to={`${pfx}/brands`} className="hover:text-lime">
            {isArabic ? AR_STRINGS.nav.brands : 'Brands'}
          </Link>
          <ChevronRight className="size-3.5 rtl:rotate-180" aria-hidden="true" />
          <span className="text-text-primary">{brand.name}</span>
        </nav>

        <section className="rounded-card-lg border border-border bg-surface p-6 sm:p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <Badge>
                  {isArabic
                    ? AR_STRINGS.labels.uaeGccCoverage
                    : 'UAE & GCC Supply'}
                </Badge>
                <Badge variant="outline">
                  {isArabic
                    ? AR_STRINGS.labels.priceOnRequest
                    : PRICE_ON_REQUEST_LABEL}
                </Badge>
              </div>
              <h1 className="text-h1 font-bold text-text-primary sm:text-display">
                {isArabic ? brand.titleHeadlineAr : brand.titleHeadline}
              </h1>
              <p className="max-w-3xl text-body leading-relaxed text-text-secondary">
                {isArabic ? brand.introAr : brand.intro}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {categories.map((cat) => (
                  <Link
                    key={cat}
                    to={`${pfx}/categories/${getCategorySlug(cat)}`}
                    className="rounded-pill border border-border bg-surface-raised px-3 py-1 text-caption font-medium text-text-primary transition-colors hover:border-lime hover:text-lime"
                  >
                    {isArabic ? (AR_STRINGS.categoryMap[cat] ?? cat) : cat}
                  </Link>
                ))}
              </div>
            </div>

            <div className="flex shrink-0 flex-col items-center gap-3 rounded-card border border-border bg-surface-raised p-5 sm:min-w-52">
              <BrandLogoMark brand={brand.name} size="lg" />
              <p className="text-caption text-text-muted">
                {brandProducts.length}{' '}
                {isArabic ? 'موديل متاح للاستفسار' : 'Listed Models'}
              </p>
              <Button
                type="button"
                className="w-full"
                onClick={() =>
                  openProductOnDemandWhatsApp(`${brand.name} equipment`)
                }
              >
                <MessageCircle aria-hidden="true" />
                {isArabic
                  ? AR_STRINGS.labels.requestQuoteWhatsapp
                  : 'Request Brand Quote'}
              </Button>
            </div>
          </div>
        </section>

        <section className="space-y-5">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="h-6 w-1 rounded-pill bg-lime" aria-hidden="true" />
              <h2 className="text-h2 font-bold text-text-primary">
                {isArabic
                  ? `منتجات ${brand.name} المتوفرة`
                  : `${brand.name} Catalog in UAE & GCC`}
              </h2>
            </div>
            <Link
              to={`${pfx}/products?brand=${encodeURIComponent(brand.name)}`}
              className="text-caption font-semibold text-lime hover:underline"
            >
              {isArabic ? 'تصفح في الكتالوج' : 'Filter in Catalog'}
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {brandProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} priority={index === 0} />
            ))}
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2 rounded-card border border-border bg-surface p-5">
            <ShieldCheck className="size-5 text-lime" aria-hidden="true" />
            <h2 className="text-h3 font-semibold text-text-primary">
              {isArabic
                ? AR_STRINGS.labels.warranty
                : 'Verification & Warranty Note'}
            </h2>
            <p className="text-caption leading-relaxed text-text-secondary">
              {isArabic ? brand.warrantyNoteAr : brand.warrantyNote}
            </p>
          </div>
          <div className="space-y-2 rounded-card border border-border bg-surface p-5">
            <Sparkles className="size-5 text-lime" aria-hidden="true" />
            <h2 className="text-h3 font-semibold text-text-primary">
              {isArabic
                ? AR_STRINGS.labels.productOnDemand
                : PRODUCT_ON_DEMAND_LABEL}
            </h2>
            <p className="text-caption leading-relaxed text-text-secondary">
              {isArabic
                ? `تبحث عن موديل غير مدرج من ${brand.name}؟ تواصل معنا عبر واتساب أو الهاتف الأرضي لتأكيد التوفر والرقم التسلسلي وتوقيت الشحن في دبي والإمارات ودول الخليج.`
                : `Looking for a specific ${brand.name} SKU or accessory bundle not shown above? Request custom UAE & GCC sourcing directly via WhatsApp (+971 55 634 7555) or landline (04) 553 8510. Our Deira, Dubai trading desk confirms availability, serial verification, and courier timelines across all seven Emirates, Saudi Arabia, Qatar, Kuwait, Oman, and Bahrain.`}
            </p>
          </div>
        </section>

        <section className="space-y-4 rounded-card-lg border border-border bg-surface p-6">
          <h2 className="text-h3 font-bold text-text-primary">
            {isArabic ? AR_STRINGS.labels.faqs : `${brand.name} UAE Sourcing FAQs`}
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {(isArabic ? brand.faqsAr : brand.faqs).map((faq) => (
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
