import { useMemo, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  ChevronRight,
  Clock,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { ComboField, PageMeta } from '@/components/common';
import { PageShell } from '@/components/layout';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  getProductModelOptions,
  PORTFOLIO_BRAND_OPTIONS,
  UAE_GCC_LOCATION_OPTIONS,
} from '@/lib/catalogOptions';
import { buildServiceJsonLd, buildStaticPageMeta } from '@/lib/seo';
import { siteConfig } from '@/lib/site';
import { useToast } from '@/lib/toastContext';
import { useCatalog } from '@/lib/useCatalog';
import {
  buildServiceTicketSummary,
  openServiceRequestWhatsApp,
  type ServiceRequestInput,
} from '@/lib/whatsapp';

const SERVICE_TYPES = [
  'Hardware Repair / Diagnostics',
  'Warranty Claim Support',
  'Complaint / Order Issue',
  'Sensor / Lens Cleaning & Calibration',
  'Firmware & Autofocus Calibration',
  'Gimbal / Stabilizer Alignment',
  'Console / Controller / HDMI Repair',
  'Spare Part / Accessory Request',
  'Transit Damage Report',
] as const;

const DEVICE_CATEGORIES = [
  'Cameras',
  'Mirrorless Cameras',
  'Action & 360 Cameras',
  'Lenses',
  'Consoles',
  'Controllers & Gaming Displays',
  'Microphones & Field Audio',
  'Gimbals & Stabilizers',
  'Games',
  'Accessories & Storage',
] as const;

const PURCHASE_SOURCES = [
  'Maaz Hub Electronics (Invoice / Order)',
  'Maaz Hub Deira Office (Walk-in)',
  'Maaz Hub WhatsApp Order',
  'Other Seller (Paid Out-of-Warranty Service)',
] as const;

const SERVICE_METHODS = [
  'Drop-off at Deira, Dubai Office',
  'Dubai Courier Pickup',
  'UAE Emirates Courier Pickup',
  'GCC Insured Courier Dispatch',
  'On-Spot Inspection at Deira Desk',
] as const;

const SERVICE_STEPS = [
  {
    step: '01',
    title: 'Raise Ticket & Share Details',
    detail:
      'Submit your product model, purchase date, serial number (if available), and issue summary to generate a reference ID.',
  },
  {
    step: '02',
    title: 'Bench Check at Deira Desk',
    detail:
      'Our technicians confirm warranty eligibility or complete optical, sensor, audio, or console hardware diagnostics.',
  },
  {
    step: '03',
    title: 'Repair Quote or Resolution',
    detail:
      'Receive transparent repair approval on WhatsApp or warranty replacement/return updates with insured UAE & GCC dispatch.',
  },
] as const;

function createTicketId(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const suffix = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `MH-SRV-${y}${m}${d}-${suffix}`;
}

interface ServiceFormState {
  name: string;
  phone: string;
  email: string;
  location: string;
  serviceType: string;
  category: string;
  brand: string;
  productName: string;
  serialNumber: string;
  purchaseDate: string;
  purchasedFrom: string;
  invoiceRef: string;
  serviceMethod: string;
  issueDescription: string;
}

const INITIAL_SERVICE_FORM: ServiceFormState = {
  name: '',
  phone: '',
  email: '',
  location: 'Dubai, UAE',
  serviceType: SERVICE_TYPES[0],
  category: DEVICE_CATEGORIES[0],
  brand: '',
  productName: '',
  serialNumber: '',
  purchaseDate: '',
  purchasedFrom: PURCHASE_SOURCES[0],
  invoiceRef: '',
  serviceMethod: SERVICE_METHODS[0],
  issueDescription: '',
};

/**
 * Dedicated After-Sales, Complaint & Repair Service page for Maaz Hub Electronics Trading LLC.
 */
export function ServicePage() {
  const { showToast } = useToast();
  const { products } = useCatalog();
  const [form, setForm] = useState<ServiceFormState>(INITIAL_SERVICE_FORM);
  const [formError, setFormError] = useState('');
  const [submittedTicket, setSubmittedTicket] =
    useState<ServiceRequestInput | null>(null);
  const [todayIso] = useState(() => new Date().toISOString().slice(0, 10));

  const productOptions = useMemo(
    () => getProductModelOptions(products, form.brand),
    [products, form.brand],
  );

  const serviceMeta = buildStaticPageMeta({
    path: '/service',
    title: 'After-Sales & Repair Service',
    description:
      'Submit camera, lens, or gaming hardware repair requests, warranty claims, and service complaints at Maaz Hub Deira, Dubai.',
    keywords:
      'camera repair dubai, lens service uae, warranty support maaz hub, electronics repair deira dubai, after sales support uae',
    includeArabicAlternates: false,
  });

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (
      !form.name.trim() ||
      !form.phone.trim() ||
      !form.brand.trim() ||
      !form.productName.trim() ||
      !form.purchaseDate.trim() ||
      !form.issueDescription.trim()
    ) {
      setFormError(
        'Please complete your name, phone number, brand, product name, purchase date, and issue description.',
      );
      return;
    }

    setFormError('');
    const ticket: ServiceRequestInput = {
      ticketId: createTicketId(),
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim() || undefined,
      location: form.location.trim() || 'Dubai, UAE',
      serviceType: form.serviceType,
      category: form.category,
      brand: form.brand.trim(),
      productName: form.productName.trim(),
      serialNumber: form.serialNumber.trim() || undefined,
      purchaseDate: form.purchaseDate,
      purchasedFrom: form.purchasedFrom,
      invoiceRef: form.invoiceRef.trim() || undefined,
      serviceMethod: form.serviceMethod,
      issueDescription: form.issueDescription.trim(),
    };

    setSubmittedTicket(ticket);
    const result = openServiceRequestWhatsApp(ticket);
    showToast({
      title: result.demoMode
        ? `Ticket ${ticket.ticketId} prepared (Demo Mode)`
        : `Service Ticket ${ticket.ticketId} ready on WhatsApp`,
      description: result.demoMode
        ? 'WhatsApp dispatch is disabled on preview; you can copy or email the summary below.'
        : 'Confirm send in WhatsApp or use Email / Copy Summary below for your records.',
      variant: result.demoMode ? 'info' : 'success',
    });
  };

  const handleCopySummary = async () => {
    if (!submittedTicket || !navigator?.clipboard) return;
    try {
      await navigator.clipboard.writeText(
        buildServiceTicketSummary(submittedTicket),
      );
      showToast({
        title: 'Ticket details copied',
        description: `Reference ${submittedTicket.ticketId} copied to clipboard.`,
        variant: 'success',
      });
    } catch {
      showToast({
        title: 'Copy unavailable',
        description: 'Please copy the ticket reference manually.',
        variant: 'info',
      });
    }
  };

  return (
    <PageShell>
      <PageMeta
        meta={serviceMeta}
        title={serviceMeta.title}
        jsonLd={buildServiceJsonLd('/service')}
      />

      <div className="w-full space-y-8 px-4 py-8 sm:px-6 lg:px-10 xl:px-12">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-caption text-text-secondary"
        >
          <Link to="/" className="hover:text-lime">
            Home
          </Link>
          <ChevronRight className="size-3.5" aria-hidden="true" />
          <span className="text-text-primary">After-Sales &amp; Repair</span>
        </nav>

        {/* Hero Section */}
        <section className="space-y-4 rounded-card-lg border border-border bg-surface p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <Badge>
              <Wrench aria-hidden="true" />
              After-Sales &amp; Service Desk
            </Badge>
            <Badge variant="secondary">Deira, Dubai · UAE &amp; GCC</Badge>
          </div>
          <h1 className="text-h1 font-bold text-text-primary sm:text-display">
            After-Sales, Complaint &amp;{' '}
            <span className="text-lime">Repair Service</span>
          </h1>
          <p className="max-w-3xl text-body leading-relaxed text-text-secondary">
            Raise a warranty claim, product complaint, cleaning/calibration
            request, or paid hardware repair for cameras, lenses, audio gear,
            and gaming consoles. Fill in your product and purchase details below
            to generate a service ticket for our Deira technical desk.
          </p>
        </section>

        {/* Main 2-Column Layout: Intake Form + Process & Office Info */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <section
            aria-labelledby="service-form-heading"
            className="min-w-0 rounded-card-lg border border-border bg-surface p-5 sm:p-8 lg:col-span-7"
          >
            <div className="mb-6 space-y-1.5">
              <div className="flex items-center gap-3">
                <span className="h-6 w-1 rounded-pill bg-lime" aria-hidden="true" />
                <h2
                  id="service-form-heading"
                  className="text-h2 font-bold text-text-primary"
                >
                  Raise a Service / Complaint Request
                </h2>
              </div>
              <p className="text-body text-text-secondary">
                Fields marked with <span className="text-lime">*</span> help our
                engineers verify coverage and prepare repair parts faster.
              </p>
            </div>

            {submittedTicket ? (
              <div
                role="status"
                className="mb-6 space-y-4 rounded-card border border-lime/40 bg-surface-raised p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <p className="inline-flex items-center gap-1.5 text-caption font-semibold text-lime">
                      <CheckCircle2 className="size-4" aria-hidden="true" />
                      Service Ticket Ready
                    </p>
                    <h3 className="text-h3 font-bold text-text-primary">
                      {submittedTicket.ticketId}
                    </h3>
                    <p className="text-caption text-text-secondary">
                      {submittedTicket.brand} {submittedTicket.productName} ·{' '}
                      {submittedTicket.serviceType}
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setSubmittedTicket(null)}
                  >
                    New Request
                  </Button>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <Button
                    type="button"
                    onClick={() => openServiceRequestWhatsApp(submittedTicket)}
                  >
                    <MessageCircle aria-hidden="true" />
                    Send on WhatsApp
                  </Button>
                  <Button asChild variant="outline">
                    <a
                      href={`mailto:${siteConfig.supportEmail}?subject=${encodeURIComponent(
                        `[${submittedTicket.ticketId}] ${submittedTicket.serviceType} - ${submittedTicket.brand} ${submittedTicket.productName}`,
                      )}&body=${encodeURIComponent(
                        buildServiceTicketSummary(submittedTicket),
                      )}`}
                    >
                      <Mail aria-hidden="true" />
                      Send via Email
                    </a>
                  </Button>
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={handleCopySummary}
                  >
                    <Copy aria-hidden="true" />
                    Copy Ticket Details
                  </Button>
                </div>
              </div>
            ) : null}

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {/* Customer Info */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label
                    htmlFor="srv-name"
                    className="text-caption font-medium text-text-secondary"
                  >
                    Customer Name *
                  </label>
                  <Input
                    id="srv-name"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your full name"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="srv-phone"
                    className="text-caption font-medium text-text-secondary"
                  >
                    Phone / WhatsApp Number *
                  </label>
                  <Input
                    id="srv-phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+971 5X XXX XXXX"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="srv-email"
                    className="text-caption font-medium text-text-secondary"
                  >
                    Email Address
                  </label>
                  <Input
                    id="srv-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="name@example.com"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="srv-location"
                    className="text-caption font-medium text-text-secondary"
                  >
                    City / Emirate / Country
                  </label>
                  <ComboField
                    id="srv-location"
                    value={form.location}
                    onChange={(location) => setForm({ ...form, location })}
                    options={UAE_GCC_LOCATION_OPTIONS}
                    placeholder="Select or type city / country"
                  />
                </div>
              </div>

              {/* Request Type & Category */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label
                    htmlFor="srv-type"
                    className="text-caption font-medium text-text-secondary"
                  >
                    Request / Service Type *
                  </label>
                  <ComboField
                    id="srv-type"
                    required
                    value={form.serviceType}
                    onChange={(serviceType) => setForm({ ...form, serviceType })}
                    options={SERVICE_TYPES}
                    placeholder="Select or type service type"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="srv-category"
                    className="text-caption font-medium text-text-secondary"
                  >
                    Product Category *
                  </label>
                  <ComboField
                    id="srv-category"
                    required
                    value={form.category}
                    onChange={(category) => setForm({ ...form, category })}
                    options={DEVICE_CATEGORIES}
                    placeholder="Select or type category"
                  />
                </div>
              </div>

              {/* Product & Purchase Details */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label
                    htmlFor="srv-brand"
                    className="text-caption font-medium text-text-secondary"
                  >
                    Brand *
                  </label>
                  <ComboField
                    id="srv-brand"
                    required
                    value={form.brand}
                    onChange={(brand) => setForm({ ...form, brand })}
                    options={PORTFOLIO_BRAND_OPTIONS}
                    placeholder="Select or type brand (e.g. Sony)"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="srv-product"
                    className="text-caption font-medium text-text-secondary"
                  >
                    Product Name / Model *
                  </label>
                  <ComboField
                    id="srv-product"
                    required
                    value={form.productName}
                    onChange={(productName) => setForm({ ...form, productName })}
                    options={productOptions}
                    placeholder="Select or type model (e.g. Alpha 7 IV)"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="srv-purchase-date"
                    className="text-caption font-medium text-text-secondary"
                  >
                    Date of Purchase *
                  </label>
                  <Input
                    id="srv-purchase-date"
                    type="date"
                    required
                    max={todayIso}
                    value={form.purchaseDate}
                    onChange={(e) =>
                      setForm({ ...form, purchaseDate: e.target.value })
                    }
                    className="scheme-dark"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="srv-serial"
                    className="text-caption font-medium text-text-secondary"
                  >
                    Serial Number
                  </label>
                  <Input
                    id="srv-serial"
                    value={form.serialNumber}
                    onChange={(e) =>
                      setForm({ ...form, serialNumber: e.target.value })
                    }
                    placeholder="e.g. 4291048 (helps warranty check)"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="srv-source"
                    className="text-caption font-medium text-text-secondary"
                  >
                    Purchased From
                  </label>
                  <ComboField
                    id="srv-source"
                    value={form.purchasedFrom}
                    onChange={(purchasedFrom) =>
                      setForm({ ...form, purchasedFrom })
                    }
                    options={PURCHASE_SOURCES}
                    placeholder="Select or type seller / store"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="srv-invoice"
                    className="text-caption font-medium text-text-secondary"
                  >
                    Invoice / Order Reference
                  </label>
                  <Input
                    id="srv-invoice"
                    value={form.invoiceRef}
                    onChange={(e) =>
                      setForm({ ...form, invoiceRef: e.target.value })
                    }
                    placeholder="Optional invoice or order ID"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="srv-method"
                  className="text-caption font-medium text-text-secondary"
                >
                  Preferred Service Handover
                </label>
                <ComboField
                  id="srv-method"
                  value={form.serviceMethod}
                  onChange={(serviceMethod) =>
                    setForm({ ...form, serviceMethod })
                  }
                  options={SERVICE_METHODS}
                  placeholder="Select or type handover preference"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="srv-issue"
                  className="text-caption font-medium text-text-secondary"
                >
                  Complaint / Fault Description *
                </label>
                <textarea
                  id="srv-issue"
                  required
                  rows={4}
                  value={form.issueDescription}
                  onChange={(e) =>
                    setForm({ ...form, issueDescription: e.target.value })
                  }
                  placeholder="Describe the issue clearly (e.g., autofocus hunting, gimbal calibration drift, HDMI port loose, missing accessory, or delivery damage)..."
                  className="w-full min-w-0 rounded-input border border-border bg-surface-raised px-3.5 py-2.5 text-base text-text-primary transition-colors outline-none placeholder:text-text-muted focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring md:text-sm"
                />
              </div>

              {formError ? (
                <p role="alert" className="text-caption font-medium text-danger">
                  {formError}
                </p>
              ) : null}

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Button type="submit" className="w-full sm:w-auto">
                  <MessageCircle aria-hidden="true" />
                  Submit Repair / Service Ticket
                </Button>
                <span className="text-caption text-text-muted">
                  Opens WhatsApp with a pre-filled ticket reference
                </span>
              </div>
            </form>
          </section>

          {/* Right Column: Service Process + Deira Drop-Off Details */}
          <aside className="min-w-0 space-y-6 lg:col-span-5">
            <section className="space-y-4 rounded-card-lg border border-border bg-surface p-6">
              <div className="flex items-center gap-3">
                <span className="h-6 w-1 rounded-pill bg-lime" aria-hidden="true" />
                <h2 className="text-h2 font-bold text-text-primary">
                  How Service Works
                </h2>
              </div>
              <div className="space-y-3">
                {SERVICE_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="rounded-card border border-border bg-surface-raised p-4"
                  >
                    <span className="inline-block rounded-pill bg-lime px-2.5 py-0.5 text-[11px] font-bold text-on-lime">
                      Step {item.step}
                    </span>
                    <h3 className="mt-2 text-base font-semibold text-text-primary">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-caption leading-relaxed text-text-secondary">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-4 rounded-card-lg border border-border bg-surface p-6">
              <div className="flex items-center gap-2 text-caption font-semibold uppercase tracking-wider text-lime">
                <ShieldCheck className="size-4" aria-hidden="true" />
                Deira Service &amp; Inspection Desk
              </div>
              <h2 className="text-h3 font-bold text-text-primary">
                {siteConfig.name}
              </h2>

              <ul className="space-y-2.5 text-body text-text-secondary">
                <li className="flex items-start gap-2.5">
                  <MapPin
                    className="mt-1 size-4 shrink-0 text-lime"
                    aria-hidden="true"
                  />
                  <span>{siteConfig.location}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Clock className="size-4 shrink-0 text-lime" aria-hidden="true" />
                  <span>Monday – Saturday · 10:00 AM – 8:00 PM UAE Time</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="size-4 shrink-0 text-lime" aria-hidden="true" />
                  <a
                    href={`tel:${siteConfig.landlineTel}`}
                    className="hover:text-lime"
                  >
                    {siteConfig.landlineDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="size-4 shrink-0 text-lime" aria-hidden="true" />
                  <a
                    href={`mailto:${siteConfig.supportEmail}`}
                    className="break-all hover:text-lime"
                  >
                    {siteConfig.supportEmail}
                  </a>
                </li>
              </ul>

              <div className="flex flex-wrap gap-2.5 pt-2">
                <Button asChild variant="outline" size="sm">
                  <Link to="/returns">7-Day Return Policy</Link>
                </Button>
                <Button asChild variant="outline" size="sm">
                  <Link to="/contact">Sales &amp; Quotes Desk</Link>
                </Button>
              </div>
            </section>
          </aside>
        </div>
      </div>
    </PageShell>
  );
}
