import { Link } from 'react-router-dom';
import { siteConfig } from '@/lib/site';
import { cn } from '@/lib/utils';

export interface BrandLogoProps {
  className?: string;
  to?: string;
}

/**
 * Full company wordmark rendering "Maaz Hub Electronics Trading LLC".
 */
export function BrandLogo({ className, to = '/' }: BrandLogoProps) {
  return (
    <Link
      to={to}
      aria-label={`${siteConfig.name} home`}
      className={cn(
        'inline-flex min-w-0 flex-col leading-tight rounded-pill px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:flex-row sm:items-baseline sm:gap-1.5',
        className,
      )}
    >
      <span className="whitespace-nowrap text-base font-bold tracking-tight text-text-primary sm:text-lg">
        Maaz <span className="text-lime">Hub</span>
      </span>
      <span className="truncate text-[11px] font-medium tracking-wide text-text-secondary sm:text-sm sm:font-semibold sm:text-text-primary">
        Electronics Trading LLC
      </span>
    </Link>
  );
}
