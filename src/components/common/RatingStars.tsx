import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface RatingStarsProps {
  rating: number;
  reviewCount?: number;
  className?: string;
}

function formatReviewCount(count: number): string {
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1).replace(/\.0$/, '')}K`;
  }
  return String(count);
}

/**
 * Displays a lime star icon, formatted rating, and optional verified review count.
 */
export function RatingStars({
  rating,
  reviewCount,
  className,
}: RatingStarsProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 text-caption font-semibold text-text-primary',
        className,
      )}
      aria-label={`Rated ${rating.toFixed(1)} out of 5${reviewCount ? ` from ${reviewCount} reviews` : ''}`}
    >
      <Star className="size-3.5 fill-rating text-rating" aria-hidden="true" />
      <span>{rating.toFixed(1)}</span>
      {reviewCount && reviewCount > 0 ? (
        <span className="font-normal text-text-muted">
          ({formatReviewCount(reviewCount)})
        </span>
      ) : null}
    </span>
  );
}
