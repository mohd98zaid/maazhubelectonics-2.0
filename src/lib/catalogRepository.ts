import baseProductsData from '@/data/products.json';
import { getProductSlug } from '@/lib/seo/slug';
import type { Product } from '@/types/store';

export interface CatalogPublishStatus {
  mode: 'supabase' | 'git-json';
  configured: boolean;
  endpointLabel: string;
}

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim() ?? '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim() ?? '';

export function getCatalogPublishStatus(): CatalogPublishStatus {
  if (supabaseUrl && supabaseAnonKey) {
    return {
      mode: 'supabase',
      configured: true,
      endpointLabel: 'Shared Supabase Catalog (Live Public Sync)',
    };
  }
  return {
    mode: 'git-json',
    configured: false,
    endpointLabel:
      'Git-Backed Static Catalog (Browser draft in localStorage -> Export products.json to publish publicly)',
  };
}

/**
 * Fetches published shared catalog products from Supabase PostgREST when
 * VITE_SUPABASE_URL & VITE_SUPABASE_ANON_KEY are configured; otherwise returns base catalog JSON.
 */
export async function fetchSharedPublishedCatalog(): Promise<Product[]> {
  if (!supabaseUrl || !supabaseAnonKey) {
    return (baseProductsData as Product[]).filter((p) => p.published !== false);
  }
  try {
    const endpoint = `${supabaseUrl.replace(/\/$/, '')}/rest/v1/products?published=eq.true&select=*`;
    const response = await fetch(endpoint, {
      headers: {
        apikey: supabaseAnonKey,
        Authorization: `Bearer ${supabaseAnonKey}`,
      },
    });
    if (!response.ok) {
      return (baseProductsData as Product[]).filter((p) => p.published !== false);
    }
    const rows = (await response.json()) as Product[];
    return Array.isArray(rows) && rows.length > 0
      ? rows.map((row) => ({ ...row, slug: getProductSlug(row) }))
      : (baseProductsData as Product[]).filter((p) => p.published !== false);
  } catch {
    return (baseProductsData as Product[]).filter((p) => p.published !== false);
  }
}

/**
 * Upserts a product directly into the configured Supabase REST table when shared DB is active.
 */
export async function publishProductToSharedCatalog(
  product: Product,
): Promise<{ ok: boolean; reason?: string }> {
  if (!supabaseUrl || !supabaseAnonKey) {
    return {
      ok: false,
      reason:
        'Saved in local browser draft only. Export products.json and commit to Git to publish publicly across crawlers.',
    };
  }

  try {
    const endpoint = `${supabaseUrl.replace(/\/$/, '')}/rest/v1/products`;
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Prefer: 'resolution=merge-duplicates',
        apikey: supabaseAnonKey,
        Authorization: `Bearer ${supabaseAnonKey}`,
      },
      body: JSON.stringify({
        ...product,
        slug: getProductSlug(product),
        updatedAt: new Date().toISOString(),
        published: product.published ?? true,
      }),
    });
    if (!response.ok) {
      return { ok: false, reason: `Supabase HTTP ${response.status}` };
    }
    return { ok: true };
  } catch {
    return { ok: false, reason: 'Network error communicating with Supabase.' };
  }
}
