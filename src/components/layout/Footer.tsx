import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BrandLogo } from '@/components/common';
import { AR_STRINGS } from '@/lib/i18n/ar';
import { isArabicPathname } from '@/lib/seo/canonical';
import { siteConfig } from '@/lib/site';
import { cn } from '@/lib/utils';

function getDubaiYear(date: Date): number {
  try {
    const formatted = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Dubai',
      year: 'numeric',
    }).format(date);
    const parsed = Number(formatted);
    return Number.isFinite(parsed) && parsed >= 2013 ? parsed : date.getFullYear();
  } catch {
    return date.getFullYear();
  }
}

let cachedServerYear: number | null = null;
let serverYearPromise: Promise<number | null> | null = null;

function fetchServerYear(): Promise<number | null> {
  if (cachedServerYear !== null) return Promise.resolve(cachedServerYear);
  if (!serverYearPromise) {
    serverYearPromise = fetch(`${import.meta.env.BASE_URL}robots.txt`, {
      cache: 'no-store',
    })
      .then((response) => {
        const dateHeader = response.headers.get('date');
        if (!dateHeader) return null;
        const parsedServerDate = new Date(dateHeader);
        if (Number.isNaN(parsedServerDate.getTime())) return null;
        cachedServerYear = getDubaiYear(parsedServerDate);
        return cachedServerYear;
      })
      .catch(() => null);
  }
  return serverYearPromise;
}

export interface FooterProps {
  className?: string;
}

/**
 * Clean corporate footer for Maaz Hub Electronics Trading LLC.
 */
export function Footer({ className }: FooterProps) {
  const { pathname } = useLocation();
  const isArabic = isArabicPathname(pathname);
  const localePrefix = isArabic ? '/ar' : '';
  const [copyrightYear, setCopyrightYear] = useState<number>(
    () => cachedServerYear ?? getDubaiYear(new Date()),
  );

  useEffect(() => {
    let active = true;
    void fetchServerYear().then((serverYear) => {
      if (active && serverYear !== null) {
        setCopyrightYear(serverYear);
      }
    });
    return () => {
      active = false;
    };
  }, []);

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
            <BrandLogo to={localePrefix || '/'} />
            <p className="text-sm font-medium text-text-primary">
              {isArabic ? AR_STRINGS.tagline : siteConfig.tagline}
            </p>
            <p className="text-caption text-text-secondary">
              {isArabic
                ? 'تجارة الإلكترونيات في الإمارات والخليج: كاميرات، عدسات، أجهزة ألعاب وإكسسوارات. التسعير والتوريد عند الطلب.'
                : 'UAE & GCC electronics trading in cameras, lenses, gaming consoles, and accessories. Price on request & product on demand.'}
            </p>
            <div className="space-y-1 text-caption">
              <p>
                {isArabic ? AR_STRINGS.labels.whatsappLabel : 'WhatsApp'}:{' '}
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
                {isArabic ? AR_STRINGS.labels.landlineLabel : 'Landline'}:{' '}
                <a
                  href={`tel:${siteConfig.landlineTel}`}
                  className="text-text-primary underline-offset-4 hover:text-lime hover:underline"
                >
                  {siteConfig.landlineDisplay}
                </a>
              </p>
              <p>
                {isArabic ? AR_STRINGS.labels.emailLabel : 'Email'}:{' '}
                <a
                  href={`mailto:${siteConfig.supportEmail}`}
                  className="text-text-primary underline-offset-4 hover:text-lime hover:underline"
                >
                  {siteConfig.supportEmail}
                </a>
              </p>
              <p className="pt-0.5 text-text-muted">
                {isArabic ? AR_STRINGS.labels.deiraAddress : siteConfig.location}
              </p>
            </div>
          </div>

          {(isArabic ? AR_STRINGS.footerGroups : siteConfig.footerGroups).map(
            (group) => (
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
            ),
          )}
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-border pt-6 text-caption sm:flex-row sm:items-center sm:justify-between md:pr-48">
          <div className="flex flex-wrap gap-5">
            {(isArabic
              ? AR_STRINGS.footerBottomLinks
              : [
                  { label: 'About Us', href: '/about' },
                  { label: 'Catalog', href: '/products' },
                  { label: 'Terms of Service', href: '/terms' },
                  { label: 'Return Policy', href: '/returns' },
                  { label: 'Contact', href: '/contact' },
                ]
            ).map((item) => (
              <Link key={item.href} to={item.href} className="hover:text-lime">
                {item.label}
              </Link>
            ))}
          </div>
          <p className="text-text-muted">
            &copy; {copyrightYear}{' '}
            {isArabic ? AR_STRINGS.brandName : siteConfig.name} (
            {isArabic ? AR_STRINGS.labels.deiraAddress : siteConfig.location}).{' '}
            {isArabic ? AR_STRINGS.labels.copyrightPrefix : 'All rights reserved.'}
          </p>
        </div>
      </div>
    </footer>
  );
}
