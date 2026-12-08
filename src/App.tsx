import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, useNavigate } from 'react-router-dom';
import { AppRoutes } from '@/AppRoutes';
import { ScrollToTop, ToastProvider } from '@/components/common';
import { initAnalytics } from '@/lib/analytics';
import { resolveProductSlug } from '@/lib/seo/slug';

const LazyAdminPage = lazy(async () => {
  const mod = await import('@/pages/AdminPage');
  return { default: mod.AdminPage };
});

function LegacyHashMigrator() {
  const navigate = useNavigate();

  useEffect(() => {
    initAnalytics();
    if (typeof window === 'undefined') return;
    const rawHash = window.location.hash;
    if (!rawHash.startsWith('#/')) return;

    const hashWithoutPound = rawHash.slice(1);
    const [rawPath, rawSearch] = hashWithoutPound.split('?');
    let targetPath = rawPath || '/';

    const productMatch = targetPath.match(/^\/products\/([^/]+)$/i);
    if (productMatch?.[1]) {
      const resolvedSlug = resolveProductSlug(productMatch[1]);
      if (resolvedSlug) {
        targetPath = `/products/${resolvedSlug}`;
      }
    }

    const searchSuffix = rawSearch ? `?${rawSearch}` : '';
    void navigate(`${targetPath}${searchSuffix}`, { replace: true });
  }, [navigate]);

  return null;
}

export function App() {
  return (
    <ToastProvider>
      <BrowserRouter>
        <LegacyHashMigrator />
        <ScrollToTop />
        <AppRoutes
          adminElement={
            <Suspense
              fallback={
                <div className="min-h-screen bg-bg px-4 py-12 text-center text-body text-text-secondary">
                  Loading Admin...
                </div>
              }
            >
              <LazyAdminPage />
            </Suspense>
          }
        />
      </BrowserRouter>
    </ToastProvider>
  );
}

export default App;
