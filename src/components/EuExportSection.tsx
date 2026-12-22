import React from 'react';
import {
  FileCheck2,
  Truck,
  ShieldCheck,
  MessageCircle,
  FileText,
  ArrowRight,
} from 'lucide-react';
import { getWhatsAppLink, type SupportedLocale } from '../config/site';
import { trackLeadEvent } from '../utils/tracking';
import { isModifiedClick, withLocalePrefix } from '../utils/router';
import type { SiteTranslations } from '../i18n/translations';

interface EuExportSectionProps {
  locale: SupportedLocale;
  t: SiteTranslations;
  onRequestExportQuote: () => void;
  onOpenExportPage: () => void;
}

export const EuExportSection: React.FC<EuExportSectionProps> = ({
  locale,
  t,
  onRequestExportQuote,
  onOpenExportPage,
}) => {
  const pillars = [
    {
      number: '01',
      title: 'COC & Export Paperwork Handled',
      description:
        'We prepare every document needed for local registration in your country: official EU Certificate of Conformity (COC), RDW export deregistration, temporary transit plates, and compliant net (0% B2B) or margin EUR invoices.',
      icon: FileCheck2,
    },
    {
      number: '02',
      title: 'Insured Enclosed EU Transport',
      description:
        'Vehicles leave our Amsterdam hub on fully insured single-car enclosed or multi-car carriers with live tracking and photo handover reports at pickup and delivery to your door.',
      icon: Truck,
    },
    {
      number: '03',
      title: 'Pan-European Warranty Coverage',
      description:
        'Every car passes a comprehensive mechanical, diagnostic, and paint-depth inspection before release. Optional and standard warranty plans are honored at authorized service centers across the EU.',
      icon: ShieldCheck,
    },
  ];

  const transitZones = [
    { region: 'Netherlands & Belgium', window: '1 – 2 business days' },
    { region: 'Germany, France & Luxembourg', window: '2 – 4 business days' },
    { region: 'Austria, Denmark & Czechia', window: '3 – 5 business days' },
    { region: 'Spain, Italy, Sweden & Poland', window: '4 – 7 business days' },
  ];

  return (
    <section
      id="export-delivery"
      aria-labelledby="export-delivery-heading"
      className="py-16 sm:py-20 border-b border-neutral-800/80 bg-neutral-900/35"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold text-amber-400 tracking-wide mb-2">
            {t.exportSection.eyebrow}
          </p>
          <h2
            id="export-delivery-heading"
            className="text-2xl sm:text-4xl font-bold text-white font-display tracking-tight [text-wrap:balance]"
          >
            {t.exportSection.title}
          </h2>
          <p className="text-sm sm:text-base text-neutral-300 mt-3 leading-relaxed">
            {t.exportSection.subtitle}
          </p>
        </div>

        {/* 3 Export Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {pillars.map(({ number, title, description, icon: Icon }) => (
            <div
              key={number}
              className="p-6 rounded-2xl bg-neutral-950 border border-neutral-800 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <Icon className="w-6 h-6 text-amber-400" />
                  <span className="text-xs font-semibold text-neutral-500 tabular-nums">
                    {number}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white leading-snug">
                  {title}
                </h3>
                <p className="text-sm text-neutral-400 mt-2.5 leading-relaxed">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Estimated Door-to-Door Transit Schedule + Conversion CTAs */}
        <div className="mt-10 pt-8 border-t border-neutral-800 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <h3 className="text-sm font-bold text-white mb-4">
              Typical Door-to-Door Delivery Windows from Amsterdam, NL
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
              {transitZones.map((zone) => (
                <div
                  key={zone.region}
                  className="flex items-baseline justify-between gap-3 py-2 border-b border-neutral-800/80 text-sm"
                >
                  <span className="text-neutral-300">{zone.region}</span>
                  <span className="text-amber-400 font-semibold tabular-nums whitespace-nowrap">
                    {zone.window}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col items-stretch sm:items-end gap-3">
            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto lg:justify-end">
              <button
                type="button"
                data-ga-event="export_quote_open"
                data-ga-location="homepage_export_section"
                onClick={() => {
                  trackLeadEvent('export_quote_open', {
                    location: 'homepage_export_section',
                    label: t.exportSection.ctaQuote,
                  });
                  onRequestExportQuote();
                }}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 text-sm font-bold transition-colors whitespace-nowrap"
              >
                <FileText className="w-4 h-4 shrink-0" />
                <span>{t.exportSection.ctaQuote}</span>
              </button>

              <a
                href={getWhatsAppLink(
                  'Hello RS4 Cars, I would like an EU export and door-to-door delivery quote to my country.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                data-ga-event="whatsapp_click"
                data-ga-location="homepage_export_section"
                onClick={() =>
                  trackLeadEvent('whatsapp_click', {
                    location: 'homepage_export_section',
                    label: t.exportSection.ctaWhatsApp,
                  })
                }
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>{t.exportSection.ctaWhatsApp}</span>
              </a>
            </div>

            <a
              href={withLocalePrefix('/eu-export-delivery/', locale)}
              onClick={(e) => {
                if (isModifiedClick(e)) return;
                e.preventDefault();
                onOpenExportPage();
              }}
              className="inline-flex items-center justify-center sm:justify-end gap-1.5 text-sm font-semibold text-amber-400 hover:text-amber-300 transition-colors whitespace-nowrap"
            >
              <span>View full EU export &amp; delivery guide</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
