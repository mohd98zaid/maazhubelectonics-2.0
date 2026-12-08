import type { ReactNode } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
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
import { TermsPage } from '@/pages/TermsPage';

export interface AppRoutesProps {
  adminElement: ReactNode;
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
      <Route path="/terms" element={<TermsPage />} />
      <Route path="/returns" element={<ReturnPolicyPage />} />

      {/* Arabic RTL Routes (/ar/...) */}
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

      {/* Legacy Cart / Checkout redirects */}
      <Route path="/cart" element={<Navigate to="/products" replace />} />
      <Route path="/checkout" element={<Navigate to="/products" replace />} />

      {/* Non-indexable Admin Route */}
      <Route path="/admin" element={adminElement} />

      {/* Explicit 404 & Catch-all */}
      <Route path="/404" element={<NotFoundPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
