import type { ReactNode } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { SEO_CONFIG } from '@/lib/seo/config';
import { toEnglishPathname } from '@/lib/seo/canonical';
import { ADMIN_PATH } from '@/lib/site';
import { AboutPage } from '@/pages/AboutPage';
import { BrandDetailPage } from '@/pages/BrandDetailPage';
import { BrandsPage } from '@/pages/BrandsPage';
import { CategoriesIndexPage } from '@/pages/CategoriesIndexPage';
import { CategoryPage } from '@/pages/CategoryPage';
import { ContactPage } from '@/pages/ContactPage';
import { GuideDetailPage } from '@/pages/GuideDetailPage';
import { GuidesPage } from '@/pages/GuidesPage';
import { HomePage } from '@/pages/HomePage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { ProductDetailPage } from '@/pages/ProductDetailPage';
import { ProductsPage } from '@/pages/ProductsPage';
import { RegionPage } from '@/pages/RegionPage';
import { ReturnPolicyPage } from '@/pages/ReturnPolicyPage';
import { ServicePage } from '@/pages/ServicePage';
import { TermsPage } from '@/pages/TermsPage';

export interface AppRoutesProps {
  adminElement: ReactNode;
}

function ArabicHiddenRedirect() {
  const { pathname, search } = useLocation();
  const target = `${toEnglishPathname(pathname)}${search}`;
  return <Navigate to={target} replace />;
}

export function AppRoutes({ adminElement }: AppRoutesProps) {
  return (
    <Routes>
      {/* English Canonical Routes */}
      <Route path="/" element={<HomePage />} />
      <Route path="/brands" element={<BrandsPage />} />
      <Route path="/brands/:slug" element={<BrandDetailPage />} />
      <Route path="/categories" element={<CategoriesIndexPage />} />
      <Route path="/categories/:slug" element={<CategoryPage />} />
      <Route path="/products" element={<ProductsPage />} />
      <Route path="/products/:id" element={<ProductDetailPage />} />
      <Route path="/dubai" element={<RegionPage regionKey="dubai" />} />
      <Route path="/uae-gcc" element={<RegionPage regionKey="uae-gcc" />} />
      <Route path="/guides" element={<GuidesPage />} />
      <Route path="/guides/:slug" element={<GuideDetailPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/service" element={<ServicePage />} />
      <Route path="/terms" element={<TermsPage />} />
      <Route path="/returns" element={<ReturnPolicyPage />} />

      {/* Arabic RTL Routes (/ar/...) - hidden publicly until SEO_CONFIG.enableArabicRoutes is enabled */}
      {SEO_CONFIG.enableArabicRoutes ? (
        <>
          <Route path="/ar" element={<HomePage />} />
          <Route path="/ar/brands" element={<BrandsPage />} />
          <Route path="/ar/brands/:slug" element={<BrandDetailPage />} />
          <Route path="/ar/categories" element={<CategoriesIndexPage />} />
          <Route path="/ar/categories/:slug" element={<CategoryPage />} />
          <Route path="/ar/products" element={<ProductsPage />} />
          <Route path="/ar/products/:id" element={<ProductDetailPage />} />
          <Route path="/ar/dubai" element={<RegionPage regionKey="dubai" />} />
          <Route path="/ar/uae-gcc" element={<RegionPage regionKey="uae-gcc" />} />
          <Route path="/ar/guides" element={<GuidesPage />} />
          <Route path="/ar/guides/:slug" element={<GuideDetailPage />} />
          <Route path="/ar/about" element={<AboutPage />} />
          <Route path="/ar/contact" element={<ContactPage />} />
        </>
      ) : (
        <>
          <Route path="/ar" element={<Navigate to="/" replace />} />
          <Route path="/ar/*" element={<ArabicHiddenRedirect />} />
        </>
      )}

      {/* Legacy Cart / Checkout redirects */}
      <Route path="/cart" element={<Navigate to="/products" replace />} />
      <Route path="/checkout" element={<Navigate to="/products" replace />} />

      {/* Non-indexable Admin Route */}
      <Route path={ADMIN_PATH} element={adminElement} />

      {/* Explicit 404 & Catch-all */}
      <Route path="/404" element={<NotFoundPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
