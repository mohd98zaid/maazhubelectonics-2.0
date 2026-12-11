import { useEffect, type ReactNode } from 'react';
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
 * Standard storefront layout shell combining sticky Navbar, global camera-shutter click feedback,
 * main area, Footer, MobileTabBar, and WhatsApp chat.
 */
export function PageShell({
  children,
  hideFooter = false,
  hideFloatingWhatsApp = false,
  className,
}: PageShellProps) {
  const { pathname } = useLocation();

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const activeTimers = new Map<HTMLElement, number>();

    const handlePointerDown = (event: PointerEvent) => {
      const origin = event.target;
      if (!(origin instanceof Element)) return;
      const interactive = origin.closest<HTMLElement>(
        'button:not(:disabled), a[href], [role="button"], [role="option"], [role="tab"]',
      );
      if (!interactive) return;

      const existingTimer = activeTimers.get(interactive);
      if (existingTimer) {
        window.clearTimeout(existingTimer);
      }

      interactive.removeAttribute('data-click-burst');
      void interactive.offsetWidth;
      interactive.setAttribute('data-click-burst', 'active');

      const timeoutId = window.setTimeout(() => {
        interactive.removeAttribute('data-click-burst');
        activeTimers.delete(interactive);
      }, 400);
      activeTimers.set(interactive, timeoutId);
    };

    document.addEventListener('pointerdown', handlePointerDown, {
      passive: true,
    });
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      for (const timerId of activeTimers.values()) {
        window.clearTimeout(timerId);
      }
      activeTimers.clear();
    };
  }, []);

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
