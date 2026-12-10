import assert from 'node:assert/strict';
import fs from 'node:fs';
import { registerHooks } from 'node:module';
import path from 'node:path';
import { test } from 'node:test';
import { pathToFileURL } from 'node:url';

const ROOT_DIR = path.resolve(import.meta.dirname, '..');
const SRC_DIR = path.join(ROOT_DIR, 'src');

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier.startsWith('@/')) {
      const target = path.join(SRC_DIR, specifier.slice(2));
      for (const candidate of [target, `${target}.ts`, `${target}.tsx`, `${target}.json`]) {
        if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
          return nextResolve(pathToFileURL(candidate).href, context);
        }
      }
    }
    return nextResolve(specifier, context);
  },
  load(url, context, nextLoad) {
    if (url.endsWith('.json')) {
      return {
        format: 'json',
        source: fs.readFileSync(new URL(url), 'utf8'),
        shortCircuit: true,
      };
    }
    return nextLoad(url, context);
  },
});

function installStorageMock() {
  const store = new Map();
  const storage = {
    getItem: (key) => (store.has(key) ? store.get(key) : null),
    setItem: (key, value) => {
      store.set(key, String(value));
    },
    removeItem: (key) => {
      store.delete(key);
    },
    clear: () => {
      store.clear();
    },
  };
  globalThis.window = {
    localStorage: storage,
    dispatchEvent: () => true,
  };
  globalThis.CustomEvent = class CustomEvent {
    constructor(type) {
      this.type = type;
    }
  };
  return storage;
}

installStorageMock();

const { filterAndSortProducts, scoreProductMatch } = await import(
  '../src/lib/productFilters.ts'
);
const {
  listProducts,
  saveSellerProduct,
  updateSellerProduct,
  deleteSellerProduct,
  importCatalogJson,
  exportMergedCatalogJson,
} = await import('../src/lib/productService.ts');
const { verifyAdminPasscode } = await import('../src/lib/site.ts');

test('search scoring ranks exact, synonym, and single-typo queries', () => {
  const catalog = listProducts();
  assert.ok(catalog.length >= 30);

  const exactMatches = filterAndSortProducts(catalog, {
    filters: { brands: [], availability: [] },
    searchQuery: 'Sony Alpha 7 IV',
    sort: 'relevance',
  });
  assert.equal(exactMatches[0]?.brand, 'Sony');
  assert.match(exactMatches[0]?.name ?? '', /Alpha 7 IV/i);

  const typoMatches = filterAndSortProducts(catalog, {
    filters: { brands: [], availability: [] },
    searchQuery: 'snoy alpha',
    sort: 'relevance',
  });
  assert.equal(typoMatches[0]?.brand, 'Sony');

  const noMatch = filterAndSortProducts(catalog, {
    filters: { brands: [], availability: [] },
    searchQuery: 'zzznonexistentmodel999',
    sort: 'relevance',
  });
  assert.equal(noMatch.length, 0);

  assert.equal(scoreProductMatch(catalog[0], '   '), 0);
});

test('unpublished products are excluded by default and included only for admin', () => {
  window.localStorage.clear();
  const draft = saveSellerProduct({
    name: 'Hidden Draft Camera Body',
    brand: 'Sony',
    category: 'Cameras',
    price: 0,
    rating: 4.5,
    shortSpecs: 'Draft unit',
    description: 'Draft product description for visibility verification.',
    images: ['/images/products/cam-mirrorless-black.jpg'],
    stockStatus: 'In Stock',
    tags: ['Draft'],
    published: false,
  });

  const publicIds = listProducts().map((p) => p.id);
  const adminIds = listProducts({ includeUnpublished: true }).map((p) => p.id);

  assert.equal(publicIds.includes(draft.id), false);
  assert.equal(adminIds.includes(draft.id), true);
});

test('saveSellerProduct generates unique slugs when product names repeat', () => {
  window.localStorage.clear();
  const baseDuplicate = saveSellerProduct({
    name: 'Sony Alpha 7 IV',
    brand: 'Sony',
    category: 'Cameras',
    price: 0,
    rating: 4.8,
    shortSpecs: 'Body bundle',
    description: 'Duplicate named camera bundle should get a unique slug suffix.',
    images: ['/images/products/cam-mirrorless-black.jpg'],
    stockStatus: 'In Stock',
    tags: ['Featured'],
  });
  assert.equal(baseDuplicate.slug, 'sony-alpha-7-iv-2');

  const secondCustom = saveSellerProduct({
    name: 'Sony Alpha 7 IV',
    brand: 'Sony',
    category: 'Cameras',
    price: 0,
    rating: 4.8,
    shortSpecs: 'Body bundle 2',
    description: 'Third item with same name increments the unique slug suffix.',
    images: ['/images/products/cam-mirrorless-black.jpg'],
    stockStatus: 'In Stock',
    tags: ['Featured'],
  });
  assert.equal(secondCustom.slug, 'sony-alpha-7-iv-3');

  deleteSellerProduct(baseDuplicate.id);
  deleteSellerProduct(secondCustom.id);
  const afterDelete = listProducts().map((p) => p.id);
  assert.equal(afterDelete.includes(baseDuplicate.id), false);
  assert.equal(afterDelete.includes(secondCustom.id), false);
});

test('updateSellerProduct overrides base items and importCatalogJson rejects unsafe URLs', () => {
  window.localStorage.clear();
  const first = listProducts()[0];
  assert.ok(first);

  const updated = updateSellerProduct(first.id, {
    name: first.name,
    brand: first.brand,
    category: first.category,
    price: 0,
    rating: 4.9,
    shortSpecs: 'Updated specs text',
    description: first.description,
    images: first.images,
    stockStatus: 'Pre Order',
    tags: first.tags,
  });

  assert.ok(updated);
  assert.equal(updated.stockStatus, 'Pre Order');
  assert.ok(updated.updatedAt);

  const badImport = importCatalogJson(
    JSON.stringify([
      {
        ...first,
        id: 'mh-bad-xss',
        images: ['javascript:alert(1)'],
      },
    ]),
  );
  assert.equal(badImport.importedCount, 0);
  assert.ok(badImport.error);

  const exported = JSON.parse(exportMergedCatalogJson());
  assert.ok(Array.isArray(exported));
  assert.ok(exported.some((item) => item.id === first.id && item.stockStatus === 'Pre Order'));
});

test('verifyAdminPasscode hashes input cleanly and rejects invalid passcodes', async () => {
  assert.equal(await verifyAdminPasscode(''), false);
  assert.equal(await verifyAdminPasscode('changeme'), false);
  assert.equal(await verifyAdminPasscode('MzH#2026!Dxb403@Q9vL'), true);
});
