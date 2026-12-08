import { Award, Building2, Home, LayoutGrid, Phone } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { AR_STRINGS } from '@/lib/i18n/ar';
import { isArabicPathname } from '@/lib/seo/canonical';
import { cn } from '@/lib/utils';

export interface MobileTabBarProps {
  className?: string;
}

/**
 * Persistent mobile bottom navigation bar with >= 44px touch targets (Home, About, Brands, Catalog, Contact).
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

  return (
    <nav
      aria-label={isArabic ? 'التنقل السفلي للهاتف' : 'Mobile bottom navigation'}
      className={cn(
        'fixed inset-x-0 bottom-0 z-40 border-t border-border bg-bg/95 px-2 py-1.5 backdrop-blur-md md:hidden',
        className,
      )}
    >
      <ul className="mx-auto flex max-w-md items-center justify-around">
        {items.map((item) => {
          const active = item.match(pathname);
          const Icon = item.icon;
          return (
            <li key={item.to}>
              <Link
                to={item.to}
                onClick={() => window.scrollTo({ top: 0, left: 0, behavior: 'auto' })}
                className={cn(
                  'relative flex min-h-11 min-w-11 flex-col items-center justify-center gap-0.5 rounded-pill px-2.5 py-1 text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  active
                    ? 'bg-lime font-semibold text-on-lime'
                    : 'text-text-secondary hover:text-text-primary',
                )}
              >
                <Icon className="size-4" aria-hidden="true" />
                <span>{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
