import { Link } from 'react-router-dom';
import { siteConfig } from '@/lib/site';
import { cn } from '@/lib/utils';

export interface BrandLogoProps {
  className?: string;
  to?: string;
  showImage?: boolean;
  showText?: boolean;
  compact?: boolean;
}

/**
 * Stacked corporate brand lockup:
 * custom icon + "MAAZ HUB / - ELECTRONICS TRADING LLC -" on mobile & desktop.
 */
export function BrandLogo({
  className,
  to = '/',
  showImage = true,
  showText = true,
  compact = false,
}: BrandLogoProps) {
  return (
    <Link
      to={to}
      aria-label={siteConfig.name}
      className={cn(
        'inline-flex min-w-0 items-center gap-1.5 rounded-pill px-0 py-0.5 transition-transform duration-300 ease-out will-change-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:gap-3 sm:px-1',
        compact && 'scale-[0.9]',
        className,
      )}
    >
      {showImage ? (
        <img
          src="/favicon.jpg"
          alt={`${siteConfig.shortName} logo`}
          width={40}
          height={40}
          className="h-8 w-auto shrink-0 rounded-sm object-contain sm:h-9"
        />
      ) : null}
      {showText ? (
        <div className="flex min-w-0 flex-col items-center text-center leading-none">
          <span className="whitespace-nowrap text-sm font-extrabold uppercase tracking-[0.16em] text-text-primary sm:text-base sm:tracking-[0.2em]">
            Maaz <span className="text-lime">Hub</span>
          </span>
          <div className="mt-1 flex items-center gap-1.5 text-[8px] font-semibold uppercase tracking-[0.04em] text-text-secondary sm:text-[10px] sm:tracking-[0.14em]">
            <span className="hidden h-px w-4 shrink-0 bg-text-muted sm:block" aria-hidden="true" />
            <span className="whitespace-nowrap">Electronics Trading LLC</span>
            <span className="hidden h-px w-4 shrink-0 bg-text-muted sm:block" aria-hidden="true" />
          </div>
        </div>
      ) : null}
    </Link>
  );
}
