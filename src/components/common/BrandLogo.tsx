import { Link } from 'react-router-dom';
import { siteConfig } from '@/lib/site';
import { cn } from '@/lib/utils';

export interface BrandLogoProps {
  className?: string;
  to?: string;
}

/**
 * Brand emblem + full company name ("Maaz Hub Electronics Trading LLC").
 */
export function BrandLogo({ className, to = '/' }: BrandLogoProps) {
  return (
    <Link
      to={to}
      aria-label={`${siteConfig.name} home`}
      className={cn(
        'inline-flex min-w-0 items-center gap-2 rounded-pill px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:gap-2.5',
        className,
      )}
    >
      <img
        src="./favicon.jpg"
        alt=""
        className="h-7 w-auto shrink-0 rounded-sm object-contain sm:h-8"
      />
      <span className="inline-flex min-w-0 flex-col leading-tight sm:flex-row sm:items-baseline sm:gap-1.5">
        <span className="whitespace-nowrap text-base font-bold tracking-tight text-text-primary sm:text-lg">
          Maaz <span className="text-lime">Hub</span>
        </span>
        <span className="truncate text-[11px] font-medium tracking-wide text-text-secondary sm:text-sm sm:font-semibold sm:text-text-primary">
          Electronics Trading LLC
        </span>
      </span>
    </Link>
  );
}
