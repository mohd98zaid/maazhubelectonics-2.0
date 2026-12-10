import baseProductsData from '@/data/products.json';
import { getBrandSlug } from '@/lib/seo/slug';
import type { FaqEntry } from '@/lib/seo/structuredData';
import type { Product } from '@/types/store';

export interface EligibleBrandPageData {
  slug: string;
  name: string;
  titleHeadline: string;
  titleHeadlineAr: string;
  intro: string;
  introAr: string;
  warrantyNote: string;
  warrantyNoteAr: string;
  keywords: string[];
  faqs: FaqEntry[];
  faqsAr: FaqEntry[];
}

const BRAND_INTROS: Record<string, { en: string; ar: string }> = {
  Sony: {
    en: 'Full-frame mirrorless bodies, Alpha video hybrids, and G Master telephoto optics inspected for Dubai creators and GCC production houses.',
    ar: 'كاميرات سوني ميرورليس ذات الإطار الكامل وعدسات G Master المفحوصة لصناع المحتوى وشركات الإنتاج في دبي والخليج.',
  },
  DJI: {
    en: 'Stabilized pocket cameras, waterproof action bundles, and wireless microphones sourced and checked in Dubai for UAE & GCC creators.',
    ar: 'كاميرات DJI المثبتة وكاميرات الحركة والميكروفونات اللاسلكية المفحوصة في دبي لعملاء الإمارات والخليج.',
  },
  Canon: {
    en: 'Creator mirrorless kits, compact PowerShot vlog cameras, and Canon L-series telephoto optics available on quote in the UAE.',
    ar: 'كاميرات كانون ميرورليس وكاميرات PowerShot وعدسات L الاحترافية المتوفرة للاستفسار في الإمارات.',
  },
  SIGMA: {
    en: 'Art and Contemporary F2.8 zooms engineered for Sony E-Mount creators seeking optical sharpness across commercial shoots.',
    ar: 'عدسات SIGMA Art وContemporary بفتحة F2.8 لكاميرات سوني E-Mount بجودة بصرية عالية.',
  },
  Nikon: {
    en: 'Mirrorless Z-series camera bodies and NIKKOR telephoto zoom lenses verified at our Deira, Dubai trading office.',
    ar: 'كاميرات نيكون Z وعدسات NIKKOR التيليفوتو المفحوصة في مكتبنا بديرة دبي.',
  },
  FUJIFILM: {
    en: 'Hybrid Instax instant cameras and genuine mini film packs verified in Deira, Dubai with fast UAE courier and GCC WhatsApp quoting.',
    ar: 'كاميرات FUJIFILM Instax الفورية وأفلام التصوير الأصلية في دبي والإمارات ودول الخليج.',
  },
  Insta360: {
    en: 'Dual-lens 8K 360 cameras and modular creator bundles verified in Dubai for immersive filming, virtual tours, and UAE/GCC shipping.',
    ar: 'كاميرات Insta360 للتصوير بزاوية 360 درجة والمشاريع الإبداعية والجولات الافتراضية.',
  },
  Tamron: {
    en: 'Fast F2.8 E-Mount zoom lenses offering compact portability and crisp optical performance for UAE photographers and studios.',
    ar: 'عدسات تامرون F2.8 المدمجة لكاميرات سوني بأداء بصري متميز في الإمارات.',
  },
  GoPro: {
    en: '8K 360 action cameras and genuine mounting accessories checked in Deira, Dubai for outdoor, marine, and desert shoots across the GCC.',
    ar: 'كاميرات GoPro بدقة 8K وإكسسوارات التثبيت للتصوير الخارجي والرياضات في الخليج.',
  },
  RODE: {
    en: 'On-camera shotgun microphones and windshield shock-mount kits inspected in Dubai for UAE filmmakers, news crews, and studio creators.',
    ar: 'ميكروفونات RODE الاحترافية وأنظمة عزل الرياح لصناع الأفلام والمراسلين.',
  },
};

const baseProducts = baseProductsData as Product[];

/**
 * Only brands backed by at least 1 published product are eligible for dedicated
 * indexable /brands/<slug> landing pages (prevents thin/empty doorway pages).
 */
export function getEligibleBrands(
  catalogProducts: Product[] = baseProducts,
): EligibleBrandPageData[] {
  const grouped = new Map<string, Product[]>();
  for (const item of catalogProducts) {
    if (item.published === false) continue;
    const list = grouped.get(item.brand) ?? [];
    list.push(item);
    grouped.set(item.brand, list);
  }

  return Array.from(grouped.entries()).map(([brandName, items]) => {
    const slug = getBrandSlug(brandName);
    const categories = Array.from(new Set(items.map((i) => i.category))).join(', ');
    const custom = BRAND_INTROS[brandName];
    const hasWarranty = items.some((i) => Boolean(i.warranty));

    return {
      slug,
      name: brandName,
      titleHeadline: `${brandName} Equipment in Dubai & UAE`,
      titleHeadlineAr: `معدات ${brandName} في دبي والإمارات والخليج`,
      intro:
        custom?.en ??
        `${brandName} ${categories.toLowerCase()} hardware verified in Deira, Dubai (Est. 2013) with UAE same-day courier and GCC delivery on WhatsApp quote.`,
      introAr:
        custom?.ar ??
        `منتجات ${brandName} (${categories}) متوفرة عبر شركة معاذ هاب لتجارة الإلكترونيات في دبي والإمارات ودول الخليج بالتسعير عند الطلب.`,
      warrantyNote: hasWarranty
        ? `Selected ${brandName} listings include manufacturer or seller warranty as confirmed per SKU during quotation.`
        : `Condition, included accessories, and warranty coverage for ${brandName} units are verified per SKU before dispatch.`,
      warrantyNoteAr:
        `يتم تأكيد حالة الضمان والملحقات لكل منتج من ${brandName} مباشرة عند التسعير وقبل الشحن.`,
      keywords: [
        `${brandName} Dubai`,
        `${brandName} UAE`,
        `${brandName} supplier UAE`,
        `${brandName} price UAE`,
        `${brandName} GCC`,
      ],
      faqs: [
        {
          question: `How can I check ${brandName} availability and UAE pricing?`,
          answer: `Message our trading desk on WhatsApp (+971 55 634 7555) or call (04) 553 8510 with your required ${brandName} model and quantity for a current UAE & GCC quotation.`,
        },
        {
          question: `Can Maaz Hub source unlisted ${brandName} models on demand?`,
          answer: `Yes. Through our Product on demand desk in Deira, Dubai, you can request sourcing checks for unlisted ${brandName} models and accessories across the UAE & GCC.`,
        },
      ],
      faqsAr: [
        {
          question: `كيف أتحقق من توفر وأسعار منتجات ${brandName} في الإمارات؟`,
          answer: `تواصل مع مكتب المبيعات عبر واتساب (+971 55 634 7555) أو اتصل على (04) 553 8510 مع اسم موديل ${brandName} والكمية للحصول على تسعير فوري للإمارات والخليج.`,
        },
        {
          question: `هل يمكن توفير موديلات ${brandName} غير المدرجة حسب الطلب؟`,
          answer: `نعم، من خلال خدمة توفير حسب الطلب في مكتبنا بديرة دبي يمكنك طلب التحقق من أي موديل أو ملحق من ${brandName} للشحن داخل الإمارات والخليج.`,
        },
      ],
    };
  });
}

export function getEligibleBrandBySlug(
  slug: string,
  catalogProducts: Product[] = baseProducts,
): EligibleBrandPageData | undefined {
  return getEligibleBrands(catalogProducts).find((b) => b.slug === slug);
}
