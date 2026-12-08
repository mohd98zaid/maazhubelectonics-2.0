import type { Product, StockStatus } from '@/types/store';

export const AR_STRINGS = {
  brandName: 'معاذ هاب لتجارة الإلكترونيات ش.ذ.م.م',
  shortBrand: 'معاذ هاب',
  estLabel: 'منذ 2013',
  tagline: 'كاميرات، عدسات ومعدات ألعاب - الإمارات والخليج',
  nav: {
    home: 'الرئيسية',
    about: 'من نحن',
    brands: 'العلامات التجارية',
    categories: 'الأقسام',
    products: 'المنتجات',
    guides: 'الأدلة',
    contact: 'تواصل معنا',
    english: 'English',
  },
  labels: {
    priceOnRequest: 'السعر عند الطلب',
    productOnDemand: 'توفير حسب الطلب',
    requestQuoteWhatsapp: 'اطلب السعر عبر واتساب',
    exploreCatalog: 'تصفح المنتجات',
    allBrands: 'كل العلامات التجارية',
    allCategories: 'كل الأقسام',
    backToHome: 'العودة للرئيسية',
    brand: 'العلامة التجارية',
    category: 'القسم',
    modelNumber: 'رقم الموديل',
    availability: 'التوفر',
    warranty: 'الضمان',
    specifications: 'المواصفات الفنية',
    relatedProducts: 'منتجات ذات صلة',
    faqs: 'الأسئلة الشائعة',
    uaeGccCoverage: 'تغطية الإمارات ودول الخليج',
    deiraAddress: 'مبنى العين الأهلية للتأمين، مكتب 403، ديرة، دبي، الإمارات',
    whatsappDesk: 'مكتب المبيعات على واتساب',
    landlineDesk: 'الهاتف الأرضي',
    emailDesk: 'البريد الإلكتروني',
    whatsappLabel: 'واتساب',
    landlineLabel: 'الهاتف الأرضي',
    emailLabel: 'البريد الإلكتروني',
    copyrightPrefix: 'جميع الحقوق محفوظة',
    filters: 'التصفية',
    clearAll: 'مسح الكل',
    filterCatalog: 'تصفية الكتالوج',
    filterCatalogDesc: 'قم بتضييق النتائج حسب العلامة التجارية أو حالة التوفر.',
    quickView: 'نظرة سريعة',
    inquiryQuantity: 'الكمية المطلوبة',
    viewFullDetails: 'عرض التفاصيل الكاملة',
    demoModeTitle: 'وضع العرض التجريبي نشط',
    demoModeDesc: 'إرسال رسائل واتساب معطل في هذه المعاينة.',
    verifiedPurchase: 'مشتري موثق في الإمارات والخليج',
    sellerScore: 'تقييم البائع',
    ratingsWord: 'تقييم',
    positiveRatings: 'تقييمات إيجابية',
    customers90Days: 'عملاء آخر 90 يوماً',
    productAsDescribed: 'مطابقة المنتج للوصف',
    ratingBreakdown: 'توزيع التقييمات',
    updatedPrefix: 'تم التحديث',
    modelsAvailable: 'موديلات متوفرة',
  },
  footerGroups: [
    {
      title: 'الشركة والمواقع',
      links: [
        { label: 'من نحن', href: '/ar/about' },
        { label: 'العلامات التجارية', href: '/ar/brands' },
        { label: 'مكتب ديرة، دبي', href: '/ar/dubai' },
        { label: 'توريد الإمارات والخليج', href: '/ar/uae-gcc' },
        { label: 'عملية الجودة والفحص', href: '/ar/about#process' },
      ],
    },
    {
      title: 'الكتالوج والأدلة',
      links: [
        { label: 'كل المنتجات', href: '/ar/products' },
        { label: 'أقسام المنتجات', href: '/ar/categories' },
        { label: 'أدلة الشراء', href: '/ar/guides' },
        { label: 'توفير حسب الطلب', href: '/ar/contact?topic=product-on-demand' },
      ],
    },
    {
      title: 'الدعم والإدارة',
      links: [
        { label: 'مكتب المبيعات على واتساب', href: '/ar/contact' },
        { label: 'تواصل معنا', href: '/ar/contact' },
        { label: 'شروط الخدمة', href: '/terms' },
        { label: 'سياسة الإرجاع', href: '/returns' },
        { label: 'لوحة الإدارة', href: '/admin' },
      ],
    },
  ],
  footerBottomLinks: [
    { label: 'من نحن', href: '/ar/about' },
    { label: 'الكتالوج', href: '/ar/products' },
    { label: 'شروط الخدمة', href: '/terms' },
    { label: 'سياسة الإرجاع', href: '/returns' },
    { label: 'تواصل معنا', href: '/ar/contact' },
  ],
  stockMap: {
    'In Stock': 'متوفر في المخزون',
    'Pre Order': 'حجز مسبق',
    'Out of Stock': 'غير متوفر حالياً',
  } satisfies Record<StockStatus, string>,
  categoryMap: {
    Cameras: 'الكاميرات',
    Lenses: 'العدسات',
    Consoles: 'أجهزة الألعاب',
    Games: 'الألعاب',
    Accessories: 'الإكسسوارات',
  } as Record<string, string>,
  tagMap: {
    'Hero Featured': 'مميز في الواجهة',
    'Best Seller': 'الأكثر طلباً',
    Popular: 'شائع',
    'Art Series': 'سلسلة Art',
    'UAE Warranty': 'ضمان الإمارات',
    'New Arrival': 'وصل حديثاً',
    'Pro Gear': 'معدات احترافية',
    'Creator Audio': 'صوت لصناع المحتوى',
    'Pro Audio': 'صوت احترافي',
    'Field Audio': 'تسجيل ميداني',
    'Action Mount': 'حوامل أكشن',
    Storage: 'تخزين',
    Power: 'طاقة',
    'Gaming Gear': 'معدات ألعاب',
    'Portable Display': 'شاشة محمولة',
  } as Record<string, string>,
  warrantyMap: {
    '1 Year Official Manufacturer Warranty': 'ضمان المصنع الرسمي لمدة سنة واحدة',
    '1 Year Seller Warranty': 'ضمان البائع لمدة سنة واحدة',
    'Official GoPro UAE Warranty': 'ضمان GoPro الرسمي في الإمارات',
    'Sealed Retail Disc': 'نسخة أصلية مختومة',
    '1 Year Manufacturer Warranty': 'ضمان المصنع لمدة سنة واحدة',
    'Factory Sealed Pack': 'عبوة أصلية مختومة من المصنع',
    'Original GoPro Accessory': 'ملحق GoPro أصلي',
    'Sealed Fresh Stock': 'مخزون جديد مختوم',
  } as Record<string, string>,
  productCopyMap: {
    'mh-cam-dji-pocket4': {
      shortSpecs: 'مستشعر CMOS 1 إنش | تصوير 4K/240fps | مثبت 3 محاور | 107 جيجابايت + Mic 3',
      description:
        'كاميرا فلوق مدمجة من DJI بمثبت ميكانيكي 3 محاور ومستشعر CMOS بحجم 1 إنش وتخزين داخلي 107 جيجابايت مع ميكروفون لاسلكي Mic 3.',
    },
    'mh-cam-sony-a7iv': {
      shortSpecs: '33 ميجابكسل إطار كامل Exmor R | فيديو 4K | موديل ILCE-7M4',
      description:
        'كاميرا سوني Alpha 7 IV بإطار كامل هجينة للصور والفيديو 4K، مفحوصة ومؤكدة السيريال في مكتب ديرة دبي للعملاء في الإمارات والخليج.',
    },
    'mh-lns-sigma-2470': {
      shortSpecs: 'عدسة زوم F2.8 Art | سوني E-Mount | تركيز تلقائي سريع',
      description:
        'عدسة SIGMA 24-70mm F2.8 DG DN II Art الاحترافية لكاميرات سوني E-Mount بحدة عالية وثبات في التركيز.',
    },
    'mh-cam-insta360-x6': {
      shortSpecs: 'فيديو 8K 360 | صور 120 ميجابكسل | بطاريتان + عصا سيلفي 114 سم',
      description:
        'باقة Insta360 X6 الأساسية لتصوير 360 درجة بدقة 8K مع بطاريتين وعصا سيلفي غير مرئية بطول 114 سم.',
    },
    'mh-cam-insta360-luna': {
      shortSpecs: 'كاميرا جيب 8K بمثبت | 50 ميجابكسل | نظام عدسات Leica المزدوج',
      description:
        'كاميرا Insta360 Luna الاحترافية المدمجة بنظام عدسات Leica المزدوج وتصوير عالي الدقة لصناع المحتوى.',
    },
    'mh-cam-dji-action6': {
      shortSpecs: 'مستشعر مربع 1/1.1 إنش | فتحة f/2.0-f/4.0 | 38 ميجابكسل | 3 بطاريات',
      description:
        'مجموعة DJI Osmo Action 6 للمغامرات مع 3 بطاريات ومستشعر عالي الحساسية للتصوير الحركي والمائي.',
    },
    'mh-cam-gopro-max2': {
      shortSpecs: 'فيديو 8K 360 حقيقي | صور 29 ميجابكسل | تحكم صوتي',
      description:
        'كاميرا GoPro Max2 بزاوية 360 درجة ودقة 8K مع ضمان GoPro الرسمي في الإمارات وتثبيت احترافي.',
    },
    'mh-cam-fuji-instax-evo': {
      shortSpecs: 'لون Gentle Rose | منفذ USB-C | معاينة رقمية | أوضاع إبداعية',
      description:
        'كاميرا FUJIFILM Instax Mini EVO الفورية الهجينة مع شاشة معاينة رقمية وطباعة فورية للأفلام.',
    },
    'mh-cam-kodak-fz55': {
      shortSpecs: '16 ميجابكسل | تقريب بصري 5x | عدسة واسعة 28 مم | شاشة 2.7 إنش',
      description:
        'كاميرا Kodak PIXPRO FZ55 المدمجة سهلة الاستخدام مع زوم بصري 5x وعدسة بزاوية واسعة.',
    },
    'mh-cam-canon-g7xiii': {
      shortSpecs: '20.1 ميجابكسل | تقريب بصري 4.2x | شاشة لمس قابلة للإمالة | Wi-Fi',
      description:
        'كاميرا Canon PowerShot G7 X Mark III الشهيرة لتصوير الفلوق والبث المباشر بمستشعر 1 إنش.',
    },
    'mh-cam-canon-r50v': {
      shortSpecs: 'كاميرا فيديو APS-C | باقة عدسة زوم RF-S 14-30mm',
      description:
        'كاميرا Canon EOS R50 V المخصصة لصناع الفيديو مع عدسة RF-S 14-30mm PZ ذات الزوم السلس.',
    },
    'mh-cam-nikon-z6iii': {
      shortSpecs: 'مستشعر إطار كامل سريع | منظار إلكتروني عالي الدقة | فيديو 6K RAW',
      description:
        'كاميرا Nikon Z6 III الهجينة الاحترافية للفعاليات والاستوديوهات بدعم تصوير 6K RAW.',
    },
    'mh-lns-sigma-1850': {
      shortSpecs: 'فتحة ثابتة F2.8 | سوني E-Mount APS-C | تصميم خفيف ومضغوط',
      description:
        'عدسة SIGMA 18-50mm F2.8 DC DN Contemporary الخفيفة لكاميرات سوني E-Mount APS-C.',
    },
    'mh-lns-tamron-2875': {
      shortSpecs: 'فتحة F/2.8 VXD G2 | سوني E-Mount | محرك تركيز خطي سريع',
      description:
        'الجيل الثاني من عدسة Tamron 28-75mm F/2.8 G2 المتوازنة للتصوير اليومي والفعاليات.',
    },
    'mh-lns-sony-70200gm': {
      shortSpecs: 'عدسة تيليفوتو F2.8 G Master | مثبت Optical SteadyShot | مقاومة للعوامل الجوية',
      description:
        'عدسة Sony FE 70-200mm F2.8 GM الفائقة لتصوير البورتريه والرياضة والحفلات.',
    },
    'mh-lns-canon-100400': {
      shortSpecs: 'عدسة سوبر تيليفوتو فئة L | تثبيت 4 وقفات | طلاء Air Sphere',
      description:
        'عدسة Canon EF 100-400mm L IS II USM لتصوير الحياة البرية والرياضات بعيدة المدى.',
    },
    'mh-lns-nikon-80400': {
      shortSpecs: 'زوم تيليفوتو 5x FX | تقليل اهتزاز 4 وقفات | طلاء Nano Crystal',
      description:
        'عدسة Nikon AF-S NIKKOR 80-400mm ED VR للتقريب الفائق على كاميرات الإطار الكامل.',
    },
    'mh-gam-insomniac-spiderman': {
      shortSpecs: 'نسخة أقراص PlayStation 4 الأصلية | مغامرة وأكشن',
      description:
        'لعبة Marvel Spider-Man بنسخة PlayStation 4 الرسمية المختومة متوفرة للتوصيل في الإمارات والخليج.',
    },
    'mh-acc-dji-mic-mini': {
      shortSpecs: 'وحدتا إرسال + جهاز استقبال | علبة شحن | أسود',
      description:
        'نظام ميكروفون لاسلكي خفيف الوزن DJI Mic Mini للمقابلات وصناع المحتوى مع علبة شحن.',
    },
    'mh-acc-zhiyun-weebill2': {
      shortSpecs: 'طقم مثبت 3 محاور Pro | جهاز نقل صورة + محرك تركيز Servo',
      description:
        'مجموعة Zhiyun-Tech WEEBILL-2 Pro الشاملة مع جهاز بث الصورة اللاسلكي ومحرك التركيز.',
    },
    'mh-acc-rode-mic': {
      shortSpecs: 'ميكروفون كاميرا مدمج | حامل Rycote Lyre مانع للاهتزاز | 3.5 ملم',
      description:
        'ميكروفون RODE الاتجاهي المدمج لتحسين جودة الصوت مباشرة على الكاميرات.',
    },
    'mh-acc-rode-blimp': {
      shortSpecs: 'عزل كامل للرياح | تعليق Rycote Lyre | غطاء Dead Wombat',
      description:
        'نظام RODE Blimp لعزل الرياح والاهتزازات في التصوير الخارجي السينمائي والميداني.',
    },
    'mh-acc-zoom-recorder': {
      shortSpecs: 'مسجل صوت ستيريو محمول | أسود وفضي | للتسجيل الميداني والبودكاست',
      description:
        'مسجل الصوت المحمول ZOOM لتسجيل المقابلات والفعاليات والصوت الميداني بجودة عالية.',
    },
    'mh-acc-fuji-film20': {
      shortSpecs: '20 ورقة فورية | إطار أبيض | حساسية ISO 800',
      description:
        'عبوة أفلام FUJIFILM Instax Mini الأصلية (20 صورة) المتوافقة مع كاميرات وطابعات Instax.',
    },
    'mh-acc-gopro-headstrap': {
      shortSpecs: 'حزام رأس قابل للتعديل + مشبك QuickClip للقبعة | أسود',
      description:
        'حزام رأس ومشبك QuickClip الأصلي من GoPro للتصوير من منظور الشخص الأول.',
    },
    'mh-acc-transcend-1tb': {
      shortSpecs: 'سعة 1 تيرابايت | USB 3.1 Gen 1 | هيكل مقاوم للصدمات 2.5 إنش',
      description:
        'قرص تخزين خارجي Transcend StoreJet 25M3 سعة 1TB مقاوم للصدمات لحفظ ملفات التصوير.',
    },
    'mh-acc-panasonic-cr2032': {
      shortSpecs: 'بطارية ليثيوم 3 فولت | لوحدات التحكم والريموت ومستشعرات الاستوديو',
      description:
        'بطاريات ليثيوم Panasonic CR2032 الأصلية لأجهزة التحكم والملحقات التصويرية.',
    },
    'mh-acc-ms-elite2': {
      shortSpecs: 'عصي تحكم قابلة لضبط الشد | بطارية حتى 40 ساعة | حقيبة حمل',
      description:
        'وحدة التحكم الاحترافية Microsoft Xbox Elite Wireless Controller Series 2 بمقابض قابلة للتخصيص.',
    },
    'mh-acc-xbox-elite2-blk': {
      shortSpecs: 'وحدة تحكم احترافية للألعاب | أقفال أزرار سريعة | بلوتوث',
      description:
        'وحدة تحكم Xbox Elite Wireless Controller Series 2 باللون الأسود لأداء ألعاب احترافي.',
    },
    'mh-acc-gaems-monitor': {
      shortSpecs: 'شاشة 19 إنش HD LED محمولة في حقيبة | جاهزة لأجهزة الألعاب',
      description:
        'شاشة الألعاب المحمولة GAEMS قياس 19 بوصة في حقيبة حماية للسفر والبطولات.',
    },
    'mh-acc-bebouze-vanguard': {
      shortSpecs: 'شاشة 19 إنش HD LED محمولة في حقيبة Vanguard | أسود',
      description:
        'شاشة ألعاب محمولة bebouze 19 بوصة في حقيبة متينة لتوصيل أجهزة الكونسول بسهولة.',
    },
  } as Record<string, { shortSpecs: string; description: string }>,
} as const;

export function getArabicProductCopy(product: Product) {
  return (
    AR_STRINGS.productCopyMap[product.id] ?? {
      shortSpecs: product.shortSpecs,
      description: product.description,
    }
  );
}

export function getArabicTag(tag: string): string {
  return AR_STRINGS.tagMap[tag] ?? tag;
}

export function getArabicWarranty(warranty?: string): string | undefined {
  if (!warranty) return undefined;
  return AR_STRINGS.warrantyMap[warranty] ?? warranty;
}
