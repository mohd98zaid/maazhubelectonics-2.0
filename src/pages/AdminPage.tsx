import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  AlertTriangle,
  Download,
  Info,
  Lock,
  LogOut,
  Pencil,
  Plus,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { PageMeta } from '@/components/common';
import { PageShell } from '@/components/layout';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  getCatalogPublishStatus,
  publishProductToSharedCatalog,
} from '@/lib/catalogRepository';
import { resizeAndCompressImage } from '@/lib/imageProcessor';
import {
  deleteSellerProduct,
  exportMergedCatalogJson,
  importCatalogJson,
  saveSellerProduct,
  updateSellerProduct,
} from '@/lib/productService';
import { buildStaticPageMeta, getProductSlug } from '@/lib/seo';
import {
  ADMIN_PASSCODE,
  isDefaultAdminPasscode,
  PRICE_ON_REQUEST_LABEL,
  siteConfig,
} from '@/lib/site';
import { useToast } from '@/lib/toastContext';
import { useCatalog } from '@/lib/useCatalog';
import {
  PRODUCT_CATEGORIES,
  STOCK_STATUSES,
  type Product,
  type ProductCategory,
  type StockStatus,
} from '@/types/store';

const CATEGORY_DEFAULT_IMAGE: Record<ProductCategory, string> = {
  Cameras: '/images/products/cam-mirrorless-black.jpg',
  Lenses: '/images/products/lens-prime-black.jpg',
  Consoles: '/images/products/console-ps-tower.jpg',
  Games: '/images/products/game-case-collection.jpg',
  Accessories: '/images/products/acc-controller.jpg',
};

const ADMIN_SESSION_KEY = 'maazhub_v2_admin_unlocked';

interface ProductFormState {
  name: string;
  brand: string;
  category: ProductCategory;
  rating: string;
  shortSpecs: string;
  description: string;
  stockStatus: StockStatus;
  tags: string;
  images: string[];
}

const INITIAL_FORM: ProductFormState = {
  name: '',
  brand: '',
  category: 'Cameras',
  rating: '4.7',
  shortSpecs: '',
  description: '',
  stockStatus: 'In Stock',
  tags: 'Featured',
  images: [],
};

/**
 * Passcode-protected Seller Admin portal for Maaz Hub Electronics Trading LLC
 * catalog management (add/edit products, multi-image uploads, and JSON export/import).
 */
export function AdminPage() {
  const { products, sellerProducts } = useCatalog();
  const { showToast } = useToast();

  const [unlocked, setUnlocked] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.sessionStorage.getItem(ADMIN_SESSION_KEY) === 'true';
  });
  const [passcodeInput, setPasscodeInput] = useState('');
  const [passcodeError, setPasscodeError] = useState('');
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [lockedUntil, setLockedUntil] = useState<number | null>(null);

  const [formMode, setFormMode] = useState<'basic' | 'all'>('all');
  const [catalogScope, setCatalogScope] = useState<'seller' | 'all'>('all');
  const [catalogSearch, setCatalogSearch] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ProductFormState>(INITIAL_FORM);
  const [formError, setFormError] = useState('');
  const [isProcessingImages, setIsProcessingImages] = useState(false);

  const importInputRef = useRef<HTMLInputElement>(null);

  const handleLogin = (event: FormEvent) => {
    event.preventDefault();
    const now = Date.now();
    if (lockedUntil && now < lockedUntil) {
      const waitSec = Math.ceil((lockedUntil - now) / 1000);
      setPasscodeError(`Too many attempts. Try again in ${waitSec}s.`);
      return;
    }

    if (passcodeInput === ADMIN_PASSCODE) {
      setUnlocked(true);
      setFailedAttempts(0);
      setLockedUntil(null);
      setPasscodeError('');
      setPasscodeInput('');
      window.sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
    } else {
      const nextAttempts = failedAttempts + 1;
      setFailedAttempts(nextAttempts);
      if (nextAttempts >= 5) {
        setLockedUntil(now + 30_000);
        setFailedAttempts(0);
        setPasscodeError('Too many failed attempts. Locked for 30 seconds.');
      } else {
        setPasscodeError('Incorrect admin passcode.');
      }
    }
  };

  const handleLogout = () => {
    setUnlocked(false);
    window.sessionStorage.removeItem(ADMIN_SESSION_KEY);
  };

  const handleImageUpload = async (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);
    if (files.length === 0) return;

    const remainingSlots = 4 - form.images.length;
    if (remainingSlots <= 0) {
      showToast({
        title: 'Image limit reached',
        description: 'You can upload up to 4 images per product.',
        variant: 'info',
      });
      return;
    }

    setIsProcessingImages(true);
    try {
      const selectedFiles = files.slice(0, remainingSlots);
      const compressed = await Promise.all(
        selectedFiles.map((file) => resizeAndCompressImage(file)),
      );
      setForm((prev) => ({
        ...prev,
        images: [...prev.images, ...compressed].slice(0, 4),
      }));
    } catch {
      showToast({
        title: 'Image upload failed',
        description: 'Could not process one or more selected images.',
        variant: 'error',
      });
    } finally {
      setIsProcessingImages(false);
      event.target.value = '';
    }
  };

  const handleProductSubmit = (event: FormEvent) => {
    event.preventDefault();
    const numericRating = Number(form.rating);
    const trimmedDesc = form.description.trim();

    if (form.name.trim().length < 2 || trimmedDesc.length < 4) {
      setFormError('Please enter Product Name and Description.');
      return;
    }

    if (
      formMode === 'all' &&
      (form.brand.trim().length < 2 || form.shortSpecs.trim().length < 2)
    ) {
      setFormError(
        'Please complete Brand and Short Specs (or switch to Product & Description mode).',
      );
      return;
    }

    const derivedBrand = form.brand.trim() || siteConfig.shortName;
    const derivedSpecs =
      form.shortSpecs.trim() ||
      (trimmedDesc.length > 65 ? `${trimmedDesc.slice(0, 62)}...` : trimmedDesc);

    setFormError('');
    const payload = {
      name: form.name.trim(),
      brand: derivedBrand,
      category: form.category,
      price: 0,
      rating:
        Number.isFinite(numericRating) && numericRating >= 1 && numericRating <= 5
          ? Number(numericRating.toFixed(1))
          : 4.7,
      shortSpecs: derivedSpecs,
      description: trimmedDesc,
      images:
        form.images.length > 0
          ? form.images
          : [CATEGORY_DEFAULT_IMAGE[form.category]],
      stockStatus: form.stockStatus,
      tags: form.tags
        .split(',')
        .map((tag) => tag.trim())
        .filter(Boolean),
    };

    try {
      if (editingId) {
        const updated = updateSellerProduct(editingId, payload);
        if (updated) void publishProductToSharedCatalog(updated);
        showToast({
          title: 'Product updated',
          description: `${payload.name} (/products/${getProductSlug(updated ?? { id: editingId, name: payload.name })}) updated (${publishStatus.mode}).`,
        });
      } else {
        const saved = saveSellerProduct(payload);
        void publishProductToSharedCatalog(saved);
        showToast({
          title: 'Product added',
          description: `${payload.name} (/products/${getProductSlug(saved)}) added (${publishStatus.mode}).`,
        });
      }
      setEditingId(null);
      setForm(INITIAL_FORM);
    } catch (err) {
      showToast({
        title: 'Save failed',
        description:
          err instanceof Error
            ? err.message
            : 'Could not save product to browser storage.',
        variant: 'error',
      });
    }
  };

  const startEdit = (product: Product) => {
    setEditingId(product.id);
    setForm({
      name: product.name,
      brand: product.brand,
      category: product.category,
      rating: String(product.rating),
      shortSpecs: product.shortSpecs,
      description: product.description,
      stockStatus: product.stockStatus,
      tags: product.tags.join(', '),
      images: product.images,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = (product: Product) => {
    try {
      deleteSellerProduct(product.id);
      if (editingId === product.id) {
        setEditingId(null);
        setForm(INITIAL_FORM);
      }
      showToast({
        title: 'Product deleted',
        description: `${product.name} removed from seller catalog.`,
        variant: 'info',
      });
    } catch (err) {
      showToast({
        title: 'Delete failed',
        description:
          err instanceof Error ? err.message : 'Could not update catalog.',
        variant: 'error',
      });
    }
  };

  const handleExport = () => {
    const json = exportMergedCatalogJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'products.json';
    anchor.click();
    URL.revokeObjectURL(url);
    showToast({
      title: 'Catalog exported',
      description: 'Downloaded merged products.json catalog.',
    });
  };

  const handleImportFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const result = importCatalogJson(text);
    event.target.value = '';

    if (result.error) {
      showToast({
        title: 'Import notice',
        description: result.error,
        variant: 'error',
      });
      return;
    }

    showToast({
      title: 'Catalog imported',
      description: `Imported ${result.importedCount} product(s) into catalog.`,
    });
  };

  const sourceList = catalogScope === 'seller' ? sellerProducts : products;
  const q = catalogSearch.trim().toLowerCase();
  const visibleList = q
    ? sourceList.filter((item) =>
        `${item.name} ${item.brand} ${item.category} ${item.description}`
          .toLowerCase()
          .includes(q),
      )
    : sourceList;

  const publishStatus = getCatalogPublishStatus();
  const adminMeta = buildStaticPageMeta({
    path: '/admin',
    title: `Catalog Admin - ${siteConfig.name}`,
    description: `Manage ${siteConfig.name} catalog items and export/import product JSON.`,
    noIndex: true,
  });

  return (
    <PageShell>
      <PageMeta meta={adminMeta} title={adminMeta.title} />

      <div className="w-full space-y-6 px-4 py-6 sm:px-6 md:py-8 lg:px-10 xl:px-12">
        {unlocked ? (
          <div className="rounded-card border border-border bg-surface-raised p-4 text-caption text-text-secondary">
            <strong className="text-lime">Catalog Mode:</strong> {publishStatus.endpointLabel}
          </div>
        ) : null}
        {unlocked && isDefaultAdminPasscode ? (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-card border border-danger/50 bg-danger/10 p-4 text-sm text-text-primary"
          >
            <AlertTriangle className="mt-0.5 size-5 shrink-0 text-danger" aria-hidden="true" />
            <div>
              <p className="font-semibold text-danger">
                Default Admin Passcode Active
              </p>
              <p className="text-caption text-text-secondary">
                Set <code className="text-text-primary">VITE_ADMIN_PASSCODE</code> in Netlify/Vercel or <code className="text-text-primary">.env</code> before public production use. Note: catalog edits stay in browser <code className="text-text-primary">localStorage</code> until exported.
              </p>
            </div>
          </div>
        ) : null}

        {!unlocked ? (
          <section className="mx-auto max-w-md rounded-card-lg border border-border bg-surface p-6 sm:p-8">
            <div className="mb-4 inline-flex size-12 items-center justify-center rounded-pill bg-surface-raised text-lime">
              <Lock className="size-5" aria-hidden="true" />
            </div>
            <h1 className="text-h2 font-bold text-text-primary">Catalog Admin</h1>
            <p className="mt-1 text-body text-text-secondary">
              Enter your passcode to add, edit, or export products for {siteConfig.name}.
            </p>
            <form onSubmit={handleLogin} className="mt-5 space-y-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="admin-passcode"
                  className="block text-sm font-medium text-text-primary"
                >
                  Admin Passcode
                </label>
                <Input
                  id="admin-passcode"
                  type="password"
                  value={passcodeInput}
                  onChange={(e) => setPasscodeInput(e.target.value)}
                  placeholder="Enter passcode"
                />
                {passcodeError ? (
                  <p className="text-caption text-danger">{passcodeError}</p>
                ) : null}
              </div>
              <Button type="submit" className="w-full">
                Unlock Admin
              </Button>
            </form>
          </section>
        ) : (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="h-7 w-1 rounded-pill bg-lime" aria-hidden="true" />
                <h1 className="text-h1 font-bold text-text-primary">
                  Catalog Admin
                </h1>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <Button type="button" variant="outline" size="sm" onClick={handleExport}>
                  <Download aria-hidden="true" />
                  Export Products
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => importInputRef.current?.click()}
                >
                  <Upload aria-hidden="true" />
                  Import Products
                </Button>
                <input
                  ref={importInputRef}
                  type="file"
                  accept="application/json,.json"
                  aria-label="Import products JSON"
                  onChange={handleImportFile}
                  className="hidden"
                />
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={handleLogout}
                >
                  <LogOut aria-hidden="true" />
                  Lock
                </Button>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-card border border-border bg-surface p-4 text-caption text-text-secondary">
              <Info className="mt-0.5 size-4 shrink-0 text-lime" aria-hidden="true" />
              <p>
                Storefront displays <strong className="text-lime">{PRICE_ON_REQUEST_LABEL}</strong> for every catalog entry. Click <strong className="text-text-primary">Edit</strong> on any product below to replace its photos or details, or check <strong className="text-text-primary">Feature in Hero Spotlight</strong> to place it on the Home banner. Changes save in browser <code className="text-text-primary">localStorage</code>; export JSON anytime to commit into <code className="text-text-primary">src/data/products.json</code>.
              </p>
            </div>

            <form
              onSubmit={handleProductSubmit}
              className="space-y-5 rounded-card-lg border border-border bg-surface p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-h3 font-semibold text-text-primary">
                  {editingId ? 'Edit Product' : 'Add New Product'}
                </h2>

                <div className="flex flex-wrap items-center gap-2">
                  <div
                    role="group"
                    aria-label="Product form fields mode"
                    className="inline-flex rounded-pill border border-border bg-surface-raised p-1"
                  >
                    <button
                      type="button"
                      onClick={() => setFormMode('basic')}
                      aria-pressed={formMode === 'basic'}
                      className={
                        formMode === 'basic'
                          ? 'min-h-9 rounded-pill bg-lime px-3.5 text-xs font-semibold text-on-lime'
                          : 'min-h-9 rounded-pill px-3.5 text-xs font-medium text-text-secondary hover:text-text-primary'
                      }
                    >
                      Product &amp; Description
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormMode('all')}
                      aria-pressed={formMode === 'all'}
                      className={
                        formMode === 'all'
                          ? 'min-h-9 rounded-pill bg-lime px-3.5 text-xs font-semibold text-on-lime'
                          : 'min-h-9 rounded-pill px-3.5 text-xs font-medium text-text-secondary hover:text-text-primary'
                      }
                    >
                      All Fields
                    </button>
                  </div>

                  {editingId ? (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setEditingId(null);
                        setForm(INITIAL_FORM);
                      }}
                    >
                      Cancel Edit
                    </Button>
                  ) : null}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div className="space-y-1.5">
                  <label htmlFor="prod-name" className="text-caption font-medium text-text-secondary">
                    Product Name *
                  </label>
                  <Input
                    id="prod-name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Alpha A7C II Body"
                  />
                </div>

                {formMode === 'all' ? (
                  <div className="space-y-1.5">
                    <label htmlFor="prod-brand" className="text-caption font-medium text-text-secondary">
                      Brand *
                    </label>
                    <Input
                      id="prod-brand"
                      value={form.brand}
                      onChange={(e) => setForm({ ...form, brand: e.target.value })}
                      placeholder="e.g. Sony"
                    />
                  </div>
                ) : null}

                <div className="space-y-1.5">
                  <label htmlFor="prod-category" className="text-caption font-medium text-text-secondary">
                    Product Line
                  </label>
                  <Select
                    value={form.category}
                    onValueChange={(value) =>
                      setForm({ ...form, category: value as ProductCategory })
                    }
                  >
                    <SelectTrigger
                      id="prod-category"
                      className="h-11 w-full rounded-input border-border bg-surface-raised text-text-primary"
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="border-border bg-surface-raised text-text-primary">
                      {PRODUCT_CATEGORIES.map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {formMode === 'all' ? (
                  <>
                    <div className="space-y-1.5">
                      <label htmlFor="prod-stock" className="text-caption font-medium text-text-secondary">
                        Stock Status
                      </label>
                      <Select
                        value={form.stockStatus}
                        onValueChange={(value) =>
                          setForm({ ...form, stockStatus: value as StockStatus })
                        }
                      >
                        <SelectTrigger
                          id="prod-stock"
                          className="h-11 w-full rounded-input border-border bg-surface-raised text-text-primary"
                        >
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="border-border bg-surface-raised text-text-primary">
                          {STOCK_STATUSES.map((status) => (
                            <SelectItem key={status} value={status}>
                              {status}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="prod-rating" className="text-caption font-medium text-text-secondary">
                        Rating (1-5)
                      </label>
                      <Input
                        id="prod-rating"
                        type="number"
                        step="0.1"
                        min={1}
                        max={5}
                        value={form.rating}
                        onChange={(e) => setForm({ ...form, rating: e.target.value })}
                      />
                    </div>

                    <div className="space-y-1.5 sm:col-span-2">
                      <label htmlFor="prod-specs" className="text-caption font-medium text-text-secondary">
                        Short Specs *
                      </label>
                      <Input
                        id="prod-specs"
                        value={form.shortSpecs}
                        onChange={(e) =>
                          setForm({ ...form, shortSpecs: e.target.value })
                        }
                        placeholder="e.g. 33 MP Full-Frame | AI AF | Compact Body"
                      />
                    </div>
                  </>
                ) : null}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label htmlFor="prod-desc" className="text-caption font-medium text-text-secondary">
                    Description *
                  </label>
                  <textarea
                    id="prod-desc"
                    rows={3}
                    value={form.description}
                    onChange={(e) =>
                      setForm({ ...form, description: e.target.value })
                    }
                    placeholder="Condition, shutter verification, included accessories..."
                    className="w-full rounded-input border border-border bg-surface-raised px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus-visible:border-ring focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                </div>

                <div className="space-y-3">
                  {formMode === 'all' ? (
                    <div className="space-y-1.5">
                      <label htmlFor="prod-tags" className="text-caption font-medium text-text-secondary">
                        Tags (comma-separated)
                      </label>
                      <Input
                        id="prod-tags"
                        value={form.tags}
                        onChange={(e) => setForm({ ...form, tags: e.target.value })}
                        placeholder="Featured, B2B Ready"
                      />
                    </div>
                  ) : null}

                  <div className="space-y-1.5">
                    <label htmlFor="prod-images" className="text-caption font-medium text-text-secondary">
                      Product Images (up to 4, resized to 800px)
                    </label>
                    <Input
                      id="prod-images"
                      type="file"
                      accept="image/*"
                      multiple
                      disabled={isProcessingImages || form.images.length >= 4}
                      onChange={handleImageUpload}
                    />
                  </div>
                </div>
              </div>

              {form.images.length > 0 ? (
                <div className="flex flex-wrap gap-3">
                  {form.images.map((src, idx) => (
                    <div
                      key={`${src.slice(0, 32)}-${idx}`}
                      className="relative size-20 overflow-hidden rounded-input border border-border bg-surface-raised"
                    >
                      <img
                        src={src}
                        alt={`Upload preview ${idx + 1}`}
                        className="size-full object-cover"
                      />
                      <button
                        type="button"
                        aria-label={`Remove image ${idx + 1}`}
                        onClick={() =>
                          setForm((prev) => ({
                            ...prev,
                            images: prev.images.filter((_, i) => i !== idx),
                          }))
                        }
                        className="absolute top-1 right-1 inline-flex size-6 items-center justify-center rounded-pill bg-bg/85 text-text-primary hover:bg-danger"
                      >
                        <X className="size-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  ))}
                </div>
              ) : null}

              <label
                htmlFor="prod-hero-featured"
                className="flex min-h-10 cursor-pointer items-center gap-2.5 text-sm text-text-primary"
              >
                <Checkbox
                  id="prod-hero-featured"
                  checked={form.tags
                    .split(',')
                    .map((t) => t.trim().toLowerCase())
                    .includes('hero featured')}
                  onCheckedChange={(checked) => {
                    const currentTags = form.tags
                      .split(',')
                      .map((t) => t.trim())
                      .filter(
                        (t) =>
                          t.length > 0 &&
                          t.toLowerCase() !== 'hero featured',
                      );
                    const nextTags = checked
                      ? ['Hero Featured', ...currentTags]
                      : currentTags;
                    setForm({ ...form, tags: nextTags.join(', ') });
                  }}
                />
                <span>Feature in Hero Spotlight (Home Banner)</span>
              </label>

              {formError ? (
                <p className="text-caption text-danger">{formError}</p>
              ) : null}

              <Button type="submit" disabled={isProcessingImages}>
                <Plus aria-hidden="true" />
                {isProcessingImages
                  ? 'Resizing Images...'
                  : editingId
                    ? 'Save Changes'
                    : 'Add Product'}
              </Button>
            </form>

            {/* Catalog Products List */}
            <section className="space-y-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setCatalogScope('all')}
                    aria-pressed={catalogScope === 'all'}
                    className={
                      catalogScope === 'all'
                        ? 'min-h-10 rounded-pill bg-lime px-4 text-xs font-semibold text-on-lime'
                        : 'min-h-10 rounded-pill border border-border bg-surface px-4 text-xs font-medium text-text-secondary hover:text-text-primary'
                    }
                  >
                    All Products ({products.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setCatalogScope('seller')}
                    aria-pressed={catalogScope === 'seller'}
                    className={
                      catalogScope === 'seller'
                        ? 'min-h-10 rounded-pill bg-lime px-4 text-xs font-semibold text-on-lime'
                        : 'min-h-10 rounded-pill border border-border bg-surface px-4 text-xs font-medium text-text-secondary hover:text-text-primary'
                    }
                  >
                    Added / Edited ({sellerProducts.length})
                  </button>
                </div>

                <Input
                  type="search"
                  value={catalogSearch}
                  onChange={(e) => setCatalogSearch(e.target.value)}
                  placeholder="Filter catalog products..."
                  aria-label="Filter catalog products"
                  className="sm:max-w-xs"
                />
              </div>

              {visibleList.length === 0 ? (
                <p className="rounded-card border border-border bg-surface p-6 text-body text-text-secondary">
                  {catalogScope === 'seller'
                    ? 'No custom products added or edited in this browser yet.'
                    : 'No matching products found.'}
                </p>
              ) : (
                <div className="space-y-3">
                  {visibleList.map((product) => (
                    <div
                      key={product.id}
                      className="flex flex-col gap-4 rounded-card border border-border bg-surface p-4 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex items-center gap-4">
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          referrerPolicy="no-referrer"
                          className="size-16 shrink-0 rounded-input border border-border bg-text-primary object-contain p-1"
                        />
                        <div className="space-y-0.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="font-semibold text-text-primary">
                              {product.name}
                            </p>
                            <Badge variant="outline">{product.stockStatus}</Badge>
                            {product.source === 'seller' ? (
                              <Badge>Edited / Added</Badge>
                            ) : null}
                          </div>
                          <p className="text-caption text-text-secondary">
                            {product.brand} &bull; {PRICE_ON_REQUEST_LABEL}
                          </p>
                          <p className="line-clamp-1 text-caption text-text-muted">
                            {product.description}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => startEdit(product)}
                        >
                          <Pencil aria-hidden="true" />
                          Edit
                        </Button>
                        <Button
                          type="button"
                          variant="destructive"
                          size="sm"
                          onClick={() => handleDelete(product)}
                        >
                          <Trash2 aria-hidden="true" />
                          Delete
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
      </div>
    </PageShell>
  );
}
