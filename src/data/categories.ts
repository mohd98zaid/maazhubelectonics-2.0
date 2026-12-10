import type { FaqEntry } from '@/lib/seo/structuredData';
import type { Product } from '@/types/store';

export interface CategoryDefinition {
  slug: string;
  name: string;
  nameAr: string;
  headline: string;
  headlineAr: string;
  description: string;
  descriptionAr: string;
  buyingGuide: string;
  buyingGuideAr: string;
  keywords: string[];
  matcher: (product: Product) => boolean;
  faqs: FaqEntry[];
  faqsAr: FaqEntry[];
}

function matchesAny(product: Product, keywords: string[]): boolean {
  const hay = `${product.name} ${product.shortSpecs} ${product.description} ${product.category}`.toLowerCase();
  return keywords.some((kw) => hay.includes(kw));
}

export const CATEGORY_DEFINITIONS: readonly CategoryDefinition[] = [
  {
    slug: 'cameras',
    name: 'Cameras',
    nameAr: 'الكاميرات',
    headline: 'Cameras in Dubai & UAE',
    headlineAr: 'الكاميرات في دبي والإمارات والخليج',
    description:
      'Mirrorless bodies, creator vlogging kits, 360 action cameras, and compact digital cameras inspected in Dubai for UAE and GCC buyers.',
    descriptionAr:
      'كاميرات ميرورليس وكاميرات الفلوق والأكشن و360 درجة المفحوصة في دبي للمشترين في الإمارات ودول الخليج.',
    buyingGuide:
      'Before choosing a camera body in Dubai, match your workflow between full-frame 4K hybrid bodies (Sony Alpha 7 IV, Nikon Z6 III), compact RF-S creator kits (Canon EOS R50 V, PowerShot G7 X Mark III), or stabilized pocket/action rigs (DJI Osmo Pocket 4, Insta360 X6, GoPro Max2). Message our Deira desk for unit availability and serial verification.',
    buyingGuideAr:
      'قبل اختيار الكاميرا المناسبة، قارن بين الكاميرات الاحترافية ذات الإطار الكامل وكاميرات الفلوق أو التصوير الحركي، وتواصل مع مكتبنا في ديرة عبر واتساب للتحقق من التوفر والتسعير عند الطلب.',
    keywords: ['cameras', 'camera supplier dubai', 'cameras uae', 'mirrorless dubai'],
    matcher: (p) => p.category === 'Cameras',
    faqs: [
      {
        question: 'How do I check camera pricing and stock in Dubai?',
        answer:
          'All cameras are quoted on a Price on request basis. Tap Request Quote on WhatsApp (+971 55 634 7555) or call our Deira office on (04) 553 8510 for real-time UAE stock availability.',
      },
      {
        question: 'Do you offer inspection and UAE/GCC shipping for cameras?',
        answer:
          'Yes. Every stocked camera undergoes functional and serial verification at our Deira, Dubai trading desk prior to Dubai courier dispatch or insured GCC shipping.',
      },
    ],
    faqsAr: [
      {
        question: 'كيف أتحقق من أسعار الكاميرات وتوفرها في دبي؟',
        answer:
          'جميع الكاميرات بنظام السعر عند الطلب. اضغط على طلب السعر عبر واتساب (+971 55 634 7555) أو اتصل بمكتبنا في ديرة على (04) 553 8510.',
      },
      {
        question: 'هل يتوفر فحص وشحن للكاميرات داخل الإمارات والخليج؟',
        answer:
          'نعم، تخضع كل كاميرا للفحص الوظيفي والتحقق من الرقم التسلسلي في مكتب ديرة قبل التوصيل داخل دبي أو الشحن لدول الخليج.',
      },
    ],
  },
  {
    slug: 'lenses',
    name: 'Camera Lenses',
    nameAr: 'عدسات الكاميرات',
    headline: 'Camera Lenses in Dubai & UAE',
    headlineAr: 'عدسات التصوير في دبي والإمارات',
    description:
      'Art, G Master, Contemporary, and telephoto zoom lenses for Sony E-Mount, Canon EF, and Nikon F/Z creators across the UAE and GCC.',
    descriptionAr:
      'عدسات الزوم والتقريب الاحترافية لتركيبات سوني وكانون ونيكون مع فحص بصري في دبي وشحن لدول الخليج.',
    buyingGuide:
      'Match lens mount and focal range directly to your camera system: F2.8 constant-aperture 24-70mm and 18-50mm zooms excel for events and commercial shoots, while 70-200mm GM and 100-400mm / 80-400mm telephotos cover sports and wildlife across UAE desert environments.',
    buyingGuideAr:
      'اختر العدسة المتوافقة مع كاميرات سوني E-Mount أو كانون أو نيكون حسب البعد البؤري وفتحة العدسة الثابتة F2.8 لتصوير الفعاليات والطبيعة.',
    keywords: ['camera lenses dubai', 'sony e mount lens uae', 'sigma art lens dubai'],
    matcher: (p) => p.category === 'Lenses',
    faqs: [
      {
        question: 'How are camera lenses inspected before dispatch?',
        answer:
          'Our technical team checks optical element clarity, aperture blade response, autofocus motor operation, and mount alignment at our Deira, Dubai office.',
      },
      {
        question: 'Can you source lenses not listed on the catalog?',
        answer:
          'Yes. Share the exact focal length and mount via Product on demand on WhatsApp for sourcing across UAE and GCC.',
      },
    ],
    faqsAr: [
      {
        question: 'كيف يتم فحص عدسات الكاميرا قبل الشحن؟',
        answer:
          'يفحص فريقنا نقاء العناصر البصرية واستجابة فتحة العدسة ومحرك التركيز التلقائي وتوافق التثبيت في مكتبنا بديرة دبي.',
      },
      {
        question: 'هل يمكنكم توفير عدسات غير موجودة في الكتالوج؟',
        answer:
          'نعم، أرسل البعد البؤري والماونت المطلوب عبر خدمة توفير حسب الطلب على واتساب.',
      },
    ],
  },
  {
    slug: 'gaming',
    name: 'Gaming Consoles, Controllers & Monitors',
    nameAr: 'أجهزة ووحدات الألعاب',
    headline: 'Gaming Hardware in Dubai & UAE',
    headlineAr: 'أجهزة وإكسسوارات الألعاب في دبي والإمارات',
    description:
      'Pro wireless controllers, PlayStation titles, and portable HD gaming monitors stocked in Dubai for UAE and GCC gamers.',
    descriptionAr:
      'وحدات تحكم احترافية وألعاب بلايستيشن وشاشات ألعاب محمولة متوفرة عبر مكتبنا في دبي مع توصيل للإمارات والخليج.',
    buyingGuide:
      'Explore genuine gaming hardware including Xbox Elite Wireless Controller Series 2, portable 19-inch HD LED gaming monitors for travel setups, and PlayStation 4 international editions, with WhatsApp quoting for single units or studio orders.',
    buyingGuideAr:
      'استعرض وحدات التحكم الاحترافية وشاشات الألعاب المحمولة مع خدمة التسعير المباشر عبر واتساب والتوصيل داخل الإمارات ودول الخليج.',
    keywords: ['gaming hardware dubai', 'xbox elite controller uae', 'ps4 games dubai'],
    matcher: (p) =>
      p.category === 'Games' ||
      p.category === 'Consoles' ||
      matchesAny(p, ['xbox', 'gaming', 'controller', 'spider-man']),
    faqs: [
      {
        question: 'Can I request gaming consoles on demand if not shown here?',
        answer:
          'Yes. Use Product on demand on WhatsApp (+971 55 634 7555) to request current PlayStation, Xbox, or handheld availability in Dubai.',
      },
    ],
    faqsAr: [
      {
        question: 'هل يمكن طلب أجهزة ألعاب غير معروضة حالياً حسب الطلب؟',
        answer:
          'نعم، استخدم خدمة توفير حسب الطلب عبر واتساب (+971 55 634 7555) للاستفسار عن توفر أجهزة PlayStation وXbox والأجهزة المحمولة.',
      },
    ],
  },
  {
    slug: 'accessories',
    name: 'Camera & Studio Accessories',
    nameAr: 'إكسسوارات الكاميرات والاستوديو',
    headline: 'Microphones, Gimbals & Storage in UAE',
    headlineAr: 'الميكروفونات والمثبتات والتخزين في الإمارات',
    description:
      'Wireless microphones, digital audio recorders, motorized gimbals, rugged external drives, instant film, and action mounts.',
    descriptionAr:
      'ميكروفونات لاسلكية ومسجلات صوتية ومثبتات تصوير وأقراص تخزين وإكسسوارات أصلية في دبي والإمارات.',
    buyingGuide:
      'Pair your camera setup with dependable audio capture (DJI Mic Mini, RODE shotgun mic, ZOOM recorder), 3-axis stabilization (Zhiyun WEEBILL-2), rugged Transcend USB 3.1 drives, or Instax instant film packs.',
    buyingGuideAr:
      'أكمل معدات التصوير لديك بميكروفونات لاسلكية واحترافية ومثبتات حركة وأقراص تخزين متينة متوفرة للطلب عبر واتساب.',
    keywords: ['camera accessories dubai', 'microphones uae', 'gimbal stabilizer dubai'],
    matcher: (p) => p.category === 'Accessories',
    faqs: [
      {
        question: 'Do accessories ship across Dubai, UAE, and GCC?',
        answer:
          'Yes. Accessories ship across all Emirates and GCC destinations on request via our Deira, Dubai trading desk.',
      },
    ],
    faqsAr: [
      {
        question: 'هل يتم شحن الإكسسوارات داخل دبي والإمارات ودول الخليج؟',
        answer:
          'نعم، يتوفر الشحن لجميع إمارات الدولة ودول الخليج عند الطلب عبر مكتبنا في ديرة دبي.',
      },
    ],
  },
  {
    slug: 'mirrorless-cameras',
    name: 'Mirrorless Cameras',
    nameAr: 'كاميرات الميرورليس',
    headline: 'Mirrorless Cameras in Dubai & UAE',
    headlineAr: 'كاميرات الميرورليس في دبي والإمارات',
    description:
      'Full-frame and APS-C mirrorless camera bodies from Sony, Canon, and Nikon available for quote across UAE and GCC.',
    descriptionAr:
      'كاميرات ميرورليس كاملة الإطار وAPS-C من سوني وكانون ونيكون للاستفسار والشحن في الإمارات والخليج.',
    buyingGuide:
      'Mirrorless systems deliver high-speed AI/eye autofocus, compact ergonomics, and 4K hybrid video recording for Dubai commercial, wedding, and content creators.',
    buyingGuideAr:
      'توفر أنظمة الميرورليس تركيزاً تلقائياً فائق السرعة وتسجيل فيديو 4K بدقة عالية للمبدعين والاستوديوهات.',
    keywords: ['mirrorless cameras dubai', 'sony alpha 7 iv uae', 'nikon z6 iii dubai'],
    matcher: (p) => matchesAny(p, ['mirrorless', 'eos r50', 'z6 iii', 'alpha 7']),
    faqs: [
      {
        question: 'Which mirrorless cameras are ready for quote?',
        answer:
          'Current listed models include Sony Alpha 7 IV, Canon EOS R50 V, and Nikon Z6 III, with additional models available via Product on demand.',
      },
    ],
    faqsAr: [
      {
        question: 'ما هي كاميرات الميرورليس الجاهزة للتسعير حالياً؟',
        answer:
          'تشمل القائمة الحالية Sony Alpha 7 IV وCanon EOS R50 V وNikon Z6 III مع إمكانية توفير موديلات أخرى حسب الطلب.',
      },
    ],
  },
  {
    slug: 'action-cameras',
    name: 'Action & Pocket Cameras',
    nameAr: 'كاميرات الأكشن والتصوير السريع',
    headline: 'Action & Pocket Cameras in UAE',
    headlineAr: 'كاميرات الأكشن والحركة في الإمارات',
    description:
      'Waterproof action cameras and gimbal-stabilized pocket vlogging cameras from DJI and GoPro, checked in Dubai with UAE & GCC WhatsApp quotes.',
    descriptionAr:
      'كاميرات الحركة المقاومة للماء وكاميرات الفلوق الجيبية المثبتة من DJI وGoPro.',
    buyingGuide:
      'Ideal for travel, desert sports, marine filming, and creator vlogs in UAE conditions where electronic or 3-axis stabilization matters most.',
    buyingGuideAr:
      'مثالية للسفر والرياضات البحرية والصحراوية وتصوير الفلوق اليومي مع ثبات بصري فائق.',
    keywords: ['action camera dubai', 'dji osmo action 6 uae', 'osmo pocket 4 dubai'],
    matcher: (p) => matchesAny(p, ['action', 'pocket 4', 'head strap']),
    faqs: [
      {
        question: 'Can bundles like Creator Combo and Adventure Combo be requested?',
        answer:
          'Yes. Ask our WhatsApp desk for DJI Osmo Pocket 4 Creator Combo or Osmo Action 6 Adventure Combo stock status.',
      },
    ],
    faqsAr: [
      {
        question: 'هل يمكن طلب باقات Creator Combo وAdventure Combo؟',
        answer:
          'نعم، تواصل مع فريق واتساب للتأكد من توفر باقات DJI Osmo Pocket 4 Creator Combo وOsmo Action 6 Adventure Combo.',
      },
    ],
  },
  {
    slug: '360-cameras',
    name: '360-Degree Cameras',
    nameAr: 'كاميرات 360 درجة',
    headline: '360-Degree 8K Cameras in Dubai & UAE',
    headlineAr: 'كاميرات 360 درجة بدقة 8K في دبي',
    description:
      '360-degree immersive 8K cameras from Insta360 and GoPro for real estate tours, motorcycle rides, and multi-angle editing.',
    descriptionAr:
      'كاميرات 360 درجة من Insta360 وGoPro لتصوير الجولات العقارية والمحتوى الإبداعي بدقة 8K.',
    buyingGuide:
      'Capture dual-lens 360 footage first and reframe dynamic 16:9 or 9:16 social angles afterward using Insta360 or GoPro software. Every stocked 360 camera and adventure bundle is verified at our Deira, Dubai trading desk before same-day UAE courier dispatch or insured GCC delivery to Saudi Arabia, Qatar, Kuwait, Oman, and Bahrain.',
    buyingGuideAr:
      'التقط المشهد كاملاً بزاوية 360 درجة ثم أعد تأطير اللقطات بمرونة للعرض العمودي أو الأفقي.',
    keywords: ['360 camera dubai', 'insta360 x6 uae', 'gopro max2 dubai'],
    matcher: (p) => matchesAny(p, ['360', 'x6', 'max2']),
    faqs: [
      {
        question: 'Do 360 bundles include selfie sticks or batteries?',
        answer:
          'Bundle contents vary by edition (e.g. Insta360 X6 Essentials Bundle). Request full kit checklist via WhatsApp before dispatch.',
      },
    ],
    faqsAr: [
      {
        question: 'هل تتضمن باقات التصوير 360 بطاريات إضافية وعصا سيلفي؟',
        answer:
          'تختلف محتويات الباقة حسب الإصدار مثل Insta360 X6 Essentials Bundle، ويمكنك طلب قائمة المحتويات الكاملة عبر واتساب قبل الشحن.',
      },
    ],
  },
  {
    slug: 'zoom-lenses',
    name: 'Zoom Lenses',
    nameAr: 'عدسات الزوم الاحترافية',
    headline: 'Standard & Telephoto Zoom Lenses in UAE',
    headlineAr: 'عدسات الزوم القياسية والتقريب في الإمارات',
    description:
      'F2.8 standard zoom lenses and long-reach telephoto zooms from SIGMA, Tamron, Sony G Master, Canon L, and Nikon NIKKOR.',
    descriptionAr:
      'عدسات الزوم الاحترافية بفتحة F2.8 وعدسات التقريب من سيجما وتامرون وسوني وكانون ونيكون.',
    buyingGuide:
      'Compare fast F2.8 24-70mm / 28-75mm standard zooms for daily hybrid production with 70-200mm and 100-400mm telephotos for sports and stage work.',
    buyingGuideAr:
      'قارن بين عدسات الزوم القياسية 24-70mm وعدسات التقريب 70-200mm و100-400mm للتصوير الرياضي والفعاليات.',
    keywords: ['zoom lenses dubai', 'sigma 24-70mm uae', 'sony 70-200 gm dubai'],
    matcher: (p) => p.category === 'Lenses' && matchesAny(p, ['mm']),
    faqs: [
      {
        question: 'Which mounts are available in your zoom lens catalog?',
        answer:
          'Stocked listings cover Sony E-Mount, Canon EF, and Nikon F/NIKKOR mounts, with additional RF/Z mounts sourced on demand.',
      },
    ],
    faqsAr: [
      {
        question: 'ما هي قواعد العدسات (Mounts) المتوفرة في عدسات الزوم؟',
        answer:
          'تغطي المنتجات المتوفرة قواعد Sony E-Mount وCanon EF وNikon F/NIKKOR مع إمكانية توفير قواعد RF وZ حسب الطلب.',
      },
    ],
  },
  {
    slug: 'microphones',
    name: 'Microphones & Audio Recorders',
    nameAr: 'الميكروفونات ومسجلات الصوت',
    headline: 'Camera Microphones & Audio Gear in UAE',
    headlineAr: 'ميكروفونات الكاميرا ومعدات الصوت في الإمارات',
    description:
      'Wireless dual-transmitter mics, on-camera shotgun microphones, shock blimps, and pocket audio recorders from DJI, RODE, and ZOOM.',
    descriptionAr:
      'ميكروفونات لاسلكية وميكروفونات كاميرا ومسجلات صوت رقمية من DJI وRODE وZOOM.',
    buyingGuide:
      'Clear dialogue drives video quality. Choose DJI Mic Mini for compact wireless interviews, RODE shotgun mics for run-and-gun DSLR/mirrorless setups, or ZOOM recorders for dedicated field audio.',
    buyingGuideAr:
      'اختر الميكروفون اللاسلكي أو الميكروفون الموجه المناسب لتصوير المقابلات وصناعة المحتوى بصوت نقي.',
    keywords: ['camera microphone dubai', 'dji mic mini uae', 'rode microphone dubai'],
    matcher: (p) => matchesAny(p, ['mic', 'microphone', 'audio', 'blimp', 'recorder']),
    faqs: [
      {
        question: 'Do you carry both wireless and shotgun camera microphones?',
        answer:
          'Yes. We stock DJI Mic Mini (2 TX + 1 RX), RODE shotgun microphones & windshields, and ZOOM portable recorders.',
      },
    ],
    faqsAr: [
      {
        question: 'هل توفرون الميكروفونات اللاسلكية والميكروفونات الموجهة؟',
        answer:
          'نعم، نوفر DJI Mic Mini (وحدتا إرسال + استقبال) وميكروفونات RODE وعوازل الرياح ومسجلات ZOOM.',
      },
    ],
  },
  {
    slug: 'gimbals-stabilizers',
    name: 'Gimbals & Stabilizers',
    nameAr: 'مثبتات الكاميرا والجيمبال',
    headline: 'Camera Gimbals & Stabilizers in UAE',
    headlineAr: 'مثبتات الكاميرا والحركة في دبي والإمارات',
    description:
      'Motorized 3-axis gimbals for mirrorless cameras and stabilized pocket rigs from Zhiyun-Tech and DJI, serial-verified in Dubai for UAE creators.',
    descriptionAr:
      'مثبتات 3 محاور للكاميرات الاحترافية من Zhiyun-Tech وDJI لثبات الفيديو السينمائي.',
    buyingGuide:
      'Check payload margin, wireless image transmission kit support, and sling grip balance before matching a motorized gimbal to a heavy F2.8 zoom lens. Confirm full accessory checklists, battery seals, and UAE & GCC courier timelines with our Deira trading team via WhatsApp or landline before dispatch.',
    buyingGuideAr:
      'تحقق من قدرة التحمل وتوافق الكاميرا والعدسة مع المثبت قبل الشراء لضمان أداء مستقر.',
    keywords: ['camera gimbal dubai', 'zhiyun weebill 2 uae', 'stabilizer dubai'],
    matcher: (p) => matchesAny(p, ['gimbal', 'weebill', 'pocket 4']),
    faqs: [
      {
        question: 'Are pro kits with wireless transmitters stocked?',
        answer:
          'Yes, including the Zhiyun-Tech WEEBILL-2 Pro Kit with image transmitter, servo focus/zoom controller, and sling grip.',
      },
    ],
    faqsAr: [
      {
        question: 'هل تتوفر أطقم الجيمبال الاحترافية مع أجهزة البث اللاسلكي؟',
        answer:
          'نعم، تشمل باقة Zhiyun-Tech WEEBILL-2 Pro الكاملة مع جهاز نقل الصورة ومحرك التركيز ومقبض الحمل.',
      },
    ],
  },
  {
    slug: 'gaming-controllers',
    name: 'Gaming Controllers & Displays',
    nameAr: 'وحدات التحكم وشاشات الألعاب',
    headline: 'Pro Gaming Controllers & Monitors Dubai',
    headlineAr: 'وحدات تحكم الألعاب الاحترافية وشاشات الألعاب في دبي',
    description:
      'Xbox Elite Wireless Controller Series 2 editions and 19-inch HD LED portable gaming monitors stocked in Dubai for UAE & GCC WhatsApp quotes.',
    descriptionAr:
      'وحدات تحكم Xbox Elite Series 2 وشاشات ألعاب HD محمولة بحجم 19 بوصة.',
    buyingGuide:
      'Precision adjustable-tension thumbsticks, rear paddles, and compact HDMI gaming displays designed for competitive players and LAN travel setups. Every controller and portable gaming screen is checked for port integrity, seal condition, and included accessories at our Deira, Dubai trading desk prior to UAE courier or GCC delivery.',
    buyingGuideAr:
      'مصممة للاعبين المحترفين مع عصي تحكم قابلة للتعديل وشاشات ألعاب عالية الدقة سهلة التنقل.',
    keywords: ['xbox elite series 2 dubai', 'gaming monitor dubai', 'gaems monitor uae'],
    matcher: (p) => matchesAny(p, ['xbox', 'controller', 'gaming led', 'gaming monitor']),
    faqs: [
      {
        question: 'Do Xbox Elite Series 2 controllers ship across GCC?',
        answer:
          'Yes, both courier delivery in UAE and insured GCC dispatch can be arranged via WhatsApp quotation.',
      },
    ],
    faqsAr: [
      {
        question: 'هل يتوفر شحن وحدات تحكم Xbox Elite Series 2 لدول الخليج؟',
        answer:
          'نعم، يتوفر التوصيل السريع في الإمارات والشحن المؤمن لدول الخليج عند طلب التسعير عبر واتساب.',
      },
    ],
  },
  {
    slug: 'storage-devices',
    name: 'Storage & Power Accessories',
    nameAr: 'وحدات التخزين والبطاريات',
    headline: 'External Drives & Camera Batteries UAE',
    headlineAr: 'أقراص التخزين المتينة والبطاريات في الإمارات',
    description:
      'Military-grade shock-resistant external drives (Transcend StoreJet), instant film packs, and lithium coin batteries.',
    descriptionAr:
      'أقراص تخزين خارجية مقاومة للصدمات من Transcend وبطاريات ليثيوم وأوراق تصوير فوري.',
    buyingGuide:
      'Protect 4K raw footage in field shoots across Dubai and the GCC with rubberized shockproof external drives.',
    buyingGuideAr:
      'حافظ على ملفات التصوير بأقراص تخزين مقاومة للصدمات وملحقات طاقة موثوقة.',
    keywords: ['transcend drive dubai', 'rugged hard drive uae', 'cr2032 panasonic uae'],
    matcher: (p) => matchesAny(p, ['transcend', 'drive', 'battery', 'film']),
    faqs: [
      {
        question: 'Are CFexpress / SD UHS-II cards available on demand?',
        answer:
          'Yes. Share exact speed class and capacity requirements with our Deira team via Product on demand.',
      },
    ],
    faqsAr: [
      {
        question: 'هل تتوفر بطاقات الذاكرة السريعة CFexpress وSD UHS-II حسب الطلب؟',
        answer:
          'نعم، أرسل فئة السرعة والسعة المطلوبة لفريقنا في ديرة عبر خدمة توفير حسب الطلب.',
      },
    ],
  },
];

export function getCategoryBySlug(slug: string): CategoryDefinition | undefined {
  return CATEGORY_DEFINITIONS.find((cat) => cat.slug === slug);
}

export function getCategoryProducts(
  category: CategoryDefinition,
  products: Product[],
): Product[] {
  return products.filter(
    (item) => item.published !== false && category.matcher(item),
  );
}
