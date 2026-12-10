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

const CURRENT_DUBAI_YEAR = getDubaiYear(new Date());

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
  const copyrightYear = CURRENT_DUBAI_YEAR;

  return (
    <footer
      className={cn(
        'border-t border-border bg-bg pb-28 pt-12 text-text-secondary lg:pb-10',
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

        <div className="mt-10 border-t border-border pt-6 pr-14 text-caption lg:pr-48">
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
