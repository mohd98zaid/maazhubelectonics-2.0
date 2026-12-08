import { Link } from 'react-router-dom';
import { BrandLogo } from '@/components/common';
import { siteConfig } from '@/lib/site';
import { cn } from '@/lib/utils';

const CURRENT_YEAR = new Date().getFullYear();

export interface FooterProps {
  className?: string;
}

/**
 * Clean corporate footer for Maaz Hub Electronics Trading LLC.
 */
export function Footer({ className }: FooterProps) {
  return (
    <footer
      className={cn(
        'border-t border-border bg-bg pb-24 pt-12 text-text-secondary md:pb-10',
        className,
      )}
    >
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[minmax(18rem,1.4fr)_1fr_1fr_1fr]">
          <div className="space-y-3">
            <BrandLogo to="/" />
            <p className="text-sm font-medium text-text-primary">
              {siteConfig.tagline}
            </p>
            <p className="text-caption text-text-secondary">
              UAE &amp; GCC electronics trading in cameras, lenses, gaming consoles, and accessories. Price on request &amp; product on demand.
            </p>
            <div className="space-y-1 text-caption">
              <p>
                WhatsApp:{' '}
                <a
                  href={`https://wa.me/${siteConfig.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-primary underline-offset-4 hover:text-lime hover:underline"
                >
                  {siteConfig.whatsappDisplay}
                </a>
              </p>
              <p>
                Landline:{' '}
                <a
                  href={`tel:${siteConfig.landlineTel}`}
                  className="text-text-primary underline-offset-4 hover:text-lime hover:underline"
                >
                  {siteConfig.landlineDisplay}
                </a>
              </p>
              <p>
                Email:{' '}
                <a
                  href={`mailto:${siteConfig.supportEmail}`}
                  className="text-text-primary underline-offset-4 hover:text-lime hover:underline"
                >
                  {siteConfig.supportEmail}
                </a>
              </p>
              <p className="pt-0.5 text-text-muted">{siteConfig.location}</p>
            </div>
          </div>

          {siteConfig.footerGroups.map((group) => (
            <div key={group.title} className="space-y-3">
              <h2 className="text-sm font-semibold text-text-primary">
                {group.title}
              </h2>
              <ul className="space-y-2 text-caption">
                {group.links.map((item) => (
                  <li key={item.label}>
                    <Link
                      to={item.href}
                      onClick={() => window.scrollTo({ top: 0, left: 0, behavior: 'auto' })}
                      className="rounded-sm transition-colors hover:text-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-border pt-6 text-caption sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-5">
            <Link to="/about" className="hover:text-lime">
              About Us
            </Link>
            <Link to="/products" className="hover:text-lime">
              Catalog
            </Link>
            <Link to="/terms" className="hover:text-lime">
              Terms of Service
            </Link>
            <Link to="/returns" className="hover:text-lime">
              Return Policy
            </Link>
            <Link to="/contact" className="hover:text-lime">
              Contact
            </Link>
          </div>
          <p className="text-text-muted">
            &copy; {CURRENT_YEAR} {siteConfig.name} ({siteConfig.location}). All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
