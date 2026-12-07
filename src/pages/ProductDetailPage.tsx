import { useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Mail,
  MessageCircle,
  PackageX,
  ShieldCheck,
  Star,
  Truck,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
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
import { NOON_SELLER_PROFILE, NOON_SELLER_REVIEWS } from '@/data/noonSeller';
import { siteConfig } from '@/lib/site';
import { useToast } from '@/lib/toastContext';
import { useCatalog } from '@/lib/useCatalog';
import { openProductWhatsApp } from '@/lib/whatsapp';
import type { Product } from '@/types/store';

/**
 * Product detail page featuring multi-image slider, "Price on request",
 * WhatsApp quote request CTA, and corporate logistics/spec tabs.
 */
export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  return <ProductDetailView key={id ?? 'missing'} id={id} />;
}

function ProductDetailView({ id }: { id?: string }) {
  const { products } = useCatalog();
  const { showToast } = useToast();

  const product = products.find((item) => item.id === id);
  const [quantity, setQuantity] = useState(1);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  if (!product) {
    return (
      <PageShell>
        <PageMeta title={`Product Not Found — ${siteConfig.name}`} />
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
          <EmptyState
            icon={<PackageX className="size-7" aria-hidden="true" />}
            title="Product not found"
            description="This item may have been removed or the link may be outdated."
            action={
              <Button asChild>
                <Link to="/products">
                  <ArrowLeft aria-hidden="true" />
                  Browse Catalog
                </Link>
              </Button>
            }
          />
        </div>
      </PageShell>
    );
  }

  const isOutOfStock = product.stockStatus === 'Out of Stock';

  const relatedProducts = products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 4);

  return (
    <PageShell>
      <PageMeta
        title={`${product.name} — ${siteConfig.name}`}
        description={`${product.name} by ${product.brand} — ${product.shortSpecs}. Available in UAE & GCC (Price on request) from ${siteConfig.name}.`}
        keywords={`${product.brand}, ${product.name}, ${product.category}, Dubai, UAE, GCC, Maaz Hub Electronics Trading LLC`}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: product.name,
          brand: { '@type': 'Brand', name: product.brand },
          category: product.category,
          description: product.description,
          image: product.images,
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: product.rating.toFixed(1),
            ratingCount: product.reviewCount ?? 1,
          },
          offers: {
            '@type': 'Offer',
            availability:
              product.stockStatus === 'Out of Stock'
                ? 'https://schema.org/OutOfStock'
                : 'https://schema.org/InStock',
            priceCurrency: 'AED',
            seller: {
              '@type': 'Organization',
              name: siteConfig.name,
            },
          },
        }}
      />

      <div className="w-full space-y-10 px-4 py-6 sm:px-6 md:py-8 lg:px-10 xl:px-12">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-caption text-text-secondary"
        >
          <Link to="/" className="hover:text-lime">
            Home
          </Link>
          <ChevronRight className="size-3.5" aria-hidden="true" />
          <Link to="/products" className="hover:text-lime">
            Products
          </Link>
          <ChevronRight className="size-3.5" aria-hidden="true" />
          <span className="line-clamp-1 text-text-primary">{product.name}</span>
        </nav>

        {/* Top Detail Split */}
        <section className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <ProductImageSlider
              key={product.id}
              images={product.images}
              alt={`${product.brand} ${product.name}`}
            />
          </div>

          <div className="flex flex-col justify-between gap-6 rounded-card-lg border border-border bg-surface p-6 sm:p-8 lg:col-span-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="secondary">{product.brand}</Badge>
                <Badge variant="outline">{product.category}</Badge>
                <Badge
                  variant={
                    isOutOfStock
                      ? 'destructive'
                      : product.stockStatus === 'Pre Order'
                        ? 'secondary'
                        : 'default'
                  }
                >
                  {product.stockStatus}
                </Badge>
                {product.warranty ? (
                  <Badge variant="outline">{product.warranty}</Badge>
                ) : null}
              </div>

              <div className="space-y-2">
                <h1 className="text-h1 font-bold text-text-primary">
                  {product.name}
                </h1>
                <p className="text-body text-text-secondary">
                  {product.shortSpecs}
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
                {product.description}
              </p>

              {product.tags.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {product.tags.map((tag) => (
                    <Badge key={tag} variant="outline">
                      {tag}
                    </Badge>
                  ))}
                </div>
              ) : null}
            </div>

            <div className="space-y-4 pt-2">
              {isOutOfStock ? (
                <p className="rounded-input border border-danger/40 bg-danger/10 px-4 py-3 text-sm font-medium text-danger">
                  Currently out of stock. Message our trading desk for restock timelines and sourcing requests.
                </p>
              ) : null}

              <div className="flex items-center justify-between gap-4">
                <span className="text-sm font-medium text-text-secondary">
                  Inquiry Quantity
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
                        title: 'Demo Mode Active',
                        description:
                          'WhatsApp dispatch is disabled on this public preview. Configure VITE_SELLER_WHATSAPP to enable live quotes.',
                        variant: 'info',
                      });
                    }
                  }}
                >
                  <MessageCircle aria-hidden="true" />
                  Request Quote on WhatsApp
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link
                    to={`/contact?topic=${encodeURIComponent(product.name)}`}
                  >
                    <Mail aria-hidden="true" />
                    Contact Trading Desk
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Details, Logistics, Reviews Tabs */}
        <section className="rounded-card-lg border border-border bg-surface p-6">
          <Tabs defaultValue="details" className="space-y-4">
            <TabsList className="h-auto flex-wrap gap-2 rounded-pill bg-surface-raised p-1.5">
              <TabsTrigger value="details" className="min-h-10 rounded-pill px-5">
                Details
              </TabsTrigger>
              <TabsTrigger value="shipping" className="min-h-10 rounded-pill px-5">
                Logistics &amp; Quoting
              </TabsTrigger>
              <TabsTrigger value="reviews" className="min-h-10 rounded-pill px-5">
                Partner Feedback
              </TabsTrigger>
            </TabsList>

            <TabsContent value="details" className="space-y-3 text-body text-text-secondary">
              <h2 className="text-h3 font-semibold text-text-primary">
                Key Specifications &amp; Inspection
              </h2>
              <p>{product.description}</p>
              <ul className="grid gap-2 pt-2 sm:grid-cols-2">
                <li className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="size-4 text-lime" aria-hidden="true" />
                  <span>Brand: {product.brand}</span>
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="size-4 text-lime" aria-hidden="true" />
                  <span>Line: {product.category}</span>
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="size-4 text-lime" aria-hidden="true" />
                  <span>Highlights: {product.shortSpecs}</span>
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <ShieldCheck className="size-4 text-lime" aria-hidden="true" />
                  <span>{siteConfig.name} Verified</span>
                </li>
              </ul>
            </TabsContent>

            <TabsContent value="shipping" className="space-y-3 text-body text-text-secondary">
              <h2 className="text-h3 font-semibold text-text-primary">
                Quote Confirmation &amp; Dispatch
              </h2>
              <div className="flex items-start gap-3">
                <Truck className="mt-0.5 size-5 shrink-0 text-lime" aria-hidden="true" />
                <p>
                  Submit your model inquiry via WhatsApp or email to receive live unit pricing, condition &amp; serial confirmation, and UAE courier or GCC delivery timelines.
                </p>
              </div>
            </TabsContent>

            <TabsContent value="reviews" className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <h2 className="text-h3 font-semibold text-text-primary">
                    Verified Noon UAE Reviews &amp; Seller Rating
                  </h2>
                  <p className="text-caption text-text-secondary">
                    Seller score: {NOON_SELLER_PROFILE.rating}/5 ({NOON_SELLER_PROFILE.ratingsCount} ratings, {NOON_SELLER_PROFILE.positiveRatingPercent} positive on Noon UAE)
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <RatingStars
                    rating={product.rating}
                    reviewCount={product.reviewCount}
                  />
                  <a
                    href={NOON_SELLER_PROFILE.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-lime hover:underline"
                  >
                    Noon Profile
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {(() => {
                  const matched = NOON_SELLER_REVIEWS.filter(
                    (rev) => rev.productId === product.id,
                  );
                  const displayReviews =
                    matched.length > 0
                      ? [
                          ...matched,
                          ...NOON_SELLER_REVIEWS.filter(
                            (rev) => !rev.productId,
                          ),
                        ].slice(0, 3)
                      : NOON_SELLER_REVIEWS.slice(0, 3);
                  return displayReviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="flex flex-col justify-between gap-2 rounded-card border border-border bg-surface-raised p-4"
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-sm font-semibold text-text-primary">
                            {rev.author}
                          </p>
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-lime">
                            <Star className="size-3 fill-rating text-rating" aria-hidden="true" />
                            {rev.rating}.0
                          </span>
                        </div>
                        <p className="text-caption text-text-secondary">
                          &ldquo;{rev.comment}&rdquo;
                        </p>
                      </div>
                      <p className="text-[11px] text-text-muted">
                        {rev.productLabel ?? 'Verified Noon UAE Purchase'} &middot; {rev.date}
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
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="h-6 w-1 rounded-pill bg-lime" aria-hidden="true" />
              <h2 className="text-h2 font-bold text-text-primary">
                More Verified Hardware
              </h2>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {relatedProducts.map((item) => (
                <ProductCard
                  key={item.id}
                  product={item}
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
