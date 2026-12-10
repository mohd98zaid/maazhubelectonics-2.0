import {
  ArrowUpRight,
  Building2,
  Camera,
  CheckCircle2,
  Gamepad2,
  Globe2,
  MessageCircle,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { PageMeta } from '@/components/common';
import { PageShell } from '@/components/layout';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { SELLER_PROFILE, SELLER_REVIEWS } from '@/data/sellerProfile';
import { AR_STRINGS } from '@/lib/i18n/ar';
import { buildAboutJsonLd, buildStaticPageMeta, isArabicPathname } from '@/lib/seo';
import {
  PRICE_ON_REQUEST_LABEL,
  PRODUCT_ON_DEMAND_LABEL,
  siteConfig,
} from '@/lib/site';

const PROCESS_CARDS = [
  {
    step: 'STEP 01',
    stepAr: 'الخطوة 01',
    title: 'Direct Sourcing',
    titleAr: 'التوريد المباشر',
    detail:
      'Authorized channels and verified hardware stock across the UAE.',
    detailAr: 'قنوات معتمدة ومخزون أجهزة مفحوص ومضمون داخل دولة الإمارات.',
  },
  {
    step: 'STEP 02',
    stepAr: 'الخطوة 02',
    title: 'Inspection & Serial Verification',
    titleAr: 'الفحص والتحقق من الرقم التسلسلي',
    detail:
      'Optical clarity checks, shutter/sensor testing, and serial verification before any item clears dispatch.',
    detailAr:
      'فحص نقاء العدسات واختبار المستشعر ومطابقة الرقم التسلسلي قبل اعتماد الشحن.',
  },
  {
    step: 'STEP 03',
    stepAr: 'الخطوة 03',
    title: 'On-Request Quoting & GCC Delivery',
    titleAr: 'التسعير عند الطلب والشحن للخليج',
    detail:
      'Every item is quoted directly on request (or sourced on demand) with UAE & GCC delivery.',
    detailAr:
      'يتم تسعير كل منتج مباشرة عند الطلب أو توفيره حسب الطلب مع توصيل للإمارات ودول الخليج.',
  },
] as const;

/**
 * Corporate About Us page for Maaz Hub Electronics Trading LLC (Est. 2013),
 * including verified UAE & GCC customer metrics & reviews.
 */
export function AboutPage() {
  const { pathname } = useLocation();
  const isArabic = isArabicPathname(pathname);
  const pfx = isArabic ? '/ar' : '';
  const aboutMeta = buildStaticPageMeta({
    path: `${pfx}/about`,
    title: isArabic
      ? `من نحن - ${AR_STRINGS.brandName}`
      : 'About Us (Est. 2013 Dubai Supplier) | Maaz Hub',
    description: isArabic
      ? `تعرف على ${AR_STRINGS.brandName} (منذ 2013) في ديرة دبي لتوريد الكاميرات والعدسات ومعدات الألعاب في الإمارات والخليج.`
      : `Maaz Hub Electronics Trading LLC (since 2013, Deira Dubai): 13+ years supplying verified cameras, lenses & gaming gear across UAE & GCC.`,
    isArabic,
  });

  return (
    <PageShell>
      <PageMeta
        meta={aboutMeta}
        title={aboutMeta.title}
        jsonLd={buildAboutJsonLd(`${pfx}/about`)}
      />

      <div className="w-full space-y-10 px-4 py-8 sm:px-6 lg:px-10 xl:px-12">
        <section className="space-y-4 rounded-card-lg border border-border bg-surface p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <Badge>
              {isArabic
                ? 'ديرة، دبي · تجارة الإلكترونيات ش.ذ.م.م'
                : `${siteConfig.shortLocation} \u00b7 Electronics Trading LLC`}
            </Badge>
            <Badge variant="outline">
              {isArabic ? AR_STRINGS.estLabel : `Est. ${siteConfig.establishedYear}`}
            </Badge>
            <Badge variant="secondary">
              {isArabic
                ? `تقييم الإمارات الموثق: ${SELLER_PROFILE.rating}★ (${SELLER_PROFILE.ratingsCount} ${AR_STRINGS.labels.ratingsWord})`
                : `Verified UAE Rating: ${SELLER_PROFILE.rating}\u2605 (${SELLER_PROFILE.ratingsCount} Ratings)`}
            </Badge>
          </div>
          <div className="flex items-center gap-3">
            <span className="h-7 w-1 rounded-pill bg-lime" aria-hidden="true" />
            <h1 className="text-h1 font-bold text-text-primary sm:text-display">
              {isArabic ? `من نحن - ${AR_STRINGS.brandName}` : `About ${siteConfig.name}`}
            </h1>
          </div>
          <p className="text-body leading-relaxed text-text-secondary">
            {isArabic
              ? `تأسست شركة ${AR_STRINGS.brandName} (${siteConfig.domain}) عام 2013 في دبي، وهي شركة مرخصة في دولة الإمارات متخصصة في توريد الكاميرات والعدسات السينمائية وأجهزة الألعاب وإكسسوارات الاستوديو في الإمارات ودول الخليج. بخبرة تمتد لأكثر من 13 عاماً وتقييمات موثقة في الإمارات والخليج، يقدم فريقنا خدمات التسعير والفحص وتوفير المنتجات حسب الطلب.`
              : `Established in ${siteConfig.establishedYear} in Dubai, ${siteConfig.name} (${siteConfig.domain}) is a UAE-registered trading company specializing in cameras, cinema lenses, gaming hardware, and studio accessories across the UAE and GCC. With 13+ years of industry experience and verified UAE & GCC buyer ratings, our team has handled quoting, verification, product-on-demand sourcing, and regional delivery directly on request.`}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <span className="rounded-pill border border-border bg-surface-raised px-3 py-1 text-caption font-medium text-lime">
              {isArabic ? AR_STRINGS.estLabel : `Est. ${siteConfig.establishedYear}`}
            </span>
            <span className="rounded-pill border border-border bg-surface-raised px-3 py-1 text-caption font-medium text-lime">
              {isArabic ? AR_STRINGS.labels.priceOnRequest : PRICE_ON_REQUEST_LABEL}
            </span>
            <span className="rounded-pill border border-border bg-surface-raised px-3 py-1 text-caption font-medium text-lime">
              {isArabic ? AR_STRINGS.labels.productOnDemand : PRODUCT_ON_DEMAND_LABEL}
            </span>
            <span className="rounded-pill border border-border bg-surface-raised px-3 py-1 text-caption font-medium text-text-primary">
              {isArabic ? AR_STRINGS.labels.uaeGccCoverage : 'UAE & GCC Coverage'}
            </span>
          </div>
        </section>

        {/* Verified UAE & GCC Seller Scorecard & Reviews */}
        <section
          aria-labelledby="seller-scorecard-heading"
          className="space-y-6 rounded-card-lg border border-border bg-surface p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-caption font-semibold uppercase tracking-wider text-lime">
                {isArabic
                  ? 'سجل تجاري موثق في الإمارات والخليج · منذ 2013'
                  : 'Verified UAE & GCC Track Record \u00b7 Since 2013'}
              </p>
              <h2
                id="seller-scorecard-heading"
                className="text-h2 font-bold text-text-primary"
              >
                {isArabic ? SELLER_PROFILE.sellerNameAr : SELLER_PROFILE.sellerName}
              </h2>
            </div>

            <Button asChild variant="outline">
              <Link to={`${pfx}/products`}>
                {isArabic ? AR_STRINGS.labels.exploreCatalog : 'Browse Verified Catalog'}
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
            <div className="rounded-card border border-border bg-surface-raised p-4">
              <p className="flex items-center gap-1.5 text-h2 font-bold text-lime">
                <Star className="size-5 fill-rating text-rating" aria-hidden="true" />
                {SELLER_PROFILE.rating}
              </p>
              <p className="mt-1 text-caption text-text-secondary">
                {isArabic
                  ? `${SELLER_PROFILE.ratingsCount} ${AR_STRINGS.labels.ratingsWord} · ${SELLER_PROFILE.reviewsCount} مراجعة`
                  : `${SELLER_PROFILE.ratingsCount} Ratings \u00b7 ${SELLER_PROFILE.reviewsCount} Reviews`}
              </p>
            </div>
            <div className="rounded-card border border-border bg-surface-raised p-4">
              <p className="text-h2 font-bold text-text-primary">
                {SELLER_PROFILE.positiveRatingPercent}
              </p>
              <p className="mt-1 text-caption text-text-secondary">
                {isArabic ? 'تقييمات البائع الإيجابية' : 'Positive Seller Ratings'}
              </p>
            </div>
            <div className="rounded-card border border-border bg-surface-raised p-4">
              <p className="text-h2 font-bold text-text-primary">
                {SELLER_PROFILE.customersLast90Days}
              </p>
              <p className="mt-1 text-caption text-text-secondary">
                {isArabic ? AR_STRINGS.labels.customers90Days : 'Customers (Last 90 Days)'}
              </p>
            </div>
            <div className="rounded-card border border-border bg-surface-raised p-4">
              <p className="text-h2 font-bold text-text-primary">
                {SELLER_PROFILE.productAsDescribedPercent}
              </p>
              <p className="mt-1 text-caption text-text-secondary">
                {isArabic ? AR_STRINGS.labels.productAsDescribed : 'Product as Described'}
              </p>
            </div>
            <div className="col-span-2 rounded-card border border-border bg-surface-raised p-4 lg:col-span-1">
              <p className="text-h2 font-bold text-lime">
                {isArabic ? SELLER_PROFILE.partnerSinceAr : SELLER_PROFILE.partnerSince}
              </p>
              <p className="mt-1 text-caption text-text-secondary">
                {isArabic
                  ? SELLER_PROFILE.activeListingsLabelAr
                  : SELLER_PROFILE.activeListingsLabel}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-caption font-semibold text-text-secondary">
              {isArabic ? `${AR_STRINGS.labels.ratingBreakdown}:` : 'Rating Breakdown:'}
            </span>
            {SELLER_PROFILE.starBreakdown.map((row) => (
              <span
                key={row.stars}
                className="rounded-pill border border-border bg-surface-raised px-3 py-1 text-caption font-medium text-text-primary"
              >
                {row.stars}★: {row.percent}%
              </span>
            ))}
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {SELLER_REVIEWS.slice(0, 3).map((review) => (
              <article
                key={review.id}
                className="flex flex-col justify-between gap-2 rounded-card border border-border bg-surface-raised p-4"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-text-primary">
                      {isArabic ? review.authorAr : review.author}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-lime">
                      <Star className="size-3.5 fill-rating text-rating" aria-hidden="true" />
                      {review.rating}.0
                    </span>
                  </div>
                  <p className="text-caption text-text-secondary">
                    &ldquo;{isArabic ? review.commentAr : review.comment}&rdquo;
                  </p>
                </div>
                <p className="text-[11px] text-text-muted">
                  {isArabic ? AR_STRINGS.labels.verifiedPurchase : 'Verified UAE & GCC Purchase'} &middot;{' '}
                  {isArabic ? review.dateAr : review.date}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2 rounded-card border border-border bg-surface p-5">
            <Camera className="size-6 text-lime" aria-hidden="true" />
            <h2 className="text-h3 font-semibold text-text-primary">
              {isArabic ? 'معدات التصوير والسينما' : 'Imaging & Cinema Equipment'}
            </h2>
            <p className="text-caption text-text-secondary">
              {isArabic
                ? 'كاميرات ميرورليس كاملة الإطار وكاميرات سينما وعدسات زوم وبرايم مفحوصة بدقة بصرية عالية.'
                : 'Full-frame mirrorless cameras, cinema bodies, prime lenses, and zoom glass checked for optical precision and reliable autofocus.'}
            </p>
          </div>

          <div className="space-y-2 rounded-card border border-border bg-surface p-5">
            <Gamepad2 className="size-6 text-lime" aria-hidden="true" />
            <h2 className="text-h3 font-semibold text-text-primary">
              {isArabic
                ? 'وحدات التحكم والشاشات ومعدات الألعاب'
                : 'Controllers, Displays & Gaming Gear'}
            </h2>
            <p className="text-caption text-text-secondary">
              {isArabic
                ? 'وحدات تحكم Xbox Elite اللاسلكية وشاشات الألعاب المحمولة GAEMS / bebouze وألعاب PlayStation الأصلية.'
                : 'Xbox Elite wireless controllers, portable GAEMS / bebouze HD gaming monitors, and sealed PlayStation titles across the UAE and GCC.'}
            </p>
          </div>

          <div className="space-y-2 rounded-card border border-border bg-surface p-5">
            <Building2 className="size-6 text-lime" aria-hidden="true" />
            <h2 className="text-h3 font-semibold text-text-primary">
              {isArabic
                ? 'توفير حسب الطلب في الإمارات والخليج'
                : 'UAE & GCC Product on Demand'}
            </h2>
            <p className="text-caption text-text-secondary">
              {isArabic
                ? 'هل تبحث عن كاميرا محددة أو عدسة خاصة أو إكسسوار استوديو؟ اطلب توفير أي موديل غير مدرج بسهولة.'
                : 'Looking for a specific camera body, specialty lens, or studio accessory across the UAE or GCC? Request any unlisted hardware on demand.'}
            </p>
          </div>

          <div className="space-y-2 rounded-card border border-border bg-surface p-5">
            <MessageCircle className="size-6 text-lime" aria-hidden="true" />
            <h2 className="text-h3 font-semibold text-text-primary">
              {isArabic ? 'مكتب التسعير المباشر' : 'Direct Quote Desk'}
            </h2>
            <p className="text-caption text-text-secondary">
              {isArabic
                ? 'بدون تعقيدات سلة شراء إلكترونية؛ اطلب عرض سعر مباشر لأي موديل وأكد صور الفحص والشحن عبر واتساب أو البريد.'
                : 'No rigid online checkout carts. Request a live quotation for any model and confirm inspection photos and shipping directly on WhatsApp or email.'}
            </p>
          </div>
        </section>

        <section id="process" className="space-y-5">
          <div className="flex items-center gap-3">
            <span className="h-6 w-1 rounded-pill bg-lime" aria-hidden="true" />
            <h2 className="text-h2 font-bold text-text-primary">
              {isArabic ? 'منهجيتنا في الجودة والتجارة' : 'Our Quality & Trading Process'}
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {PROCESS_CARDS.map((card) => (
              <div
                key={card.step}
                className="space-y-2 rounded-card border border-border bg-surface p-5"
              >
                <span className="inline-block rounded-pill bg-lime px-2.5 py-0.5 text-[11px] font-bold text-on-lime">
                  {isArabic ? card.stepAr : card.step}
                </span>
                <h3 className="text-base font-semibold text-text-primary">
                  {isArabic ? card.titleAr : card.title}
                </h3>
                <p className="text-caption leading-relaxed text-text-secondary">
                  {isArabic ? card.detailAr : card.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="flex flex-col justify-between gap-4 rounded-card-lg border border-border bg-surface p-6 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-sm font-semibold text-lime">
              <ShieldCheck className="size-4" aria-hidden="true" />
              <Globe2 className="size-4" aria-hidden="true" />
              <span>
                {isArabic ? `تعاون مع ${AR_STRINGS.brandName}` : `Partner With ${siteConfig.name}`}
              </span>
            </div>
            <p className="text-body text-text-secondary">
              {isArabic
                ? `تصفح الأجهزة المتوفرة أو تواصل مع مكتبنا في ديرة (${AR_STRINGS.labels.deiraAddress}) عبر واتساب ${siteConfig.whatsappDisplay} أو الهاتف ${siteConfig.landlineDisplay}.`
                : `Browse available hardware or reach our Deira office (${siteConfig.location}) on WhatsApp ${siteConfig.whatsappDisplay} or landline ${siteConfig.landlineDisplay}.`}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <Link to={`${pfx}/products`}>
                <CheckCircle2 aria-hidden="true" />
                {isArabic ? AR_STRINGS.labels.exploreCatalog : 'Explore Catalog'}
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link to={`${pfx}/contact`}>
                {isArabic ? AR_STRINGS.nav.contact : 'Contact Team'}
              </Link>
            </Button>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
