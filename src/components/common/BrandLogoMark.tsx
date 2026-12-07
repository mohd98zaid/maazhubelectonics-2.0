import { cn } from '@/lib/utils';

export interface BrandLogoMarkProps {
  brand: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

function BrandSymbol({ brand }: { brand: string }) {
  switch (brand) {
    case 'Apple':
      return (
        <svg viewBox="0 0 24 24" className="size-6 shrink-0 fill-current" aria-hidden="true">
          <path d="M16.36 12.76c-.03-2.55 2.08-3.78 2.18-3.84-1.19-1.74-3.04-1.98-3.7-2-1.56-.16-3.07.93-3.87.93-.8 0-2.03-.91-3.35-.89-1.71.03-3.3 1-4.18 2.54-1.79 3.11-.46 7.72 1.28 10.24.85 1.23 1.87 2.61 3.2 2.56 1.29-.05 1.78-.83 3.34-.83 1.56 0 2 .83 3.36.8 1.39-.02 2.27-1.25 3.12-2.49.99-1.44 1.39-2.84 1.41-2.91-.03-.01-2.76-1.06-2.79-4.11ZM13.84 5.3c.71-.86 1.19-2.06 1.06-3.25-1.02.04-2.26.68-2.99 1.54-.65.75-1.22 1.97-1.07 3.14 1.14.09 2.3-.58 3-1.43Z" />
        </svg>
      );

    case 'Garmin':
      return (
        <svg viewBox="0 0 24 24" className="size-5 shrink-0 fill-lime" aria-hidden="true">
          <polygon points="12,3 22,20 2,20" />
        </svg>
      );

    case 'JBL':
      return (
        <svg viewBox="0 0 28 24" className="size-6 shrink-0" aria-hidden="true">
          <rect x="1" y="2" width="26" height="20" rx="4" className="fill-lime" />
          <polygon points="14,5 16.5,14 11.5,14" className="fill-on-lime" />
          <circle cx="14" cy="17.5" r="1.6" className="fill-on-lime" />
        </svg>
      );

    case 'OM System':
      return (
        <svg viewBox="0 0 24 24" className="size-6 shrink-0" aria-hidden="true">
          <circle cx="12" cy="12" r="9" className="fill-none stroke-lime" strokeWidth="2.2" />
          <circle cx="12" cy="12" r="4" className="fill-none stroke-current" strokeWidth="2" />
        </svg>
      );

    case 'PlayStation':
      return (
        <svg viewBox="0 0 28 24" className="size-6 shrink-0 fill-current" aria-hidden="true">
          <path d="M11 3v18h3.5V9.5c1.7.4 2.5 1.3 2.5 2.7 0 1.4-.9 2.3-2.1 2.6v3.1c2.9-.3 5.2-2.2 5.2-5.7 0-3.4-2.2-5.4-5.7-6.3L11 3Z" />
          <path d="M2 16.6c0 1.6 1.7 2.4 4.2 2.4 1.3 0 2.5-.2 3.6-.6v-2.4c-1 .4-2 .6-3 .6-1.1 0-1.6-.2-1.6-.6s.6-.7 1.7-.9l2.9-.7v-2.2l-3.9.9C3.3 13.7 2 15 2 16.6Zm24-.1c0-1.4-1.3-2.2-3.7-2.2-1.4 0-2.7.2-3.8.6v2.3c1.1-.4 2.1-.6 3.1-.6 1 0 1.4.2 1.4.5 0 .4-.5.6-1.6.9l-2.9.7v2.3l4.2-1c2.2-.5 3.3-1.8 3.3-3.5Z" className="fill-lime" />
        </svg>
      );

    case 'Xbox':
      return (
        <svg viewBox="0 0 24 24" className="size-6 shrink-0" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" className="fill-surface-raised stroke-lime" strokeWidth="1.8" />
          <path d="M6.5 6.8c2.4 2 4.3 4.2 5.5 5.2-1.2 1.2-3.5 3.6-5.7 5.3M17.5 6.8c-2.4 2-4.3 4.2-5.5 5.2 1.2 1.2 3.5 3.6 5.7 5.3" className="fill-none stroke-lime" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case 'Samsung':
      return (
        <svg viewBox="0 0 36 20" className="h-5 w-9 shrink-0" aria-hidden="true">
          <ellipse cx="18" cy="10" rx="16" ry="7.5" transform="rotate(-10 18 10)" className="fill-none stroke-lime" strokeWidth="2" />
        </svg>
      );

    case 'Clicks':
      return (
        <svg viewBox="0 0 24 24" className="size-6 shrink-0" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="4" className="fill-none stroke-lime" strokeWidth="2" />
          <circle cx="8.5" cy="9" r="1.4" className="fill-current" />
          <circle cx="12" cy="9" r="1.4" className="fill-current" />
          <circle cx="15.5" cy="9" r="1.4" className="fill-current" />
          <rect x="7" y="13.5" width="10" height="3" rx="1.5" className="fill-lime" />
        </svg>
      );

    case 'Philips':
      return (
        <svg viewBox="0 0 24 24" className="size-6 shrink-0" aria-hidden="true">
          <path d="M5 4h14v9c0 4.5-3.3 7.5-7 8.8C8.3 20.5 5 17.5 5 13V4Z" className="fill-none stroke-lime" strokeWidth="2" />
          <path d="M7.5 11c2-1.5 4-1.5 6 0s3 1.5 4 0M7.5 14.5c2-1.5 4-1.5 6 0s3 1.5 4 0" className="fill-none stroke-current" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );

    case 'Sigma':
      return (
        <svg viewBox="0 0 24 24" className="size-5 shrink-0" aria-hidden="true">
          <path d="M18 5H6l6 7-6 7h12" className="fill-none stroke-lime" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'Leica':
      return (
        <svg viewBox="0 0 24 24" className="size-6 shrink-0" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" className="fill-lime" />
          <circle cx="12" cy="12" r="2.2" className="fill-on-lime" />
        </svg>
      );

    case 'DJI':
      return (
        <svg viewBox="0 0 24 24" className="size-6 shrink-0" aria-hidden="true">
          <path d="M3 16l4-8h6l-1.8 4H8.6L7 16H3Zm7.5 0l3.2-8h4.2l-3.2 8h-4.2Zm6.2 0l3.2-8H22l-3.2 8h-2.1Z" className="fill-lime" />
        </svg>
      );

    case 'Dyson':
      return (
        <svg viewBox="0 0 24 24" className="size-6 shrink-0" aria-hidden="true">
          <ellipse cx="12" cy="10" rx="6.5" ry="7.5" className="fill-none stroke-lime" strokeWidth="2.4" />
          <line x1="12" y1="17.5" x2="12" y2="21.5" className="stroke-current" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );

    case 'Nikon':
      return (
        <svg viewBox="0 0 24 24" className="size-5 shrink-0" aria-hidden="true">
          <path d="M4 18l5-12M9 18l5-12M14 18l5-12" className="stroke-lime" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case 'Canon':
      return (
        <svg viewBox="0 0 24 24" className="size-5 shrink-0" aria-hidden="true">
          <path d="M18 7.5A7.5 7.5 0 1 0 18 16.5" className="fill-none stroke-lime" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="14" cy="12" r="2" className="fill-current" />
        </svg>
      );

    case 'Sony':
      return (
        <svg viewBox="0 0 24 24" className="size-5 shrink-0" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="2.5" className="fill-none stroke-lime" strokeWidth="2" />
          <circle cx="12" cy="12" r="3" className="fill-current" />
        </svg>
      );

    case 'Fujifilm':
      return (
        <svg viewBox="0 0 24 24" className="size-5 shrink-0" aria-hidden="true">
          <path d="M5 4h14v4H9v3h7v4H9v5H5V4Z" className="fill-lime" />
        </svg>
      );

    case 'Marshall':
      return (
        <svg viewBox="0 0 24 24" className="size-5 shrink-0" aria-hidden="true">
          <path d="M4 19V5l8 9 8-9v14" className="fill-none stroke-lime" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'Braun':
      return (
        <svg viewBox="0 0 24 24" className="size-5 shrink-0" aria-hidden="true">
          <circle cx="12" cy="12" r="8" className="fill-none stroke-lime" strokeWidth="2" />
          <line x1="12" y1="6" x2="12" y2="12" className="stroke-current" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'Epson':
      return (
        <svg viewBox="0 0 24 24" className="size-5 shrink-0" aria-hidden="true">
          <rect x="4" y="5" width="16" height="3.2" rx="1.6" className="fill-lime" />
          <rect x="4" y="10.4" width="12" height="3.2" rx="1.6" className="fill-current" />
          <rect x="4" y="15.8" width="16" height="3.2" rx="1.6" className="fill-lime" />
        </svg>
      );

    case 'Panasonic':
      return (
        <svg viewBox="0 0 24 24" className="size-5 shrink-0" aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" className="fill-none stroke-current" strokeWidth="2" />
          <circle cx="12" cy="12" r="3.5" className="fill-lime" />
        </svg>
      );

    case 'Bose':
      return (
        <svg viewBox="0 0 24 24" className="size-5 shrink-0" aria-hidden="true">
          <path d="M4 8h13M4 12h16M4 16h11" className="stroke-lime" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );

    case 'Logitech':
      return (
        <svg viewBox="0 0 24 24" className="size-5 shrink-0" aria-hidden="true">
          <path d="M16 7a6 6 0 1 0 2 5h-5" className="fill-none stroke-lime" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'Nintendo':
    default:
      return null;
  }
}

function getWordmarkClass(brand: string, size: 'sm' | 'md' | 'lg'): string {
  const baseScale =
    size === 'lg'
      ? 'text-base sm:text-xl'
      : size === 'sm'
        ? 'text-[11px] sm:text-sm'
        : 'text-xs sm:text-base';

  switch (brand) {
    case 'Sony':
      return cn(baseScale, 'font-bold tracking-[0.18em] sm:tracking-[0.26em] uppercase');
    case 'Marshall':
      return cn(baseScale, 'pr-1 font-extrabold italic tracking-tight');
    case 'Canon':
      return cn(baseScale, 'font-black tracking-tight');
    case 'Nikon':
      return cn(baseScale, 'pr-1 font-extrabold italic tracking-tight');
    case 'Fujifilm':
      return cn(baseScale, 'font-black tracking-wider sm:tracking-[0.14em] uppercase');
    case 'Nintendo':
      return cn(
        baseScale,
        'rounded-pill border-2 border-lime px-2.5 py-0.5 font-extrabold tracking-wide sm:px-3',
      );
    case 'Bose':
      return cn(baseScale, 'pr-1 font-black italic tracking-[0.16em] sm:tracking-[0.22em] uppercase');
    case 'Braun':
      return cn(baseScale, 'font-black tracking-[0.14em] sm:tracking-[0.2em] uppercase');
    case 'Dyson':
      return cn(baseScale, 'font-bold lowercase tracking-tight');
    case 'Logitech':
      return cn(baseScale, 'font-bold lowercase tracking-wide');
    default:
      return cn(baseScale, 'font-extrabold tracking-wider sm:tracking-[0.12em] uppercase');
  }
}

function getWordmarkText(brand: string): string {
  switch (brand) {
    case 'Dyson':
      return 'dyson';
    case 'Logitech':
      return 'logitech';
    case 'Marshall':
      return 'Marshall';
    case 'Canon':
      return 'Canon';
    case 'Nikon':
      return 'Nikon';
    case 'Leica':
      return 'Leica';
    case 'Nintendo':
      return 'Nintendo';
    case 'Panasonic':
      return 'Panasonic';
    case 'PlayStation':
      return 'PlayStation';
    case 'Apple':
      return 'Apple';
    case 'Clicks':
      return 'Clicks';
    default:
      return brand.toUpperCase();
  }
}

/**
 * Vector emblem + signature typographic brand logo mark styled strictly with theme tokens.
 */
export function BrandLogoMark({
  brand,
  size = 'md',
  className,
}: BrandLogoMarkProps) {
  return (
    <div
      className={cn(
        'inline-flex max-w-full items-center justify-center gap-1.5 text-text-primary transition-colors group-hover:text-lime sm:gap-2',
        className,
      )}
    >
      <BrandSymbol brand={brand} />
      <span className={cn('truncate leading-none', getWordmarkClass(brand, size))}>
        {getWordmarkText(brand)}
      </span>
    </div>
  );
}
