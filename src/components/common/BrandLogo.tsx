import { Link } from 'react-router-dom';
import { siteConfig } from '@/lib/site';
import { cn } from '@/lib/utils';

export interface BrandLogoProps {
  className?: string;
  to?: string;
}

/**
 * Stacked corporate brand lockup matching the screenshot aesthetic:
 * custom icon + "MAAZ HUB / - ELECTRONICS TRADING LLC - / Est. 2013" on mobile & desktop.
 */
export function BrandLogo({ className, to = '/' }: BrandLogoProps) {
  return (
    <Link
      to={to}
      aria-label={`${siteConfig.name} - Est. ${siteConfig.establishedYear}`}
      className={cn(
        'inline-flex min-w-0 items-center gap-2 rounded-pill px-1 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:gap-3',
        className,
      )}
    >
      <img
        src="/favicon.jpg"
        alt={`${siteConfig.shortName} logo`}
        width={40}
        height={40}
        className="h-8 w-auto shrink-0 rounded-sm object-contain sm:h-10"
      />
      <div className="flex min-w-0 flex-col items-center text-center leading-none">
        <span className="whitespace-nowrap text-sm font-extrabold uppercase tracking-[0.16em] text-text-primary sm:text-base sm:tracking-[0.2em]">
          Maaz <span className="text-lime">Hub</span>
        </span>
        <div className="mt-1 flex items-center gap-1.5 text-[8px] font-semibold uppercase tracking-[0.04em] text-text-secondary sm:text-[10px] sm:tracking-[0.14em]">
          <span className="hidden h-px w-4 shrink-0 bg-text-muted sm:block" aria-hidden="true" />
          <span className="whitespace-nowrap">Electronics Trading LLC</span>
          <span className="hidden h-px w-4 shrink-0 bg-text-muted sm:block" aria-hidden="true" />
        </div>
        <span className="mt-0.5 text-[9px] font-bold tracking-[0.16em] text-lime sm:text-[10px]">
          Est. {siteConfig.establishedYear}
        </span>
      </div>
    </Link>
  );
}
