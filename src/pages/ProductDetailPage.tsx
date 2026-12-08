import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  Mail,
  MessageCircle,
  PackageX,
  ShieldCheck,
  Star,
  Truck,
} from 'lucide-react';
import { Link, Navigate, useLocation, useParams } from 'react-router-dom';
import {
  EmptyState,
  PageMeta,
  PriceTag,
  ProductCard,
  ProductImageSlider,
  QuantityStepper,
  QuickViewDialog,
  RatingStars,
} from '@/components/common';
import { PageShell } from '@/components/layout';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { SELLER_PROFILE, SELLER_REVIEWS } from '@/data/sellerProfile';
import { trackSeoEvent } from '@/lib/analytics';
import {
  AR_STRINGS,
  getArabicProductCopy,
  getArabicTag,
  getArabicWarranty,
} from '@/lib/i18n/ar';
import {
  buildProductJsonLd,
  buildProductMeta,
  buildStaticPageMeta,
  getBrandSlug,
  getCategorySlug,
  getProductSlug,
  isArabicPathname,
  resolveProductSlug,
} from '@/lib/seo';
import { siteConfig } from '@/lib/site';
import { useToast } from '@/lib/toastContext';
import { useCatalog } from '@/lib/useCatalog';
import { openProductWhatsApp } from '@/lib/whatsapp';
import type { Product } from '@/types/store';

/**
 * Product detail landing page supporting canonical product slugs (/products/:slug),
 * legacy product ID redirects (/products/mh-cam-sony-a7iv), and Arabic RTL (/ar/products/:slug).
 */
export function ProductDetailPage() {
  const { id = '' } = useParams<{ id: string }>();
  return <ProductDetailView key={id || 'missing'} idOrSlug={id} />;
}

function ProductDetailView({ idOrSlug }: { idOrSlug: string }) {
  const { products } = useCatalog();
  const { showToast } = useToast();
  const { pathname } = useLocation();
  const isArabic = isArabicPathname(pathname);
  const pfx = isArabic ? '/ar' : '';

  const [quantity, setQuantity] = useState(1);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const canonicalSlug = resolveProductSlug(idOrSlug, products);
  const product = canonicalSlug
    ? products.find((item) => getProductSlug(item) === canonicalSlug)
    : undefined;

  useEffect(() => {
    if (product) {
      trackSeoEvent('view_product', {
        product_slug: getProductSlug(product),
        brand: product.brand,
        category: product.category,
      });
    }
  }, [product]);

  // Legacy ID redirect to canonical lowercase hyphenated slug
  if (canonicalSlug && canonicalSlug !== idOrSlug && product) {
    return <Navigate to={`${pfx}/products/${canonicalSlug}`} replace />;
  }

  if (!product) {
    return (
      <PageShell>
        <PageMeta
          meta={buildStaticPageMeta({
            path: pathname,
            title: isArabic ? 'المنتج غير متوفر' : 'Product Not Found',
            description: 'This item may have been removed or the link may be outdated.',
            noIndex: true,
            isArabic,
          })}
          title={`Product Not Found - ${siteConfig.name}`}
        />
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
          <EmptyState
            icon={<PackageX className="size-7" aria-hidden="true" />}
            title={isArabic ? 'المنتج غير موجود' : 'Product not found'}
            description={
              isArabic
                ? 'قد يكون تم نقل هذا المنتج. يمكنك تصفح الكتالوج الكامل أدناه.'
                : 'This item may have been removed or the link may be outdated.'
            }
            action={
              <Button asChild>
                <Link to={`${pfx}/products`}>
                  <ArrowLeft className="rtl:rotate-180" aria-hidden="true" />
                  {isArabic ? AR_STRINGS.labels.exploreCatalog : 'Browse Catalog'}
                </Link>
              </Button>
            }
          />
        </div>
      </PageShell>
    );
  }

  const isOutOfStock = product.stockStatus === 'Out of Stock';
  const brandSlug = getBrandSlug(product.brand);
  const categorySlug = getCategorySlug(product.category);
  const productMeta = buildProductMeta(product, isArabic);
  const localizedCopy = isArabic ? getArabicProductCopy(product) : product;
  const localizedWarranty = isArabic
    ? getArabicWarranty(product.warranty)
    : product.warranty;

  const relatedProducts = products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 4);

  const productFaqs = [
    {
      question: isArabic
        ? `كيف أطلب سعر ${product.name} في الإمارات؟`
        : `How do I request UAE or GCC pricing for ${product.name}?`,
      answer: isArabic
        ? `اضغط على زر "اطلب السعر عبر واتساب" (+971 55 634 7555) أو اتصل بمكتبنا في ديرة (${siteConfig.landlineDisplay}) لتأكيد السعر والتوفر.`
        : `Click "Request Quote on WhatsApp" (+971 55 634 7555) or call our Deira desk on ${siteConfig.landlineDisplay} for live UAE & GCC unit pricing.`,
    },
    {
      question: isArabic
        ? 'هل يتوفر توصيل في دبي والإمارات ودول الخليج؟'
        : 'Do you ship across Dubai, UAE, and GCC?',
      answer: isArabic
        ? 'نعم، تتوفر خدمة التوصيل داخل دبي والإمارات مع شحن مؤمن لدول الخليج من مكتبنا في ديرة دبي.'
        : 'Yes. We provide Dubai courier delivery, Emirates-wide dispatch, and insured GCC delivery to Saudi Arabia, Qatar, Kuwait, Oman, and Bahrain.',
    },
    {
      question: isArabic
        ? 'ما هي سياسة الفحص والضمان؟'
        : 'What warranty and verification checks apply?',
      answer:
        localizedWarranty ??
        (isArabic
          ? 'يتم فحص حالة الجهاز والرقم التسلسلي وتأكيد تفاصيل الضمان كتابياً مع عرض السعر.'
          : 'Serial verification and functional checks are performed at our Deira desk, with warranty details confirmed on your written quote.'),
    },
  ];

  return (
    <PageShell>
      <PageMeta
        meta={productMeta}
        title={productMeta.title}
        jsonLd={buildProductJsonLd(product, pfx)}
      />

      <div className="w-full space-y-10 px-4 py-6 sm:px-6 md:py-8 lg:px-10 xl:px-12">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-caption text-text-secondary"
        >
          <Link to={pfx || '/'} className="hover:text-lime">
            {isArabic ? AR_STRINGS.nav.home : 'Home'}
          </Link>
          <ChevronRight className="size-3.5 rtl:rotate-180" aria-hidden="true" />
          <Link
            to={`${pfx}/categories/${categorySlug}`}
            className="hover:text-lime"
          >
            {isArabic
              ? (AR_STRINGS.categoryMap[product.category] ?? product.category)
              : product.category}
          </Link>
          <ChevronRight className="size-3.5 rtl:rotate-180" aria-hidden="true" />
          <Link to={`${pfx}/brands/${brandSlug}`} className="hover:text-lime">
            {product.brand}
          </Link>
          <ChevronRight className="size-3.5 rtl:rotate-180" aria-hidden="true" />
          <span className="line-clamp-1 text-text-primary">{product.name}</span>
        </nav>

        {/* Top Detail Split */}
        <section className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <ProductImageSlider
              key={product.id}
              images={product.images}
              alt={`${product.name} - ${product.brand} ${product.category} in Dubai UAE`}
            />
          </div>

          <div className="flex flex-col justify-between gap-6 rounded-card-lg border border-border bg-surface p-6 sm:p-8 lg:col-span-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <Link to={`${pfx}/brands/${brandSlug}`}>
                  <Badge variant="secondary" className="hover:border-lime">
                    {product.brand}
                  </Badge>
                </Link>
                <Link to={`${pfx}/categories/${categorySlug}`}>
                  <Badge variant="outline" className="hover:border-lime">
                    {isArabic
                      ? (AR_STRINGS.categoryMap[product.category] ?? product.category)
                      : product.category}
                  </Badge>
                </Link>
                <Badge
                  variant={
                    isOutOfStock
                      ? 'destructive'
                      : product.stockStatus === 'Pre Order'
                        ? 'secondary'
                        : 'default'
                  }
                >
                  {isArabic
                    ? AR_STRINGS.stockMap[product.stockStatus]
                    : product.stockStatus}
                </Badge>
                {product.modelNumber ? (
                  <Badge variant="outline">
                    {isArabic ? AR_STRINGS.labels.modelNumber : 'Model'}:{' '}
                    {product.modelNumber}
                  </Badge>
                ) : null}
                {localizedWarranty ? (
                  <Badge variant="outline">{localizedWarranty}</Badge>
                ) : null}
              </div>

              <div className="space-y-2">
                <h1 className="text-h1 font-bold text-text-primary">
                  {product.name}
                </h1>
                <p className="text-body text-text-secondary">
                  {localizedCopy.shortSpecs}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <PriceTag size="lg" />
                <RatingStars
                  rating={product.rating}
                  reviewCount={product.reviewCount}
                />
              </div>

              <Separator className="bg-border" />

              <p className="text-body leading-relaxed text-text-secondary">
                {localizedCopy.description}
              </p>

              {product.tags.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {product.tags.map((tag) => (
                    <Badge key={tag} variant="outline">
                      {isArabic ? getArabicTag(tag) : tag}
                    </Badge>
                  ))}
                </div>
              ) : null}
            </div>

            <div className="space-y-4 pt-2">
              {isOutOfStock ? (
                <p className="rounded-input border border-danger/40 bg-danger/10 px-4 py-3 text-sm font-medium text-danger">
                  {isArabic
                    ? 'غير متوفر حالياً. تواصل معنا لطلب التوفير وتأكيد موعد الوصول.'
                    : 'Currently out of stock. Message our trading desk for restock timelines and sourcing requests.'}
                </p>
              ) : null}

              <div className="flex items-center justify-between gap-4">
                <span className="text-sm font-medium text-text-secondary">
                  {isArabic ? 'الكمية المطلوبة' : 'Inquiry Quantity'}
                </span>
                <QuantityStepper
                  value={quantity}
                  onChange={setQuantity}
                  disabled={isOutOfStock}
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <Button
                  type="button"
                  size="lg"
                  onClick={() => {
                    const result = openProductWhatsApp(product, quantity);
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
                    : 'Request Quote on WhatsApp'}
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link
                    to={`${pfx}/contact?topic=${encodeURIComponent(product.name)}`}
                  >
                    <Mail aria-hidden="true" />
                    {isArabic ? AR_STRINGS.nav.contact : 'Contact Trading Desk'}
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Details, Logistics, FAQs & Reviews Tabs */}
        <section className="rounded-card-lg border border-border bg-surface p-6">
          <Tabs defaultValue="details" className="space-y-4">
            <TabsList className="h-auto flex-wrap gap-2 rounded-pill bg-surface-raised p-1.5">
              <TabsTrigger value="details" className="min-h-10 rounded-pill px-5">
                {isArabic ? AR_STRINGS.labels.specifications : 'Specifications & Details'}
              </TabsTrigger>
              <TabsTrigger value="shipping" className="min-h-10 rounded-pill px-5">
                {isArabic ? 'التوصيل والتسعير' : 'UAE & GCC Logistics'}
              </TabsTrigger>
              <TabsTrigger value="faqs" className="min-h-10 rounded-pill px-5">
                {isArabic ? AR_STRINGS.labels.faqs : 'Buyer FAQs'}
              </TabsTrigger>
              <TabsTrigger value="reviews" className="min-h-10 rounded-pill px-5">
                {isArabic ? 'آراء العملاء' : 'Partner Feedback'}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="details" className="space-y-4 text-body text-text-secondary">
              <h2 className="text-h3 font-semibold text-text-primary">
                {isArabic
                  ? 'المواصفات والتحقق'
                  : 'Key Specifications & Inspection'}
              </h2>
              <p>{localizedCopy.description}</p>
              <ul className="grid gap-2 pt-1 sm:grid-cols-2">
                <li className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="size-4 text-lime" aria-hidden="true" />
                  <span>
                    {isArabic ? AR_STRINGS.labels.brand : 'Brand'}:{' '}
                    <Link
                      to={`${pfx}/brands/${brandSlug}`}
                      className="font-semibold text-text-primary hover:text-lime hover:underline"
                    >
                      {product.brand}
                    </Link>
                  </span>
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="size-4 text-lime" aria-hidden="true" />
                  <span>
                    {isArabic ? AR_STRINGS.labels.category : 'Category'}:{' '}
                    <Link
                      to={`${pfx}/categories/${categorySlug}`}
                      className="font-semibold text-text-primary hover:text-lime hover:underline"
                    >
                      {isArabic
                        ? (AR_STRINGS.categoryMap[product.category] ?? product.category)
                        : product.category}
                    </Link>
                  </span>
                </li>
                {product.modelNumber ? (
                  <li className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="size-4 text-lime" aria-hidden="true" />
                    <span>
                      {isArabic ? AR_STRINGS.labels.modelNumber : 'Model Number'}:{' '}
                      {product.modelNumber}
                    </span>
                  </li>
                ) : null}
                {(product.specifications ?? []).map((spec) => (
                  <li key={spec.label} className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="size-4 text-lime" aria-hidden="true" />
                    <span>{spec.value}</span>
                  </li>
                ))}
                <li className="flex items-center gap-2 text-sm">
                  <ShieldCheck className="size-4 text-lime" aria-hidden="true" />
                  <span>
                    {localizedWarranty ??
                      (isArabic ? AR_STRINGS.brandName : `${siteConfig.name} Verified`)}
                  </span>
                </li>
              </ul>
            </TabsContent>

            <TabsContent value="shipping" className="space-y-3 text-body text-text-secondary">
              <h2 className="text-h3 font-semibold text-text-primary">
                {isArabic
                  ? 'تأكيد السعر والشحن من دبي'
                  : 'Quote Confirmation & Dispatch from Deira, Dubai'}
              </h2>
              <div className="flex items-start gap-3">
                <Truck className="mt-0.5 size-5 shrink-0 text-lime" aria-hidden="true" />
                <p>
                  {isArabic
                    ? `تواصل معنا عبر واتساب (${siteConfig.whatsappDisplay}) أو الهاتف الأرضي (${siteConfig.landlineDisplay}) لتأكيد السعر والرقم التسلسلي وتوقيت الشحن داخل الإمارات والخليج.`
                    : `Submit your model inquiry via WhatsApp (${siteConfig.whatsappDisplay}), landline (${siteConfig.landlineDisplay}), or email (${siteConfig.supportEmail}) to confirm live pricing, condition & serial verification, and Dubai/UAE courier or GCC delivery timelines.`}
                </p>
              </div>
            </TabsContent>

            <TabsContent value="faqs" className="space-y-3">
              <div className="grid gap-3 md:grid-cols-3">
                {productFaqs.map((faq) => (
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
            </TabsContent>

            <TabsContent value="reviews" className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <h2 className="text-h3 font-semibold text-text-primary">
                    {isArabic
                      ? 'تقييمات المشترين في الإمارات والخليج'
                      : 'Verified UAE & GCC Reviews & Seller Rating'}
                  </h2>
                  <p className="text-caption text-text-secondary">
                    {isArabic
                      ? `${AR_STRINGS.labels.sellerScore}: ${SELLER_PROFILE.rating}/5 (${SELLER_PROFILE.ratingsCount} ${AR_STRINGS.labels.ratingsWord}، ${SELLER_PROFILE.positiveRatingPercent} ${AR_STRINGS.labels.positiveRatings})`
                      : `Seller score: ${SELLER_PROFILE.rating}/5 (${SELLER_PROFILE.ratingsCount} ratings, ${SELLER_PROFILE.positiveRatingPercent} positive across UAE & GCC)`}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <RatingStars
                    rating={product.rating}
                    reviewCount={product.reviewCount}
                  />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {(() => {
                  const matched = SELLER_REVIEWS.filter(
                    (rev) => rev.productId === product.id,
                  );
                  const displayReviews =
                    matched.length > 0
                      ? [
                          ...matched,
                          ...SELLER_REVIEWS.filter((rev) => !rev.productId),
                        ].slice(0, 3)
                      : SELLER_REVIEWS.slice(0, 3);
                  return displayReviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="flex flex-col justify-between gap-2 rounded-card border border-border bg-surface-raised p-4"
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-sm font-semibold text-text-primary">
                            {isArabic ? rev.authorAr : rev.author}
                          </p>
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-lime">
                            <Star className="size-3 fill-rating text-rating" aria-hidden="true" />
                            {rev.rating}.0
                          </span>
                        </div>
                        <p className="text-caption text-text-secondary">
                          &ldquo;{isArabic ? rev.commentAr : rev.comment}&rdquo;
                        </p>
                      </div>
                      <p className="text-[11px] text-text-muted">
                        {(isArabic ? rev.productLabelAr : rev.productLabel) ??
                          (isArabic
                            ? AR_STRINGS.labels.verifiedPurchase
                            : 'Verified UAE & GCC Purchase')}{' '}
                        &middot; {isArabic ? rev.dateAr : rev.date}
                      </p>
                    </div>
                  ));
                })()}
              </div>
            </TabsContent>
          </Tabs>
        </section>

        {/* Related Equipment */}
        {relatedProducts.length > 0 ? (
          <section className="space-y-5" aria-labelledby="related-heading">
            <div className="flex items-center gap-3">
              <span className="h-6 w-1 rounded-pill bg-lime" aria-hidden="true" />
              <h2
                id="related-heading"
                className="text-h2 font-bold uppercase tracking-wide text-text-primary"
              >
                {isArabic
                  ? AR_STRINGS.labels.relatedProducts
                  : 'Related Equipment'}
              </h2>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
              {relatedProducts.map((related) => (
                <ProductCard
                  key={related.id}
                  product={related}
                  showQuickView
                  onQuickView={setQuickViewProduct}
                />
              ))}
            </div>
          </section>
        ) : null}
      </div>

      <QuickViewDialog
        product={quickViewProduct}
        open={Boolean(quickViewProduct)}
        onOpenChange={(open) => {
          if (!open) setQuickViewProduct(null);
        }}
      />
    </PageShell>
  );
}
