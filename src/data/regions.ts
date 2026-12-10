import { siteConfig } from '@/lib/site';

export interface RegionPageData {
  slug: 'dubai' | 'uae-gcc';
  path: '/dubai' | '/uae-gcc';
  badge: string;
  badgeAr: string;
  h1: string;
  h1Ar: string;
  seoTitle: string;
  seoDescription: string;
  seoTitleAr: string;
  seoDescriptionAr: string;
  lead: string;
  leadAr: string;
  highlights: Array<{ title: string; titleAr: string; detail: string; detailAr: string }>;
  regionsCovered: string[];
  regionsCoveredAr: string[];
  faqs: Array<{ question: string; answer: string }>;
  faqsAr: Array<{ question: string; answer: string }>;
}

export const REGION_PAGES: Record<'dubai' | 'uae-gcc', RegionPageData> = {
  dubai: {
    slug: 'dubai',
    path: '/dubai',
    badge: 'Deira Trading Office - Since 2013',
    badgeAr: 'مكتب ديرة، دبي - منذ 2013',
    h1: 'Camera, Lens & Gaming Supplier in Deira, Dubai',
    h1Ar: 'مورد الكاميرات والعدسات وأجهزة الألعاب في ديرة، دبي',
    seoTitle: `Camera & Electronics Supplier Dubai, UAE | ${siteConfig.shortName}`,
    seoDescription: `Verified Sony, Canon, DJI, SIGMA & Nikon cameras, lenses & gaming gear from our Deira, Dubai office (403). Same-day Dubai courier. Call ${siteConfig.landlineDisplay}.`,
    seoTitleAr: `مورد الكاميرات والإلكترونيات في ديرة دبي - معاذ هاب`,
    seoDescriptionAr: `تواصل مع معاذ هاب لتجارة الإلكترونيات في ديرة دبي (${siteConfig.location}) للاستفسار عن الكاميرات والعدسات وأجهزة الألعاب.`,
    lead: `Operating from ${siteConfig.location} since 2013, our trading desk handles direct studio quotes, physical serial inspection, and same-day Dubai courier handoffs across Deira, Bur Dubai, Business Bay, DIFC, and Media City.`,
    leadAr: `نعمل منذ عام 2013 من مكتبنا في ديرة دبي (${siteConfig.location}) لتقديم عروض الأسعار والفحص المباشر للأرقام التسلسلية والتوصيل السريع داخل دبي.`,
    highlights: [
      {
        title: 'Direct Deira Office Verification',
        titleAr: 'فحص مباشر في مكتب ديرة',
        detail: `Inspect condition checks and unit packaging details confirmed by our team at ${siteConfig.streetAddress}, Dubai. Direct landline: ${siteConfig.landlineDisplay}.`,
        detailAr: `مراجعة حالة الأجهزة ومطابقة الأرقام التسلسلية في مكتبنا بديرة دبي على الهاتف الأرضي ${siteConfig.landlineDisplay}.`,
      },
      {
        title: 'Same-Day Dubai Courier & Pickup',
        titleAr: 'توصيل في نفس اليوم داخل دبي',
        detail:
          'Confirmed quotations for in-stock Sony, Canon, DJI, SIGMA, Nikon, and gaming units qualify for same-day courier scheduling inside Dubai.',
        detailAr:
          'الأجهزة المتوفرة والمؤكدة مؤهلة لجدولة التوصيل السريع في نفس اليوم داخل إمارة دبي.',
      },
      {
        title: 'Custom Model Sourcing On Demand',
        titleAr: 'توفير الموديلات عند الطلب',
        detail:
          'Need an unlisted lens mount, cinema accessory, or multiple studio kits? Send your SKU list via WhatsApp for 24-hour sourcing confirmation.',
        detailAr:
          'أرسل قائمة الموديلات أو الملحقات غير المدرجة عبر واتساب للحصول على تأكيد التوفر والتسعير خلال 24 ساعة.',
      },
    ],
    regionsCovered: [
      'Deira, Dubai',
      'Dubai Media City & Internet City',
      'Business Bay & Downtown Dubai',
      'Al Quoz Studios & JLT',
      'Sharjah & Abu Dhabi Same/Next-Day',
    ],
    regionsCoveredAr: [
      'ديرة، دبي',
      'مدينة دبي للإعلام والإنترنت',
      'الخليج التجاري ووسط مدينة دبي',
      'استوديوهات القوز وأبراج بحيرات جميرا',
      'الشارقة وأبوظبي في نفس اليوم أو اليوم التالي',
    ],
    faqs: [
      {
        question: 'Where is Maaz Hub Electronics located in Dubai?',
        answer: `${siteConfig.name} operates at ${siteConfig.location}. Office hours are Monday to Saturday, 10:00 AM - 8:00 PM UAE Time.`,
      },
      {
        question: 'How do I get current Dubai prices for listed cameras?',
        answer: `Every listing operates on a Price on request basis. Message WhatsApp ${siteConfig.whatsappDisplay} or call landline ${siteConfig.landlineDisplay} with the exact product name.`,
      },
    ],
    faqsAr: [
      {
        question: 'أين يقع مكتب معاذ هاب لتجارة الإلكترونيات في دبي؟',
        answer:
          'يقع مكتبنا في مبنى العين الأهلية للتأمين، مكتب 403، ديرة، دبي، الإمارات. ساعات العمل من الاثنين إلى السبت من 10:00 صباحاً حتى 8:00 مساءً.',
      },
      {
        question: 'كيف أحصل على أسعار الكاميرات الحالية في دبي؟',
        answer: `جميع المنتجات بنظام السعر عند الطلب. أرسل اسم الموديل عبر واتساب (${siteConfig.whatsappDisplay}) أو اتصل بالهاتف الأرضي (${siteConfig.landlineDisplay}).`,
      },
    ],
  },
  'uae-gcc': {
    slug: 'uae-gcc',
    path: '/uae-gcc',
    badge: 'Regional Distribution - UAE & GCC',
    badgeAr: 'التوزيع الإقليمي - الإمارات ودول الخليج',
    h1: 'UAE & GCC Electronics Supply & Wholesale Sourcing',
    h1Ar: 'توريد وتجارة الكاميرات والإلكترونيات في الإمارات ودول الخليج',
    seoTitle: `UAE & GCC Camera & Electronics Supplier | ${siteConfig.shortName}`,
    seoDescription: `UAE & GCC camera, lens, audio & gaming hardware supply from Dubai to Saudi Arabia, Qatar, Kuwait, Oman & Bahrain. WhatsApp quotes within 24h.`,
    seoTitleAr: `تجارة وتوريد الكاميرات والإلكترونيات في الإمارات والخليج - معاذ هاب`,
    seoDescriptionAr: `خدمات التسعير والتوريد والشحن التجاري للكاميرات والعدسات ومعدات التصوير من دبي إلى الإمارات والسعودية وقطر والكويت وعمان والبحرين.`,
    lead:
      'From our Dubai logistics desk, we serve retail creators, production studios, and B2B electronics buyers across all seven UAE Emirates and the wider GCC: Saudi Arabia, Qatar, Kuwait, Oman, and Bahrain.',
    leadAr:
      'من مركزنا اللوجستي في دبي نخدم صناع المحتوى والاستوديوهات والشركات في جميع إمارات الدولة ودول مجلس التعاون الخليجي: السعودية وقطر والكويت وعمان والبحرين.',
    highlights: [
      {
        title: 'Emirates-Wide Express Dispatch',
        titleAr: 'شحن سريع لجميع الإمارات',
        detail:
          'Tracked courier service from Dubai to Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Fujairah, and Al Ain with pre-dispatch inspection confirmation.',
        detailAr:
          'توصيل موثوق من دبي إلى أبوظبي والشارقة وعجمان ورأس الخيمة والفجيرة والعين مع تأكيد الفحص قبل الإرسال.',
      },
      {
        title: 'GCC Regional Quotations & Logistics',
        titleAr: 'تسعير وشحن لدول الخليج',
        detail:
          'Structured proforma quotations, insured courier documentation, and packaging checklists prepared for Riyadh, Jeddah, Doha, Kuwait City, Muscat, and Manama.',
        detailAr:
          'عروض أسعار منظمة وشحن مؤمن ووثائق تسليم واضحة للعملاء والشركات في الرياض وجدة والدوحة والكويت ومسقط والمنامة.',
      },
      {
        title: 'Wholesale & Single-Unit Enquiries',
        titleAr: 'طلبات الجملة والأفراد',
        detail:
          'Request unit pricing for individual creator kits or multi-unit studio procurement directly through our structured WhatsApp quote desk.',
        detailAr:
          'اطلب تسعيراً لوحدة واحدة أو لطلبات الاستوديوهات المتعددة مباشرة عبر مكتب التسعير على واتساب.',
      },
    ],
    regionsCovered: [
      'United Arab Emirates (All 7 Emirates)',
      'Saudi Arabia (Riyadh, Jeddah, Dammam)',
      'Qatar (Doha)',
      'Kuwait',
      'Oman (Muscat)',
      'Bahrain (Manama)',
    ],
    regionsCoveredAr: [
      'الإمارات العربية المتحدة (جميع الإمارات السبع)',
      'المملكة العربية السعودية (الرياض، جدة، الدمام)',
      'دولة قطر (الدوحة)',
      'دولة الكويت',
      'سلطنة عُمان (مسقط)',
      'مملكة البحرين (المنامة)',
    ],
    faqs: [
      {
        question: 'Which GCC countries do you supply from Dubai?',
        answer:
          'In addition to all seven UAE Emirates, we quote and dispatch equipment to Saudi Arabia, Qatar, Kuwait, Oman, and Bahrain.',
      },
      {
        question: 'Are prices fixed online for GCC bulk or retail requests?',
        answer:
          'All catalog equipment uses Price on request so quotes accurately reflect live UAE inventory, quantity, and GCC shipping terms.',
      },
    ],
    faqsAr: [
      {
        question: 'ما هي دول الخليج التي توفرون لها التوريد والشحن من دبي؟',
        answer:
          'بالإضافة إلى جميع إمارات الدولة السبع، نوفر التسعير والشحن إلى السعودية وقطر والكويت وعُمان والبحرين.',
      },
      {
        question: 'هل الأسعار ثابتة عبر الموقع لطلبات الجملة أو الأفراد في الخليج؟',
        answer:
          'جميع الأجهزة بنظام السعر عند الطلب لضمان دقة العرض وفق المخزون الفعلي والكمية وشروط الشحن.',
      },
    ],
  },
};
