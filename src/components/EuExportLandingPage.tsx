import React, { useState } from 'react';
import {
  Phone,
  MessageCircle,
  Send,
  CheckCircle2,
  AlertTriangle,
  ChevronDown,
  ArrowRight,
  ShieldCheck,
  FileCheck2,
  Truck,
  KeyRound,
} from 'lucide-react';
import { SITE_CONFIG, getWhatsAppLink, type SupportedLocale } from '../config/site';
import { trackLeadEvent } from '../utils/tracking';
import { isModifiedClick, withLocalePrefix } from '../utils/router';

export const EU_EXPORT_META = {
  title: 'Car Export from Netherlands to Europe | RS4 Cars',
  description:
    'Car export from Netherlands to Europe with COC registration docs, VAT/margin guidance, and EU-wide enclosed car delivery from RS4 Cars.',
  path: '/eu-export-delivery/',
} as const;

export const EU_EXPORT_FAQS = [
  {
    question: 'Can private buyers vs. businesses buy VAT-free or on the margin scheme?',
    answer:
      'Eligible EU VAT-registered businesses can purchase VAT-deductible vehicles on a 0% Intra-Community supply invoice once their VAT ID and export delivery are verified. Private buyers purchase vehicles either with applicable Dutch VAT included or under the European margin scheme—every listing clearly states VAT Deductible or Margin Scheme in EUR.',
  },
  {
    question: 'How long does EU delivery typically take?',
    answer:
      'From our Amsterdam hub, typical door-to-door transit takes 1–2 business days to the Netherlands and Belgium, 2–4 business days to Germany, France, and Luxembourg, 3–5 business days to Austria and Denmark, and 4–7 business days to Spain, Italy, and Scandinavia depending on route scheduling.',
  },
  {
    question: 'What documents are included for local registration (e.g., COC, Dutch export docs)?',
    answer:
      'Every export shipment includes the official Dutch registration certificate (kentekencard), RDW export deregistration paperwork, the European Certificate of Conformity (COC) where issued by the manufacturer, commercial invoice, and verified inspection documentation. Temporary export transit plates and insurance can also be arranged.',
  },
  {
    question: 'Is the car insured during transport?',
    answer:
      'Yes. Both enclosed and open transport shipments are carried by licensed European vehicle transporters covered by full CMR goods-in-transit insurance. Photo condition reports are completed at loading in Amsterdam and again upon handover at your delivery address.',
  },
  {
    question: 'Can I get a live video walkaround before paying?',
    answer:
      'Yes. Contact us via WhatsApp or the export quote form to schedule a live video walkaround showing exterior panels, paint-depth readings, interior condition, cold start, VIN plate, and service history before you commit to payment or transport.',
  },
  {
    question: 'Do I need to visit the Netherlands to complete the purchase?',
    answer:
      'No. You are welcome to visit our Amsterdam showroom, just 15 minutes from Schiphol Airport, or complete the entire inspection, invoice, export documentation, and insured door-to-door delivery remotely.',
  },
] as const;

export const EU_EXPORT_SERVICE_SCHEMA: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'EU Car Export & Door-to-Door Delivery',
  serviceType: 'Automotive Export, COC Paperwork & Cross-Border Vehicle Transport',
  description: EU_EXPORT_META.description,
  url: `${SITE_CONFIG.siteUrl}${EU_EXPORT_META.path}`,
  provider: {
    '@type': 'AutoDealer',
    name: SITE_CONFIG.brandName,
    url: SITE_CONFIG.siteUrl,
    telephone: '+31-970-102-22666',
    email: SITE_CONFIG.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE_CONFIG.address.streetAddress,
      addressLocality: SITE_CONFIG.address.addressLocality,
      postalCode: SITE_CONFIG.address.postalCode,
      addressCountry: SITE_CONFIG.address.addressCountry,
    },
  },
  areaServed: [
    { '@type': 'Country', name: 'Germany' },
    { '@type': 'Country', name: 'Belgium' },
    { '@type': 'Country', name: 'France' },
    { '@type': 'Country', name: 'Spain' },
    { '@type': 'Country', name: 'Italy' },
    { '@type': 'Country', name: 'Austria' },
    { '@type': 'Country', name: 'Sweden' },
    { '@type': 'Country', name: 'Denmark' },
    { '@type': 'Country', name: 'Norway' },
    { '@type': 'Country', name: 'Netherlands' },
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'EU Transport & Export Services',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Enclosed Insured Vehicle Transport',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Open Carrier EU Vehicle Delivery',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'COC, RDW Export & VAT Documentation Handling',
        },
      },
    ],
  },
};

export const EU_EXPORT_FAQ_SCHEMA: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: EU_EXPORT_FAQS.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
};

const EU_DESTINATIONS = [
  'Germany',
  'Belgium',
  'France',
  'Spain',
  'Italy',
  'Austria',
  'Sweden',
  'Denmark',
  'Norway',
  'Poland',
  'Portugal',
  'Luxembourg',
  'Switzerland',
  'Other European Country',
];

const DELIVERY_REGIONS = [
  {
    region: 'Germany',
    transit: '2 – 3 business days',
    docs: 'Dutch export registration, official EU COC, and net 0% B2B or gross EUR invoice ready for Zulassungsstelle.',
    transport: 'Enclosed & open carriers weekly',
  },
  {
    region: 'Belgium',
    transit: '1 – 2 business days',
    docs: 'Full export deregistration, COC, and commercial invoice prepared for E705 customs and DIV registration.',
    transport: 'Direct flatbed & enclosed delivery',
  },
  {
    region: 'France',
    transit: '2 – 4 business days',
    docs: 'COC certificate, RDW export paperwork, and purchase invoice formatted for quitus fiscal & ANTS registration.',
    transport: 'Enclosed & open carrier routes',
  },
  {
    region: 'Spain',
    transit: '4 – 6 business days',
    docs: 'Complete EU export pack and COC supporting DGT import inspection (ITV) and local plate issuance.',
    transport: 'Insured long-haul enclosed or open',
  },
  {
    region: 'Italy',
    transit: '4 – 6 business days',
    docs: 'RDW export certificate, original registration card, COC, and invoice prepared for Motorizzazione registration.',
    transport: 'Weekly southern EU transport corridor',
  },
  {
    region: 'Austria',
    transit: '3 – 4 business days',
    docs: 'COC and Dutch export documentation supporting approval & local NoVA calculation prior to registration.',
    transport: 'Enclosed & open door-to-door service',
  },
  {
    region: 'Scandinavia (SE / DK / NO)',
    transit: '4 – 7 business days',
    docs: 'EU COC and export plates for Sweden & Denmark; customs export declaration support for Norway (non-EU).',
    transport: 'Insured road & Ro-Ro transport options',
  },
];

interface EuExportLandingPageProps {
  locale: SupportedLocale;
  onBrowseInventory: () => void;
  onBackHome: () => void;
  onSuccess?: (message: string) => void;
}

export const EuExportLandingPage: React.FC<EuExportLandingPageProps> = ({
  locale,
  onBrowseInventory,
  onBackHome,
  onSuccess,
}) => {
  const [carOfInterest, setCarOfInterest] = useState('');
  const [destinationCountry, setDestinationCountry] = useState('Germany');
  const [deliveryType, setDeliveryType] = useState<'Enclosed Transport' | 'Open Transport'>(
    'Enclosed Transport'
  );
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleQuoteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg(null);

    const refId = `EXP-${Date.now().toString().slice(-6)}`;
    const safeContact = contact.trim();
    const isEmail = safeContact.includes('@');
    const carLabel = carOfInterest.trim() || 'General EU Export Quote Request';

    trackLeadEvent('export_quote_submit', {
      location: 'eu_export_landing_hero_form',
      label: `${destinationCountry} - ${deliveryType}`,
      destinationCountry,
      deliveryType,
    });

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'inquiry',
          referenceId: refId,
          carName: carLabel,
          carVin: 'TBD',
          carPriceEur: 0,
          customerName: name.trim(),
          email: isEmail ? safeContact : SITE_CONFIG.email,
          phone: isEmail ? 'Provided via email' : safeContact,
          inquiryType: 'Export / Delivery Quote',
          preferredDate: new Date().toISOString().split('T')[0],
          preferredTime: 'Within 1 hour',
          message: `Destination Country: ${destinationCountry}\nDelivery Type: ${deliveryType}\nCar of Interest: ${carLabel}\nContact (Email/WhatsApp): ${safeContact}`,
        }),
      });

      const data = (await response.json().catch(() => null)) as { ok?: boolean; message?: string } | null;

      if (!response.ok || !data?.ok) {
        setErrorMsg(
          data?.message ||
            'Could not send automatically right now. Please message us on WhatsApp or email sales@rs4cars.com.'
        );
      } else {
        setSubmittedRef(refId);
        onSuccess?.(`Export quote request sent! Reference: ${refId}`);
      }
    } catch {
      setErrorMsg('Network issue. Please reach us directly on WhatsApp or email sales@rs4cars.com.');
    }

    setIsSubmitting(false);
  };

  const steps = [
    {
      num: '01',
      title: 'Reserve & Inspect',
      description:
        'Book a live video walkaround with our Amsterdam team, review the full VIN check and service history, and inspect paint-depth readings before finalizing your order.',
      icon: ShieldCheck,
    },
    {
      num: '02',
      title: 'Paperwork & VAT',
      description:
        'We prepare RDW export deregistration, temporary export license plates if needed, official COC registration documents, and compliant 0% B2B VAT or Margin scheme EUR invoices.',
      icon: FileCheck2,
    },
    {
      num: '03',
      title: 'Insured Transport',
      description:
        'Choose enclosed single-car protection or economical open carrier transport. Every vehicle travels under full CMR transit insurance to your door anywhere in the EU.',
      icon: Truck,
    },
    {
      num: '04',
      title: 'Handover & Registration',
      description:
        'Receive live dispatch and tracking updates until delivery at your address. Our handover pack gives your local registration office everything required for plates.',
      icon: KeyRound,
    },
  ];

  return (
    <div className="bg-neutral-950 text-neutral-100">
      {/* Inline Schema.org Service + FAQPage JSON-LD for crawlers */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(EU_EXPORT_SERVICE_SCHEMA) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(EU_EXPORT_FAQ_SCHEMA) }}
      />

      {/* Hero Section with Prominent Instant Export Quote Form */}
      <section className="border-b border-neutral-800/80 bg-neutral-950 py-10 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-neutral-400 mb-8">
            <a
              href={withLocalePrefix('/', locale)}
              onClick={(e) => {
                if (isModifiedClick(e)) return;
                e.preventDefault();
                onBackHome();
              }}
              className="hover:text-white transition-colors"
            >
              {SITE_CONFIG.brandName}
            </a>
            <span aria-hidden="true">/</span>
            <span className="text-amber-400 font-medium">EU Export &amp; Delivery</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Copy & Direct Contact CTAs */}
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs sm:text-sm font-semibold text-amber-400 tracking-wide">
                Amsterdam &amp; Port of Rotterdam Hub · Pan-European Export
              </p>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white font-display tracking-tight leading-[1.1] [text-wrap:balance]">
                Car Export from Netherlands to Europe &amp; Enclosed Delivery
              </h1>

              <p className="text-sm sm:text-base text-neutral-300 leading-relaxed max-w-xl">
                We specialize in car export from the Netherlands to Europe, providing inspected vehicles, COC registration paperwork, VAT/margin invoicing, export plates, and insured EU-wide enclosed car delivery straight to private and B2B buyers. Explore our{' '}
                <a
                  href={withLocalePrefix('/inventory/', locale)}
                  onClick={(e) => {
                    if (isModifiedClick(e)) return;
                    e.preventDefault();
                    onBrowseInventory();
                  }}
                  className="text-amber-400 hover:text-amber-300 underline underline-offset-4 font-medium"
                >
                  used sports cars for sale in Europe
                </a>{' '}
                to pick a vehicle for transport.
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-1">
                <a
                  href={getWhatsAppLink(
                    'Hello RS4 Cars, I would like help with EU export paperwork and door-to-door delivery.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ga-event="whatsapp_click"
                  data-ga-location="eu_export_landing_hero"
                  onClick={() =>
                    trackLeadEvent('whatsapp_click', {
                      location: 'eu_export_landing_hero',
                      label: 'WhatsApp Us',
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>WhatsApp Us</span>
                </a>

                <a
                  href={SITE_CONFIG.phoneHref}
                  data-ga-event="call_click"
                  data-ga-location="eu_export_landing_hero"
                  onClick={() =>
                    trackLeadEvent('call_click', {
                      location: 'eu_export_landing_hero',
                      label: SITE_CONFIG.phoneDisplay,
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-white text-sm font-semibold transition-colors whitespace-nowrap tabular-nums"
                >
                  <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{SITE_CONFIG.phoneDisplay}</span>
                </a>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-neutral-800/80 text-xs">
                <div>
                  <p className="text-lg sm:text-xl font-bold text-white tabular-nums">1–7 days</p>
                  <p className="text-neutral-400 mt-0.5">Typical EU transit</p>
                </div>
                <div>
                  <p className="text-lg sm:text-xl font-bold text-white">0% B2B</p>
                  <p className="text-neutral-400 mt-0.5">Eligible VAT export</p>
                </div>
                <div>
                  <p className="text-lg sm:text-xl font-bold text-white">100%</p>
                  <p className="text-neutral-400 mt-0.5">CMR insured carriers</p>
                </div>
              </div>
            </div>

            {/* Right Prominent Instant Quote Form */}
            <div className="lg:col-span-6">
              <div
                id="export-quote-form"
                className="p-6 sm:p-8 rounded-2xl bg-neutral-900 border border-neutral-800 shadow-xl"
              >
                <div className="mb-6">
                  <h2 className="text-xl font-bold text-white font-display">
                    Request Export Quote
                  </h2>
                  <p className="text-xs sm:text-sm text-neutral-400 mt-1">
                    Get an exact EUR transport and export paperwork quote. {SITE_CONFIG.responseTimeNote}.
                  </p>
                </div>

                {submittedRef ? (
                  <div className="py-6 text-center space-y-4">
                    <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                    <div>
                      <h3 className="text-lg font-bold text-white">
                        Quote Request Received ({submittedRef})
                      </h3>
                      <p className="text-sm text-neutral-300 mt-1.5 max-w-md mx-auto">
                        We are preparing your {deliveryType.toLowerCase()} quote to {destinationCountry} and will follow up within 1 hour.
                      </p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-2.5 justify-center pt-2">
                      <a
                        href={getWhatsAppLink(
                          `Hello RS4 Cars, I submitted export quote ${submittedRef} for ${carOfInterest || 'a vehicle'} to ${destinationCountry} (${deliveryType}).`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-ga-event="whatsapp_click"
                        data-ga-location="eu_export_form_confirmation"
                        onClick={() =>
                          trackLeadEvent('whatsapp_click', {
                            location: 'eu_export_form_confirmation',
                            destinationCountry,
                            deliveryType,
                          })
                        }
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Fast-Track on WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmittedRef(null);
                          setCarOfInterest('');
                        }}
                        className="px-5 py-3 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-white text-sm font-semibold"
                      >
                        Send Another Request
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleQuoteSubmit} className="space-y-4">
                    {errorMsg && (
                      <div className="p-3 rounded-xl bg-amber-950/50 border border-amber-700/60 text-amber-200 text-xs flex items-start gap-2">
                        <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-400" />
                        <span>{errorMsg}</span>
                      </div>
                    )}

                    <div>
                      <label htmlFor="export-car" className="block text-xs font-medium text-neutral-300 mb-1.5">
                        Car of Interest (optional)
                      </label>
                      <input
                        id="export-car"
                        type="text"
                        value={carOfInterest}
                        onChange={(e) => setCarOfInterest(e.target.value)}
                        placeholder="e.g. 2024 Audi RS6 Avant or Porsche Macan GTS"
                        className="w-full px-3.5 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    <div>
                      <label htmlFor="export-country" className="block text-xs font-medium text-neutral-300 mb-1.5">
                        Destination Country *
                      </label>
                      <select
                        id="export-country"
                        value={destinationCountry}
                        onChange={(e) => setDestinationCountry(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-sm text-white focus:outline-none focus:border-amber-500"
                      >
                        {EU_DESTINATIONS.map((country) => (
                          <option key={country} value={country}>
                            {country}
                          </option>
                        ))}
                      </select>
                    </div>

                    <fieldset>
                      <legend className="block text-xs font-medium text-neutral-300 mb-1.5">
                        Delivery Type *
                      </legend>
                      <div className="grid grid-cols-2 gap-2.5">
                        {(['Enclosed Transport', 'Open Transport'] as const).map((option) => {
                          const active = deliveryType === option;
                          return (
                            <label
                              key={option}
                              className={`flex items-center justify-center text-center px-3 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold cursor-pointer transition-colors ${
                                active
                                  ? 'bg-amber-500/15 border-amber-500 text-amber-400'
                                  : 'bg-neutral-950 border-neutral-800 text-neutral-300 hover:border-neutral-700'
                              }`}
                            >
                              <input
                                type="radio"
                                name="deliveryType"
                                value={option}
                                checked={active}
                                onChange={() => setDeliveryType(option)}
                                className="sr-only"
                              />
                              <span>{option === 'Enclosed Transport' ? 'Enclosed' : 'Open Transport'}</span>
                            </label>
                          );
                        })}
                      </div>
                    </fieldset>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label htmlFor="export-name" className="block text-xs font-medium text-neutral-300 mb-1.5">
                          Name *
                        </label>
                        <input
                          id="export-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your full name"
                          className="w-full px-3.5 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-amber-500"
                        />
                      </div>

                      <div>
                        <label htmlFor="export-contact" className="block text-xs font-medium text-neutral-300 mb-1.5">
                          Email or WhatsApp *
                        </label>
                        <input
                          id="export-contact"
                          type="text"
                          required
                          value={contact}
                          onChange={(e) => setContact(e.target.value)}
                          placeholder="you@domain.com or +49..."
                          className="w-full px-3.5 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-amber-500"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      data-ga-event="export_quote_submit"
                      data-ga-location="eu_export_landing_hero_form"
                      className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-neutral-950 text-sm font-bold transition-colors"
                    >
                      <Send className="w-4 h-4 shrink-0" />
                      <span>{isSubmitting ? 'Sending Request...' : 'Request Export Quote'}</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Step Export Process (Plain HTML Ordered List) */}
      <section aria-labelledby="export-process-heading" className="py-16 sm:py-20 border-b border-neutral-800/80 bg-neutral-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold text-amber-400 tracking-wide mb-2">
              How Buying from Abroad Works
            </p>
            <h2 id="export-process-heading" className="text-2xl sm:text-4xl font-bold text-white font-display tracking-tight">
              4-Step European Export Process
            </h2>
            <p className="text-sm sm:text-base text-neutral-400 mt-2">
              Transparent remote purchasing from our Amsterdam hub to your driveway in four clear stages.
            </p>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map(({ num, title, description, icon: Icon }) => (
              <li
                key={num}
                className="p-6 rounded-2xl bg-neutral-950 border border-neutral-800 flex flex-col gap-4"
              >
                <div className="flex items-center justify-between">
                  <Icon className="w-6 h-6 text-amber-400" />
                  <span className="text-xs font-semibold text-neutral-500 tabular-nums">
                    Step {num}
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white leading-snug">{title}</h3>
                  <p className="text-sm text-neutral-400 mt-2 leading-relaxed">{description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* EU Countries & Typical Delivery Notes */}
      <section aria-labelledby="eu-regions-heading" className="py-16 sm:py-20 border-b border-neutral-800/80 bg-neutral-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-amber-400 tracking-wide mb-2">
              Cross-Border Coverage
            </p>
            <h2 id="eu-regions-heading" className="text-2xl sm:text-3xl font-bold text-white font-display tracking-tight">
              EU Countries &amp; Typical Delivery Notes
            </h2>
            <p className="text-sm text-neutral-400 mt-2">
              Weekly insured carrier departures from Amsterdam covering major European destinations.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-neutral-800">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-neutral-900 border-b border-neutral-800 text-xs uppercase tracking-wider text-neutral-400">
                  <th className="py-3.5 px-5 font-semibold">Destination</th>
                  <th className="py-3.5 px-5 font-semibold">Typical Transit</th>
                  <th className="py-3.5 px-5 font-semibold">Documentation &amp; Handover</th>
                  <th className="py-3.5 px-5 font-semibold">Carrier Options</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-800/80 bg-neutral-950">
                {DELIVERY_REGIONS.map((item) => (
                  <tr key={item.region} className="hover:bg-neutral-900/40 transition-colors">
                    <td className="py-4 px-5 font-semibold text-white whitespace-nowrap">
                      {item.region}
                    </td>
                    <td className="py-4 px-5 text-amber-400 font-semibold tabular-nums whitespace-nowrap">
                      {item.transit}
                    </td>
                    <td className="py-4 px-5 text-neutral-300 leading-relaxed min-w-[260px]">
                      {item.docs}
                    </td>
                    <td className="py-4 px-5 text-neutral-400 whitespace-nowrap">
                      {item.transport}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-5 text-xs text-neutral-400 leading-relaxed max-w-4xl">
            <strong className="text-neutral-200">Tax &amp; registration disclaimer:</strong> Exact local import taxes, CO2/environmental levies, customs duties (for non-EU destinations such as Norway and Switzerland), and national registration fees depend on the destination country and vehicle specifications. We provide full documentation and guidance prior to dispatch, but final local registration taxes are settled directly in the destination jurisdiction.
          </p>
        </div>
      </section>

      {/* SEO-Friendly Plain HTML FAQ Accordion (<details>/<summary>) */}
      <section aria-labelledby="export-faq-heading" className="py-16 sm:py-20 bg-neutral-900/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="mb-10">
            <p className="text-xs font-semibold text-amber-400 tracking-wide mb-2">
              Buyer Questions
            </p>
            <h2 id="export-faq-heading" className="text-2xl sm:text-3xl font-bold text-white font-display tracking-tight">
              Frequently Asked Questions About EU Car Export
            </h2>
          </div>

          <div className="space-y-3">
            {EU_EXPORT_FAQS.map((faq, idx) => (
              <details
                key={faq.question}
                open={idx === 0}
                className="group rounded-2xl bg-neutral-950 border border-neutral-800 open:border-neutral-700 transition-colors"
              >
                <summary className="list-none cursor-pointer px-5 py-4 sm:px-6 sm:py-5 flex items-center justify-between gap-4 text-sm sm:text-base font-semibold text-white [&::-webkit-details-marker]:hidden">
                  <span>{faq.question}</span>
                  <ChevronDown className="w-5 h-5 text-amber-400 shrink-0 transition-transform duration-200 group-open:rotate-180" />
                </summary>
                <div className="px-5 pb-5 sm:px-6 sm:pb-6 text-sm text-neutral-300 leading-relaxed border-t border-neutral-800/80 pt-4">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>

          {/* Bottom Conversion Row */}
          <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-neutral-950 border border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div>
              <h3 className="text-lg font-bold text-white">Ready to ship your next car?</h3>
              <p className="text-sm text-neutral-400 mt-1">
                Browse current EUR-priced stock or speak directly with our export desk.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2.5 shrink-0">
              <a
                href={withLocalePrefix('/inventory/', locale)}
                onClick={(e) => {
                  if (isModifiedClick(e)) return;
                  e.preventDefault();
                  onBrowseInventory();
                }}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 text-sm font-bold transition-colors whitespace-nowrap"
              >
                <span>Used sports cars for sale</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={getWhatsAppLink(
                  'Hello RS4 Cars, I have a question about exporting a car from the Netherlands.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                data-ga-event="whatsapp_click"
                data-ga-location="eu_export_landing_bottom"
                onClick={() =>
                  trackLeadEvent('whatsapp_click', {
                    location: 'eu_export_landing_bottom',
                    label: 'WhatsApp Us',
                  })
                }
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
