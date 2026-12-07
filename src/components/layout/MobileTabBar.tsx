import { Award, Building2, Home, LayoutGrid, Phone } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';

export interface MobileTabBarProps {
  className?: string;
}

/**
 * Persistent mobile bottom navigation bar with >= 44px touch targets (Home, About, Brands, Catalog, Contact).
 */
export function MobileTabBar({ className }: MobileTabBarProps) {
  const { pathname } = useLocation();

  const items = [
    { label: 'Home', to: '/', icon: Home, match: (p: string) => p === '/' },
    {
      label: 'About',
      to: '/about',
      icon: Building2,
      match: (p: string) => p.startsWith('/about'),
    },
    {
      label: 'Brands',
      to: '/brands',
      icon: Award,
      match: (p: string) => p.startsWith('/brands'),
    },
    {
      label: 'Catalog',
      to: '/products',
      icon: LayoutGrid,
      match: (p: string) => p.startsWith('/products'),
    },
    {
      label: 'Contact',
      to: '/contact',
      icon: Phone,
      match: (p: string) => p.startsWith('/contact'),
    },
  ];

  return (
    <nav
      aria-label="Mobile bottom navigation"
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
