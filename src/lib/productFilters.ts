import type {
  Product,
  ProductSortOption,
  StockStatus,
} from '@/types/store';

export interface ProductFilterState {
  brands: string[];
  availability: StockStatus[];
}

const TOKEN_SYNONYMS: Record<string, string[]> = {
  cam: ['camera', 'cameras'],
  camera: ['cameras', 'mirrorless', 'vlog', '360'],
  cameras: ['camera', 'mirrorless', 'vlog', '360'],
  mic: ['microphone', 'microphones'],
  microphone: ['mic', 'shotgun', 'recorder'],
  lens: ['lenses', 'zoom', 'prime', 'telephoto', 'art'],
  lenses: ['lens', 'zoom', 'prime', 'telephoto'],
  gimbal: ['stabilizer', 'osmo', 'weebill'],
  pocket: ['osmo', 'insta360'],
  ps4: ['playstation', 'insomniac', 'spiderman'],
  ps5: ['playstation', 'gaming'],
  console: ['gaming', 'xbox', 'monitor'],
  xbox: ['microsoft', 'controller'],
  drive: ['ssd', 'hard', 'storejet', 'storage'],
  ssd: ['drive', 'storage', 'storejet'],
  battery: ['batteries', 'cr2032', 'lithium'],
  a7: ['alpha', '7'],
  fuji: ['fujifilm', 'instax'],
};

function normalizeText(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

function isOneEditAway(a: string, b: string): boolean {
  if (Math.abs(a.length - b.length) > 1 || Math.min(a.length, b.length) < 3) {
    return false;
  }
  let i = 0;
  let j = 0;
  let edits = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      i += 1;
      j += 1;
    } else {
      edits += 1;
      if (edits > 1) return false;
      if (a.length > b.length) i += 1;
      else if (b.length > a.length) j += 1;
      else {
        i += 1;
        j += 1;
      }
    }
  }
  if (i < a.length || j < b.length) edits += 1;
  return edits <= 1;
}

function tokenMatchStrength(token: string, words: string[]): 0 | 1 | 2 {
  const candidates = [token, ...(TOKEN_SYNONYMS[token] ?? [])];
  let best: 0 | 1 | 2 = 0;
  for (const cand of candidates) {
    for (const w of words) {
      if (w === cand) return 2;
      if (
        w.startsWith(cand) ||
        (cand.length >= 3 && w.includes(cand)) ||
        isOneEditAway(cand, w)
      ) {
        best = 1;
      }
    }
  }
  return best;
}

/**
 * Scores a product against a search query so the highest-relevance match
 * always surfaces as the #1 top result, even for multi-word or slightly misspelled queries.
 */
export function scoreProductMatch(product: Product, rawQuery: string): number {
  const query = normalizeText(rawQuery);
  if (!query) return 0;

  const nameNorm = normalizeText(product.name);
  const brandNorm = normalizeText(product.brand);
  const categoryNorm = normalizeText(product.category);
  const specsNorm = normalizeText(product.shortSpecs);
  const tagsNorm = normalizeText(product.tags.join(' '));
  const descNorm = normalizeText(product.description);

  let score = 0;

  if (nameNorm === query) score += 160;
  else if (nameNorm.startsWith(query)) score += 110;
  else if (nameNorm.includes(query)) score += 90;

  if (brandNorm === query) score += 100;
  else if (brandNorm.startsWith(query)) score += 65;

  if (specsNorm.includes(query)) score += 45;
  if (categoryNorm === query) score += 40;

  const nameWords = nameNorm.split(' ').filter(Boolean);
  const brandWords = brandNorm.split(' ').filter(Boolean);
  const specWords = specsNorm.split(' ').filter(Boolean);
  const catWords = categoryNorm.split(' ').filter(Boolean);
  const tagWords = tagsNorm.split(' ').filter(Boolean);
  const descWords = descNorm.split(' ').filter(Boolean);

  const tokens = query.split(' ').filter(Boolean);
  let matchedTokenCount = 0;

  for (const token of tokens) {
    let tokenMatched = false;
    const nameMatch = tokenMatchStrength(token, nameWords);
    if (nameMatch > 0) {
      score += nameMatch === 2 ? 64 : 26;
      tokenMatched = true;
    }
    const brandMatch = tokenMatchStrength(token, brandWords);
    if (brandMatch > 0) {
      score += brandMatch === 2 ? 48 : 20;
      tokenMatched = true;
    }
    const specMatch = tokenMatchStrength(token, specWords);
    if (specMatch > 0) {
      score += specMatch === 2 ? 28 : 14;
      tokenMatched = true;
    }
    const catMatch = tokenMatchStrength(token, catWords);
    if (catMatch > 0) {
      score += catMatch === 2 ? 24 : 12;
      tokenMatched = true;
    }
    const tagMatch = tokenMatchStrength(token, tagWords);
    if (tagMatch > 0) {
      score += tagMatch === 2 ? 20 : 10;
      tokenMatched = true;
    }
    if (!tokenMatched && tokenMatchStrength(token, descWords) > 0) {
      score += 10;
      tokenMatched = true;
    }
    if (tokenMatched) {
      matchedTokenCount += 1;
    }
  }

  if (matchedTokenCount === 0) return 0;

  // Strong boost when every search word matches so complete matches rank first
  if (matchedTokenCount === tokens.length) {
    score += 75;
  } else {
    score += matchedTokenCount * 8;
  }

  // Slight quality tie-breaker
  score += product.rating;
  return score;
}

export function filterAndSortProducts(
  products: Product[],
  options: {
    filters: ProductFilterState;
    searchQuery: string;
    sort: ProductSortOption;
  },
): Product[] {
  const query = options.searchQuery.trim();

  const baseFiltered = products.filter((product) => {
    if (
      options.filters.brands.length > 0 &&
      !options.filters.brands.includes(product.brand)
    ) {
      return false;
    }
    if (
      options.filters.availability.length > 0 &&
      !options.filters.availability.includes(product.stockStatus)
    ) {
      return false;
    }
    return true;
  });

  if (query.length > 0) {
    const scored = baseFiltered
      .map((product) => ({
        product,
        score: scoreProductMatch(product, query),
      }))
      .filter((entry) => entry.score > 0);

    // If any entries have strong multi-token / exact scores (>= 75), keep close top matches ahead
    scored.sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return b.product.rating - a.product.rating;
    });

    if (options.sort === 'relevance') {
      return scored.map((entry) => entry.product);
    }

    const matched = scored.map((entry) => entry.product);
    return sortProducts(matched, options.sort);
  }

  return sortProducts(baseFiltered, options.sort);
}

function sortProducts(
  products: Product[],
  sort: ProductSortOption,
): Product[] {
  const sorted = [...products];
  switch (sort) {
    case 'name-asc':
      sorted.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case 'rating':
      sorted.sort((a, b) => b.rating - a.rating);
      break;
    case 'relevance':
    case 'newest':
    default:
      sorted.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      );
      break;
  }
  return sorted;
}
