import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import type { HeroShowcaseItem } from './HeroProductShowcase';
import { PriceTag } from './PriceTag';

export interface HeroPromoSlotProps {
  currentItem: HeroShowcaseItem;
  exitingItem: HeroShowcaseItem | null;
  turnTick: number;
  stagger?: 1 | 2;
  onPauseChange?: (paused: boolean) => void;
  className?: string;
}

/**
 * Right-hand Hero promo slot that cycles products with a 3D dice-roll transition.
 */
export function HeroPromoSlot({
  currentItem,
  exitingItem,
  turnTick,
  stagger = 1,
  onPauseChange,
  className,
}: HeroPromoSlotProps) {
  const delayClass = stagger === 2 ? 'animate-dice-delay-2' : 'animate-dice-delay-1';

  return (
    <div
      className={cn(
        'relative h-full min-h-44 overflow-hidden rounded-card-lg border border-border bg-surface transition-colors hover:border-lime',
        className,
      )}
      onMouseEnter={() => onPauseChange?.(true)}
      onMouseLeave={() => onPauseChange?.(false)}
      onFocusCapture={() => onPauseChange?.(true)}
      onBlurCapture={() => onPauseChange?.(false)}
    >
      {exitingItem && exitingItem.id !== currentItem.id ? (
        <div
          key={`slot-out-${turnTick}-${exitingItem.id}`}
          aria-hidden="true"
          className={cn(
            'animate-dice-out pointer-events-none absolute inset-0 z-10 flex items-center justify-between gap-4 p-5',
            delayClass,
          )}
        >
          <SlotInner item={exitingItem} />
        </div>
      ) : null}

      <Link
        key={`slot-in-${turnTick}-${currentItem.id}`}
        to={currentItem.href}
        className={cn(
          'group absolute inset-0 z-20 flex items-center justify-between gap-4 p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
          turnTick > 0 && 'animate-dice-in',
          turnTick > 0 && delayClass,
        )}
      >
        <SlotInner item={currentItem} />
      </Link>
    </div>
  );
}

function SlotInner({ item }: { item: HeroShowcaseItem }) {
  return (
    <>
      <div className="min-w-0 space-y-2">
        <p className="line-clamp-1 text-h3 font-semibold text-text-primary transition-colors group-hover:text-lime">
          {item.title}
        </p>
        <p className="line-clamp-2 text-caption text-text-secondary">
          {item.specs}
        </p>
        <PriceTag size="sm" />
      </div>
      <div className="relative shrink-0">
        <img
          src={item.image}
          alt={item.title}
          width={96}
          height={96}
          referrerPolicy="no-referrer"
          className="size-24 rounded-input border border-border bg-text-primary object-contain p-1.5"
        />
        <span className="mt-2 flex justify-end text-text-secondary transition-colors group-hover:text-lime">
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </span>
      </div>
    </>
  );
}
