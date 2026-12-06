import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PRICE_ON_REQUEST_LABEL } from '@/lib/site';
import { cn } from '@/lib/utils';

export interface HeroShowcaseItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  href: string;
}

export interface HeroProductShowcaseProps {
  items: HeroShowcaseItem[];
  activeIndex: number;
  onSelectIndex: (index: number) => void;
  onPauseChange?: (paused: boolean) => void;
  className?: string;
}

/**
 * Smooth crossfade + zoom-settle product spotlight carousel for the main Hero section.
 */
export function HeroProductShowcase({
  items,
  activeIndex,
  onSelectIndex,
  onPauseChange,
  className,
}: HeroProductShowcaseProps) {
  if (items.length === 0) return null;

  const safeIndex = ((activeIndex % items.length) + items.length) % items.length;
  const currentItem = items[safeIndex];
  const hasMultiple = items.length > 1;

  const handleStep = (delta: number) => {
    onSelectIndex((safeIndex + delta + items.length) % items.length);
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
      aria-label="Featured equipment spotlight"
    >
      <div className="relative h-60 w-full sm:h-68 lg:h-72 lg:w-88">
        {items.map((item, idx) => {
          const isActive = idx === safeIndex;
          return (
            <Link
              key={item.id}
              to={item.href}
              tabIndex={isActive ? 0 : -1}
              aria-hidden={!isActive}
              className={cn(
                'absolute inset-0 block size-full transition-all duration-700 ease-out motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                isActive
                  ? 'z-10 scale-100 opacity-100'
                  : 'pointer-events-none z-0 scale-105 opacity-0',
              )}
            >
              <img
                src={item.image}
                alt={item.title}
                className="size-full object-cover"
              />
            </Link>
          );
        })}

        {/* Dark bottom gradient overlay for legible product caption */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-28 bg-gradient-to-t from-bg/95 via-bg/70 to-transparent"
        />

        {hasMultiple ? (
          <div className="absolute top-3 right-3 z-30 flex items-center gap-1.5">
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

        {/* Active Item Caption + Turn-by-Turn Indicators */}
        <div className="absolute inset-x-0 bottom-0 z-30 flex items-end justify-between gap-3 p-3.5 sm:p-4">
          <Link
            to={currentItem.href}
            className="min-w-0 space-y-0.5 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <p className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-lime">
              <span>{currentItem.subtitle}</span>
              <ArrowUpRight className="size-3" aria-hidden="true" />
            </p>
            <p className="truncate text-sm font-bold text-text-primary transition-colors hover:text-lime">
              {currentItem.title}
            </p>
            <p className="text-[11px] text-text-secondary">
              {PRICE_ON_REQUEST_LABEL}
            </p>
          </Link>

          {hasMultiple ? (
            <div
              className="flex shrink-0 items-center gap-1.5 pb-1"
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
