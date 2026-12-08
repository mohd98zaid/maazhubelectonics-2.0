import { useState } from 'react';
import { ExternalLink, MessageCircle } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { AR_STRINGS, getArabicProductCopy } from '@/lib/i18n/ar';
import { isArabicPathname } from '@/lib/seo/canonical';
import { getProductSlug } from '@/lib/seo/slug';
import { useToast } from '@/lib/toastContext';
import { openProductWhatsApp } from '@/lib/whatsapp';
import type { Product } from '@/types/store';
import { PriceTag } from './PriceTag';
import { ProductImageSlider } from './ProductImageSlider';
import { QuantityStepper } from './QuantityStepper';
import { RatingStars } from './RatingStars';

export interface QuickViewDialogProps {
  product: Product | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

/**
 * Modal preview featuring the multi-image slider, stock availability,
 * "Price on request", inquiry quantity selector, and direct WhatsApp quote CTA.
 */
export function QuickViewDialog({
  product,
  open,
  onOpenChange,
}: QuickViewDialogProps) {
  const [quantity, setQuantity] = useState(1);
  const { showToast } = useToast();
  const { pathname } = useLocation();

  if (!product) return null;

  const isArabic = isArabicPathname(pathname);
  const localePrefix = isArabic ? '/ar' : '';
  const productUrl = `${localePrefix}/products/${getProductSlug(product)}`;
  const isOutOfStock = product.stockStatus === 'Out of Stock';
  const localizedCopy = isArabic ? getArabicProductCopy(product) : product;

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) setQuantity(1);
        onOpenChange(nextOpen);
      }}
    >
      <DialogContent
        key={product.id}
        className="max-h-[90vh] overflow-y-auto rounded-card-lg border-border bg-surface p-6 text-text-primary sm:max-w-3xl"
      >
        <DialogHeader>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary">{product.brand}</Badge>
            <Badge
              variant={
                isOutOfStock
                  ? 'destructive'
                  : product.stockStatus === 'Pre Order'
                    ? 'outline'
                    : 'default'
              }
            >
              {isArabic
                ? AR_STRINGS.stockMap[product.stockStatus]
                : product.stockStatus}
            </Badge>
          </div>
          <DialogTitle className="pt-1 text-h2 font-bold text-text-primary">
            {product.name}
          </DialogTitle>
          <DialogDescription className="text-text-secondary">
            {localizedCopy.shortSpecs}
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-6 sm:grid-cols-2">
          <ProductImageSlider
            key={`${product.id}-${open ? 'open' : 'closed'}`}
            images={product.images}
            alt={`${product.brand} ${product.name}`}
          />

          <div className="flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <PriceTag size="lg" />
                <RatingStars
                  rating={product.rating}
                  reviewCount={product.reviewCount}
                />
              </div>
              <p className="text-body text-text-secondary">
                {localizedCopy.description}
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between gap-3">
                <span className="text-caption font-medium text-text-secondary">
                  {isArabic ? AR_STRINGS.labels.inquiryQuantity : 'Inquiry Quantity'}
                </span>
                <QuantityStepper
                  value={quantity}
                  onChange={setQuantity}
                  disabled={isOutOfStock}
                />
              </div>

              <Button
                type="button"
                className="w-full"
                onClick={() => {
                  const result = openProductWhatsApp(product, quantity);
                  if (result.demoMode) {
                    showToast({
                      title: isArabic
                        ? AR_STRINGS.labels.demoModeTitle
                        : 'Demo Mode Active',
                      description: isArabic
                        ? AR_STRINGS.labels.demoModeDesc
                        : 'WhatsApp inquiry dispatch is disabled on this public preview. Configure VITE_SELLER_WHATSAPP to enable live quotes.',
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

              <Button asChild variant="secondary" className="w-full">
                <Link
                  to={productUrl}
                  onClick={() => onOpenChange(false)}
                >
                  {isArabic
                    ? AR_STRINGS.labels.viewFullDetails
                    : 'View Full Details'}
                  <ExternalLink aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
