import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { AR_STRINGS } from '@/lib/i18n/ar';
import { isArabicPathname } from '@/lib/seo/canonical';
import { PRICE_ON_REQUEST_LABEL } from '@/lib/site';
import { cn } from '@/lib/utils';

export interface HeroShowcaseItem {
  id: string;
  title: string;
  subtitle: string;
  specs: string;
  image: string;
  href: string;
}

export interface HeroProductShowcaseProps {
  items: HeroShowcaseItem[];
  activeIndex: number;
  prevIndex: number | null;
  turnTick: number;
  onSelectIndex: (index: number) => void;
  onPauseChange?: (paused: boolean) => void;
  className?: string;
}

/**
 * 3D dice-roll product spotlight carousel for the main Hero slot.
 */
export function HeroProductShowcase({
  items,
  activeIndex,
  prevIndex,
  turnTick,
  onSelectIndex,
  onPauseChange,
  className,
}: HeroProductShowcaseProps) {
  const { pathname } = useLocation();
  const isArabic = isArabicPathname(pathname);

  if (items.length === 0) return null;

  const total = items.length;
  const safeIndex = ((activeIndex % total) + total) % total;
  const currentItem = items[safeIndex];
  const exitingItem =
    turnTick > 0 && prevIndex !== null
      ? items[((prevIndex % total) + total) % total]
      : null;
  const hasMultiple = total > 1;

  const handleStep = (delta: number) => {
    onSelectIndex((safeIndex + delta + total) % total);
  };

  return (
    <div
      className={cn(
        'group relative overflow-hidden rounded-card border border-border bg-bg',
        className,
      )}
      onMouseEnter={() => onPauseChange?.(true)}
      onMouseLeave={() => onPauseChange?.(false)}
      onFocusCapture={() => onPauseChange?.(true)}
      onBlurCapture={() => onPauseChange?.(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label={isArabic ? 'عرض أبرز المعدات' : 'Featured equipment spotlight'}
    >
      <div className="relative h-60 w-full overflow-hidden bg-text-primary sm:h-68 lg:h-72 lg:w-96 xl:w-[440px]">
        {exitingItem && exitingItem.id !== currentItem.id ? (
          <div
            key={`hero-out-${turnTick}-${exitingItem.id}`}
            aria-hidden="true"
            className="animate-dice-out pointer-events-none absolute inset-0 z-10 size-full"
          >
            <img
              src={exitingItem.image}
              alt=""
              referrerPolicy="no-referrer"
              className="size-full object-contain p-4 pb-16"
            />
          </div>
        ) : null}

        <Link
          key={`hero-in-${turnTick}-${currentItem.id}`}
          to={currentItem.href}
          className={cn(
            'absolute inset-0 z-20 block size-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
            turnTick > 0 && 'animate-dice-in',
          )}
        >
          <img
            src={currentItem.image}
            alt={currentItem.title}
            width={587}
            height={800}
            loading="eager"
            fetchPriority="high"
            decoding="sync"
            className="size-full object-contain p-4 pb-16"
          />
        </Link>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-28 bg-gradient-to-t from-bg/95 via-bg/70 to-transparent"
        />

        {hasMultiple ? (
          <div className="absolute top-3 right-3 z-40 flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => handleStep(-1)}
              aria-label="Previous spotlight item"
              className="inline-flex size-10 items-center justify-center rounded-pill border border-border bg-bg/80 text-text-primary backdrop-blur-xs transition-colors hover:border-lime hover:text-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:size-8"
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => handleStep(1)}
              aria-label="Next spotlight item"
              className="inline-flex size-10 items-center justify-center rounded-pill border border-border bg-bg/80 text-text-primary backdrop-blur-xs transition-colors hover:border-lime hover:text-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:size-8"
            >
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        ) : null}

        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-40 flex items-end justify-between gap-3 p-3.5 sm:p-4">
          <Link
            to={currentItem.href}
            className="pointer-events-auto min-w-0 space-y-0.5 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <p className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-lime">
              <span>{currentItem.subtitle}</span>
              <ArrowUpRight className="size-3" aria-hidden="true" />
            </p>
            <p className="truncate text-sm font-bold text-text-primary transition-colors hover:text-lime">
              {currentItem.title}
            </p>
            <p className="text-[11px] text-text-secondary">
              {isArabic
                ? AR_STRINGS.labels.priceOnRequest
                : PRICE_ON_REQUEST_LABEL}
            </p>
          </Link>

          {hasMultiple ? (
            <div
              className="pointer-events-auto flex shrink-0 items-center gap-1.5 pb-1"
              role="group"
              aria-label="Select spotlight product"
            >
              {items.map((item, idx) => {
                const isActive = idx === safeIndex;
                return (
                  <button
                    key={`dot-${item.id}`}
                    type="button"
                    onClick={() => onSelectIndex(idx)}
                    aria-label={`Show ${item.title}`}
                    aria-pressed={isActive}
                    className={cn(
                      'h-2 rounded-pill transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                      isActive
                        ? 'w-5 bg-lime'
                        : 'w-2 bg-text-muted hover:bg-text-secondary',
                    )}
                  />
                );
              })}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
