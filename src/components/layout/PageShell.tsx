import type { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { FloatingWhatsAppButton } from './FloatingWhatsAppButton';
import { Footer } from './Footer';
import { MobileTabBar } from './MobileTabBar';
import { Navbar } from './Navbar';

export interface PageShellProps {
  children: ReactNode;
  hideFooter?: boolean;
  hideFloatingWhatsApp?: boolean;
  className?: string;
}

/**
 * Standard storefront layout shell combining sticky Navbar, main area, Footer, MobileTabBar, and WhatsApp chat.
 */
export function PageShell({
  children,
  hideFooter = false,
  hideFloatingWhatsApp = false,
  className,
}: PageShellProps) {
  const { pathname } = useLocation();
  return (
    <div className="flex min-h-screen flex-col bg-bg text-text-primary">
      <Navbar />
      <main className={cn('flex-1', className)}>
        <div key={pathname} className="animate-page-focus">
          {children}
        </div>
      </main>
      {!hideFooter ? <Footer /> : null}
      <MobileTabBar />
      {!hideFloatingWhatsApp ? <FloatingWhatsAppButton /> : null}
    </div>
  );
}
