import { Award, Building2, Home, LayoutGrid, Phone, Wrench } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { AR_STRINGS } from '@/lib/i18n/ar';
import { isArabicPathname } from '@/lib/seo/canonical';
import { cn } from '@/lib/utils';

export interface MobileTabBarProps {
  className?: string;
}

/**
 * Persistent floating mobile bottom capsule navigation with >= 44px touch targets (Home, About, Brands, Catalog, Contact).
 */
export function MobileTabBar({ className }: MobileTabBarProps) {
  const { pathname } = useLocation();
  const isArabic = isArabicPathname(pathname);
  const pfx = isArabic ? '/ar' : '';

  const items = [
    {
      label: isArabic ? AR_STRINGS.nav.home : 'Home',
      to: pfx || '/',
      icon: Home,
      match: (p: string) => p === '/' || p === '/ar',
    },
    {
      label: isArabic ? AR_STRINGS.nav.about : 'About',
      to: `${pfx}/about`,
      icon: Building2,
      match: (p: string) => p === '/about' || p === '/ar/about',
    },
    {
      label: isArabic ? AR_STRINGS.nav.brands : 'Brands',
      to: `${pfx}/brands`,
      icon: Award,
      match: (p: string) => p.startsWith('/brands') || p.startsWith('/ar/brands'),
    },
    {
      label: isArabic ? AR_STRINGS.nav.products : 'Catalog',
      to: `${pfx}/products`,
      icon: LayoutGrid,
      match: (p: string) =>
        p.startsWith('/products') || p.startsWith('/ar/products'),
    },
    {
      label: isArabic ? AR_STRINGS.nav.contact : 'Contact',
      to: `${pfx}/contact`,
      icon: Phone,
      match: (p: string) => p.startsWith('/contact') || p.startsWith('/ar/contact'),
    },
  ];

  const isServiceActive =
    pathname === `${pfx}/service` || pathname.startsWith(`${pfx}/service/`);

  return (
    <div
      className={cn(
        'fixed inset-x-3 bottom-4 z-40 mx-auto flex max-w-md items-center gap-2 lg:hidden',
        className,
      )}
    >
      <nav
        aria-label={isArabic ? 'التنقل السفلي للهاتف' : 'Mobile bottom navigation'}
        className="min-w-0 flex-1 rounded-pill border border-text-primary/15 bg-bg/85 p-1.5 shadow-2xl shadow-bg ring-1 ring-border/80 backdrop-blur-2xl"
      >
        <ul className="grid grid-cols-5 items-center gap-0.5">
          {items.map((item) => {
            const active = item.match(pathname);
            const Icon = item.icon;
            return (
              <li key={item.to} className="min-w-0">
                <Link
                  to={item.to}
                  aria-current={active ? 'page' : undefined}
                  onClick={() => window.scrollTo({ top: 0, left: 0, behavior: 'auto' })}
                  className={cn(
                    'relative flex min-h-11 w-full min-w-0 flex-col items-center justify-center gap-0.5 rounded-pill px-0.5 py-1.5 text-[10px] tracking-wide transition-all duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                    active
                      ? 'bg-lime/15 font-semibold text-lime ring-1 ring-lime/35'
                      : 'font-medium text-text-secondary hover:bg-surface-raised/60 hover:text-text-primary',
                  )}
                >
                  <Icon
                    className={cn(
                      'size-4 shrink-0 transition-transform duration-200',
                      active && 'scale-105',
                    )}
                    strokeWidth={active ? 2.2 : 1.7}
                    aria-hidden="true"
                  />
                  <span className="truncate leading-none">{item.label}</span>
                  {active ? (
                    <span
                      aria-hidden="true"
                      className="mt-0.5 h-0.5 w-3.5 rounded-pill bg-lime"
                    />
                  ) : null}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <Link
        to={`${pfx}/service`}
        aria-label={isArabic ? 'الصيانة والخدمة' : 'After-Sales & Repair Service'}
        title={isArabic ? 'الصيانة والخدمة' : 'After-Sales & Repair Service'}
        aria-current={isServiceActive ? 'page' : undefined}
        onClick={() => window.scrollTo({ top: 0, left: 0, behavior: 'auto' })}
        className={cn(
          'inline-flex size-13 shrink-0 items-center justify-center rounded-pill bg-gradient-to-br from-lime via-lime-hover to-success/90 text-on-lime shadow-2xl shadow-lime/30 ring-2 transition-all duration-200 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
          isServiceActive
            ? 'scale-105 ring-text-primary shadow-lime/50'
            : 'ring-text-primary/25',
        )}
      >
        <Wrench
          className="size-4 shrink-0"
          strokeWidth={isServiceActive ? 2.2 : 1.7}
          aria-hidden="true"
        />
      </Link>
    </div>
  );
}
