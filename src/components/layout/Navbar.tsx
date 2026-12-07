import { useState, type FormEvent } from 'react';
import { Search, ShieldCheck, X } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { BrandLogo } from '@/components/common';
import { Input } from '@/components/ui/input';
import { siteConfig } from '@/lib/site';
import { cn } from '@/lib/utils';

export interface NavbarProps {
  className?: string;
}

/**
 * Sticky top navigation bar displaying the full company name
 * ("Maaz Hub Electronics Trading LLC"), simple corporate links, and search.
 */
export function Navbar({ className }: NavbarProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  const handleSearchSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = searchValue.trim();
    setSearchOpen(false);
    navigate(trimmed ? `/products?q=${encodeURIComponent(trimmed)}` : '/products');
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  };

  return (
    <header
      className={cn(
        'sticky top-0 z-40 border-b border-border bg-bg/95 backdrop-blur-md',
        className,
      )}
    >
      <div className="flex h-20 w-full items-center justify-between gap-3 px-3 sm:px-6 lg:px-10 xl:px-12">
        <BrandLogo to="/" />

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-2 lg:flex xl:gap-3"
        >
          {siteConfig.navLinks.map((item) => {
            const currentFull = `${location.pathname}${location.search}`;
            const isActive =
              item.href === '/'
                ? location.pathname === '/'
                : currentFull === item.href ||
                  (!item.href.includes('?') && location.pathname === item.href);
            return (
              <Link
                key={item.label}
                to={item.href}
                onClick={() => window.scrollTo({ top: 0, left: 0, behavior: 'auto' })}
                className={cn(
                  'rounded-pill px-3.5 py-1.5 text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  isActive
                    ? 'bg-surface-raised text-lime'
                    : 'text-text-secondary hover:bg-surface hover:text-text-primary',
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          {searchOpen ? (
            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center gap-1.5"
              role="search"
            >
              <Input
                type="text"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                placeholder="Search gear..."
                aria-label="Search products"
                className="h-10 w-36 sm:w-52"
                autoFocus
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="inline-flex size-10 items-center justify-center rounded-pill text-text-secondary hover:bg-surface-raised hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </form>
          ) : (
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Open product search"
              className="inline-flex size-11 items-center justify-center rounded-pill text-text-secondary transition-colors hover:bg-surface-raised hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:size-10"
            >
              <Search className="size-5" aria-hidden="true" />
            </button>
          )}

          <Link
            to="/admin"
            aria-label="Seller Admin"
            title="Seller Admin"
            className="hidden size-10 items-center justify-center rounded-pill text-text-secondary transition-colors hover:bg-surface-raised hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:inline-flex"
          >
            <ShieldCheck className="size-5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </header>
  );
}
