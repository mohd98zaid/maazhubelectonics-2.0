import type { FaqEntry } from '@/lib/seo/structuredData';

export interface BuyingGuideArticle {
  slug: string;
  title: string;
  titleAr: string;
  excerpt: string;
  excerptAr: string;
  categoryLabel: string;
  categoryLabelAr: string;
  datePublished: string;
  dateModified: string;
  keywords: string[];
  sections: Array<{
    heading: string;
    headingAr: string;
    body: string;
    bodyAr: string;
  }>;
  relatedProductSlugs: string[];
  relatedBrandSlugs: string[];
  faqs: FaqEntry[];
  faqsAr: FaqEntry[];
}

export const BUYING_GUIDES: readonly BuyingGuideArticle[] = [
  {
    slug: 'best-mirrorless-cameras-uae',
    title: 'Best Mirrorless Cameras in UAE & Dubai (Creator & Studio Guide)',
    titleAr: 'أفضل كاميرات الميرورليس في دبي والإمارات (دليل الشراء)',
    excerpt:
      'Compare verified full-frame and APS-C mirrorless options available in Dubai, including Sony Alpha 7 IV, Canon EOS R50 V, and Nikon Z6 III.',
    excerptAr:
      'مقارنة عملية بين كاميرات الميرورليس المتوفرة في دبي مثل Sony Alpha 7 IV وCanon EOS R50 V وNikon Z6 III.',
    categoryLabel: 'Cameras Buying Guide',
    categoryLabelAr: 'دليل الكاميرات',
    datePublished: '2026-12-08',
    dateModified: '2026-12-08',
    keywords: [
      'best mirrorless cameras uae',
      'mirrorless camera dubai price',
      'sony a7 iv dubai',
    ],
    sections: [
      {
        heading: '1. All-Round Full-Frame Hybrid: Sony Alpha 7 IV',
        headingAr: '1. الكاميرا الشاملة بالإطار الكامل: Sony Alpha 7 IV',
        body:
          'With its 33 MP full-frame Exmor R sensor, 5-axis in-body stabilization, and 4K 60p capture, the Sony Alpha 7 IV remains a core choice for commercial photographers and hybrid studios across the UAE.',
        bodyAr:
          'تجمع كاميرا Sony Alpha 7 IV بين مستشعر 33 ميجابكسل كامل الإطار وتثبيت خماسي المحاور وتصوير 4K 60p لتناسب المصورين المحترفين والاستوديوهات.',
      },
      {
        heading: '2. High-Speed Hybrid Body: Nikon Z6 III',
        headingAr: '2. الأداء السريع: Nikon Z6 III',
        body:
          'Designed with 24.5 MP partially stacked CMOS architecture and deep 6K internal RAW capture capabilities, the Nikon Z6 III fits fast-paced events and studio video rigs.',
        bodyAr:
          'تأتي Nikon Z6 III بمستشعر سريع 24.5 ميجابكسل ودعم تصوير الفيديو العالي الدقة لتغطية الفعاليات والتصوير التجاري.',
      },
      {
        heading: '3. Compact Video Kit: Canon EOS R50 V with RF-S 14-30mm',
        headingAr: '3. كاميرا الفيديو المدمجة: Canon EOS R50 V',
        body:
          'Paired with the motorized RF-S 14-30mm F4-6.3 IS STM PZ kit lens, the Canon EOS R50 V gives UAE vloggers and social teams wide framing out of the box.',
        bodyAr:
          'تقدم Canon EOS R50 V مع عدسة RF-S 14-30mm مرونة فورية لتصوير الفلوق والمحتوى الرقمي.',
      },
    ],
    relatedProductSlugs: [
      'sony-alpha-7-iv',
      'nikon-z6-iii-mirrorless-camera-body',
      'canon-eos-r50-v',
    ],
    relatedBrandSlugs: ['sony', 'nikon', 'canon'],
    faqs: [
      {
        question: 'How do I request a current quote on these mirrorless cameras in UAE?',
        answer:
          'Select any camera listing and click Request Quote on WhatsApp (+971 55 634 7555) to confirm Dubai stock status and pricing.',
      },
    ],
    faqsAr: [
      {
        question: 'كيف أطلب عرض سعر حالي لكاميرات الميرورليس في الإمارات؟',
        answer:
          'اختر أي كاميرا واضغط على اطلب السعر عبر واتساب (+971 55 634 7555) لتأكيد التوفر في دبي والسعر الحالي.',
      },
    ],
  },
  {
    slug: 'sony-vs-canon-mirrorless-cameras-dubai',
    title: 'Sony vs Canon Mirrorless Cameras in Dubai: How to Choose',
    titleAr: 'سوني أم كانون في دبي: كيف تختار كاميرا الميرورليس المناسبة؟',
    excerpt:
      'Key workflow differences between Sony E-Mount and Canon RF/PowerShot gear when buying or upgrading in the UAE.',
    excerptAr:
      'الفروقات العملية بين منظومة سوني E-Mount ومنظومة كانون لقرار الشراء الصحيح في الإمارات.',
    categoryLabel: 'Brand Comparison',
    categoryLabelAr: 'مقارنة العلامات',
    datePublished: '2026-12-08',
    dateModified: '2026-12-08',
    keywords: ['sony vs canon uae', 'sony e mount vs canon rf dubai'],
    sections: [
      {
        heading: 'Lens Ecosystem Flexibility (E-Mount vs RF-S)',
        headingAr: 'تنوع العدسات والتوافق',
        body:
          'Sony E-Mount benefits from extensive third-party F2.8 glass (SIGMA Art 24-70mm II, SIGMA 18-50mm, Tamron 28-75mm G2) alongside G Master telephotos. Canon delivers compact creator kits such as the EOS R50 V and PowerShot G7 X Mark III.',
        bodyAr:
          'تتميز سوني بتوفر عدسات طرف ثالث احترافية من سيجما وتامرون بجانب عدسات GM، بينما توفر كانون خيارات مدمجة سريعة الاستخدام لصناع المحتوى.',
      },
      {
        heading: 'Local Dubai Availability & On-Demand Sourcing',
        headingAr: 'التوفر في دبي والطلب الخاص',
        body:
          'Both systems can be checked through Maaz Hub Deira, with unlisted lenses or bodies quoted on demand within 24 hours.',
        bodyAr:
          'يمكن التحقق من توفر الموديلات أو طلب عدسات إضافية خلال 24 ساعة عبر مكتب معاذ هاب في ديرة.',
      },
    ],
    relatedProductSlugs: [
      'sony-alpha-7-iv',
      'canon-eos-r50-v',
      'sigma-24-70mm-f2-8-dg-dn-ii-art',
      'canon-powershot-g7-x-mark-iii',
    ],
    relatedBrandSlugs: ['sony', 'canon', 'sigma'],
    faqs: [
      {
        question: 'Which brand has wider third-party F2.8 lens choices in your catalog?',
        answer:
          'Our current lens catalog includes E-Mount zoom options from SIGMA, Tamron, and Sony alongside Canon EF and Nikon telephotos.',
      },
    ],
    faqsAr: [
      {
        question: 'أي علامة توفر خيارات أوسع لعدسات F2.8 في الكتالوج؟',
        answer:
          'يتضمن الكتالوج عدسات زوم E-Mount من SIGMA وTamron وSony بالإضافة إلى عدسات التقريب من Canon EF وNikon.',
      },
    ],
  },
  {
    slug: 'dji-osmo-pocket-4-vs-action-cameras-dubai',
    title: 'DJI Osmo Pocket 4 vs Action & 360 Cameras for UAE Creators',
    titleAr: 'مقارنة DJI Osmo Pocket 4 مع كاميرات الأكشن و360 في الإمارات',
    excerpt:
      'Choosing between a 1-inch mechanical gimbal pocket camera, waterproof action cams, and dual-lens 8K 360 cameras.',
    excerptAr:
      'كيف تختار بين كاميرا جيب بمثبت ميكانيكي 3 محاور أو كاميرا أكشن مقاومة للماء أو كاميرا 360 درجة.',
    categoryLabel: 'Creator Gear Guide',
    categoryLabelAr: 'دليل صناع المحتوى',
    datePublished: '2026-12-08',
    dateModified: '2026-12-08',
    keywords: ['dji osmo pocket 4 uae', 'insta360 x6 vs osmo action 6 dubai'],
    sections: [
      {
        heading: 'When Mechanical 3-Axis Gimbal Beats Electronic Stabilization',
        headingAr: 'متى يتفوق المثبت الميكانيكي 3 محاور؟',
        body:
          'For indoor walk-and-talks, night street shoots in Dubai, and crisp 1-inch low-light capture, DJI Osmo Pocket 4 Creator Combo preserves sharper motion without cropping sensor area.',
        bodyAr:
          'في التصوير الليلي واللقطات الداخلية، يحافظ المثبت الميكانيكي مع مستشعر 1 إنش في Osmo Pocket 4 على وضوح أعلى.',
      },
      {
        heading: 'When Rugged Waterproof Action or 8K 360 Wins',
        headingAr: 'متى تختار كاميرا الأكشن أو 360؟',
        body:
          'For beach sports, helmets, dune buggies, or invisible-stick 360 reframing, choose DJI Osmo Action 6 Adventure Combo, Insta360 X6, or GoPro Max2.',
        bodyAr:
          'للأنشطة البحرية والصحراوية وتعديل الزوايا بعد التصوير، تناسبك كاميرات الأكشن أو 360 المقاومة للماء.',
      },
    ],
    relatedProductSlugs: [
      'dji-osmo-pocket-4-creator-combo',
      'dji-osmo-action-6-adventure-combo',
      'insta360-x6-360-camera-essentials-bundle',
      'gopro-max2-true-8k-360-camera',
    ],
    relatedBrandSlugs: ['dji', 'insta360', 'gopro'],
    faqs: [
      {
        question: 'Does the DJI Osmo Pocket 4 Creator Combo include wireless audio?',
        answer:
          'Yes, our listed Creator Combo includes 107GB built-in storage, Mic 3 Transmitter, and Osmo Mini Tripod.',
      },
    ],
    faqsAr: [
      {
        question: 'هل تتضمن باقة DJI Osmo Pocket 4 Creator Combo ميكروفوناً لاسلكياً؟',
        answer:
          'نعم، تتضمن الباقة ذاكرة داخلية 107 جيجابايت وجهاز إرسال Mic 3 وحامل ثلاثي صغير.',
      },
    ],
  },
  {
    slug: 'best-lenses-for-sony-e-mount-uae',
    title: 'Best Lenses for Sony E-Mount Creators in UAE (Zoom & Telephoto)',
    titleAr: 'أفضل عدسات سوني E-Mount المتوفرة في الإمارات',
    excerpt:
      'Compare SIGMA 24-70mm Art II, Tamron 28-75mm G2, SIGMA 18-50mm, and Sony FE 70-200mm F2.8 GM for UAE photography.',
    excerptAr:
      'تعرف على أبرز عدسات سوني E-Mount من سيجما وتامرون وسوني G Master لتغطية التصوير التجاري والفعاليات.',
    categoryLabel: 'Lenses Buying Guide',
    categoryLabelAr: 'دليل العدسات',
    datePublished: '2026-12-08',
    dateModified: '2026-12-08',
    keywords: ['best sony e mount lenses uae', 'sigma 24-70 art ii dubai'],
    sections: [
      {
        heading: 'Flagship Standard Zoom vs Lightweight Travel Zoom',
        headingAr: 'عدسات الزوم القياسية',
        body:
          'SIGMA 24-70mm F2.8 DG DN II Art offers wide 24mm start and Art-series optical resolution, while Tamron A063S 28-75mm F/2.8 VXD G2 cuts weight for long event days.',
        bodyAr:
          'توفر عدسة سيجما 24-70mm دقة عالية بداية من 24 مم، بينما تقدم تامرون 28-75mm G2 وزناً أخف للتصوير الطويل.',
      },
      {
        heading: 'Extending Reach to 70-200mm GM',
        headingAr: 'عدسات التقريب 70-200mm GM',
        body:
          'Add the Sony FE 70-200mm F2.8 GM (SEL70200GM) for compressed portraits, weddings, and stage events across Dubai and Abu Dhabi.',
        bodyAr:
          'عدسة Sony FE 70-200mm F2.8 GM مثالية لتصوير البورتريه والحفلات والفعاليات الرياضية.',
      },
    ],
    relatedProductSlugs: [
      'sigma-24-70mm-f2-8-dg-dn-ii-art',
      'tamron-28-75mm-f2-8-di-iii-vxd-g2-sony-e',
      'sigma-18-50mm-f2-8-dc-dn-contemporary-sony-e',
      'sony-fe-70-200mm-f2-8-gm-g-master-sel70200gm',
    ],
    relatedBrandSlugs: ['sigma', 'tamron', 'sony'],
    faqs: [
      {
        question: 'Can Maaz Hub inspect lens elements and autofocus before shipping?',
        answer:
          'Yes. Every lens goes through optical clarity and autofocus inspection at our Deira, Dubai trading desk prior to dispatch.',
      },
    ],
    faqsAr: [
      {
        question: 'هل يفحص معاذ هاب العناصر البصرية والتركيز التلقائي قبل الشحن؟',
        answer:
          'نعم، تمر كل عدسة بفحص نقاء الزجاج وسرعة التركيز التلقائي في مكتبنا بديرة دبي قبل الشحن.',
      },
    ],
  },
  {
    slug: 'how-camera-procurement-works-dubai-uae',
    title: 'How Camera & Studio Equipment Procurement Works in Dubai & GCC',
    titleAr: 'آلية طلب وتوريد معدات التصوير في دبي والإمارات والخليج',
    excerpt:
      'Step-by-step guide to Price on request quoting, Product on demand sourcing, and UAE/GCC dispatch from Deira, Dubai.',
    excerptAr:
      'شرح عملي لخطوات التسعير عند الطلب وتوفير الموديلات الخاصة والشحن من دبي إلى الإمارات ودول الخليج.',
    categoryLabel: 'UAE & GCC Logistics',
    categoryLabelAr: 'التوريد والشحن',
    datePublished: '2026-12-08',
    dateModified: '2026-12-08',
    keywords: ['camera supplier dubai wholesale', 'product on demand electronics uae'],
    sections: [
      {
        heading: '1. Submit Model & Quantity via WhatsApp or Email',
        headingAr: '1. إرسال الموديل والكمية عبر واتساب أو البريد',
        body:
          'Share exact model names, mounts, and delivery city via WhatsApp (+971 55 634 7555), phone (04) 553 8510, or info@maazhubelectronics.com.',
        bodyAr:
          'أرسل أسماء الموديلات والكميات ومدينة التسليم عبر واتساب (+971 55 634 7555) أو الهاتف (04) 553 8510 أو البريد info@maazhubelectronics.com.',
      },
      {
        heading: '2. Serial Verification & Dispatch Timing',
        headingAr: '2. التحقق من السيريال والشحن',
        body:
          'Our Deira team verifies unit condition and serial details, sends quotation terms, and dispatches inside UAE or across KSA, Qatar, Kuwait, Oman, and Bahrain.',
        bodyAr:
          'يقوم فريقنا في ديرة بمراجعة الجهاز والأرقام التسلسلية وإرسال العرض النهائي قبل الشحن داخل الإمارات والخليج.',
      },
      {
        heading: '3. Trading Hours, Pickup & 7-Day Verification',
        headingAr: '3. ساعات العمل والاستلام وفحص 7 أيام',
        body:
          'Our office at Al Ain Ahlia Insurance Building, Office 403, Deira, Dubai operates Monday to Saturday, 10:00 AM to 8:00 PM UAE Time, supporting direct courier dispatch and our 7-day inspection policy.',
        bodyAr:
          'يعمل مكتبنا في مبنى العين الأهلية للتأمين، مكتب 403، ديرة دبي من الاثنين إلى السبت (10 صباحاً حتى 8 مساءً بتوقيت الإمارات) مع فترة فحص 7 أيام.',
      },
    ],
    relatedProductSlugs: ['sony-alpha-7-iv', 'dji-mic-mini-dmmt01'],
    relatedBrandSlugs: ['sony', 'dji', 'canon'],
    faqs: [
      {
        question: 'Is there a minimum order quantity?',
        answer:
          'No. Both single creator units and multi-unit studio orders are quoted transparently on request.',
      },
    ],
    faqsAr: [
      {
        question: 'هل يوجد حد أدنى للطلب؟',
        answer:
          'لا، يتم تسعير الطلبات الفردية وطلبات الاستوديوهات المتعددة بشفافية عند الطلب.',
      },
    ],
  },
  {
    slug: 'camera-warranty-inspection-guide-uae',
    title: 'Camera Warranty & Serial Verification Guide in UAE',
    titleAr: 'دليل فحص الأرقام التسلسلية والضمان للكاميرات في الإمارات',
    excerpt:
      'Understand warranty checks, 7-day inspection coverage, and serial confirmation when sourcing imaging gear in Dubai.',
    excerptAr:
      'ما الذي يجب التأكد منه بخصوص الضمان وفحص الـ 7 أيام وتأكيد الأرقام التسلسلية عند شراء معدات التصوير في دبي.',
    categoryLabel: 'Buyer Protection',
    categoryLabelAr: 'الضمان والفحص',
    datePublished: '2026-12-08',
    dateModified: '2026-12-08',
    keywords: ['camera warranty uae', 'camera inspection dubai'],
    sections: [
      {
        heading: 'Warranty Coverage Confirmed Per SKU',
        headingAr: 'تأكيد الضمان لكل منتج',
        body:
          'Different camera kits carry either manufacturer warranty or seller-backed warranty (clearly printed on verified listings such as DJI Osmo Pocket 4 or Sony Alpha 7 IV). Confirm warranty details on your written quotation.',
        bodyAr:
          'تختلف تغطية الضمان حسب الموديل ويتم تأكيدها كتابياً في عرض السعر قبل الشحن.',
      },
      {
        heading: '7-Day Inspection & Return Window',
        headingAr: 'فترة الفحص لمدة 7 أيام',
        body:
          'All consignments include a 7-day verification window upon arrival for matching serial numbers, original packaging, and physical condition.',
        bodyAr:
          'تخضع الطلبات لفترة فحص 7 أيام من الاستلام للتأكد من مطابقة السيريال والمواصفات.',
      },
    ],
    relatedProductSlugs: [
      'dji-osmo-pocket-4-creator-combo',
      'sony-alpha-7-iv',
      'sigma-24-70mm-f2-8-dg-dn-ii-art',
    ],
    relatedBrandSlugs: ['dji', 'sony', 'sigma'],
    faqs: [
      {
        question: 'How long is the inspection window after delivery?',
        answer:
          '7 days from delivery per our Return Policy, provided original packaging, accessories, and matching serial numbers remain intact.',
      },
    ],
    faqsAr: [
      {
        question: 'ما مدة فترة الفحص بعد الاستلام؟',
        answer:
          '7 أيام من الاستلام وفق سياسة الإرجاع بشرط الحفاظ على التغليف الأصلي والملحقات وتطابق الرقم التسلسلي.',
      },
    ],
  },
];

export function getGuideBySlug(slug: string): BuyingGuideArticle | undefined {
  return BUYING_GUIDES.find((g) => g.slug === slug);
}
