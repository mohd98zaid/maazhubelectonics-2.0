import { createContext } from 'react';
import type { HreflangLink } from '@/lib/seo/canonical';

export interface CapturedSeoHead {
  title: string;
  description: string;
  keywords: string;
  canonical: string;
  robots: string;
  lang: 'en-AE' | 'ar-AE';
  dir: 'ltr' | 'rtl';
  ogLocale: 'en_AE' | 'ar_AE';
  ogType: 'website' | 'product' | 'article';
  ogImage: string;
  alternates: HreflangLink[];
  jsonLd: string | null;
}

export interface SeoCollector {
  onCollect: (head: CapturedSeoHead) => void;
}

export const SeoCollectorContext = createContext<SeoCollector | null>(null);
