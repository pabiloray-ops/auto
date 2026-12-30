import React from 'react';
import {
  ArrowRight,
  MessageCircle,
  FileText,
  ShieldCheck,
  Truck,
  FileCheck2,
  BadgeEuro,
} from 'lucide-react';
import heroBmwImage from '../assets/images/pexels-mikebird-892522.jpg';
import { getWhatsAppLink } from '../config/site';
import { trackLeadEvent } from '../utils/tracking';
import type { SiteTranslations } from '../i18n/translations';
import { isModifiedClick } from '../utils/router';

interface HeroSectionProps {
  t: SiteTranslations;
  onBrowseStock: () => void;
  onRequestExportQuote: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  t,
  onBrowseStock,
  onRequestExportQuote,
}) => {
  const trustItems = [
    { label: t.trust[0], icon: ShieldCheck },
    { label: t.trust[1], icon: Truck },
    { label: t.trust[2], icon: FileCheck2 },
    { label: t.trust[3], icon: BadgeEuro },
  ];

  return (
    <>
      <section
        id="hero"
        className="relative w-full bg-neutral-950 md:min-h-[580px] lg:min-h-[620px] flex flex-col md:flex-row md:items-center overflow-hidden border-b border-neutral-800/80"
      >
        {/* Hero Photography: clean unobstructed showcase on mobile, full-bleed backdrop on md+ */}
        <div className="relative w-full aspect-[3/2] max-h-[380px] md:max-h-none md:aspect-auto md:absolute md:inset-0 z-0 overflow-hidden bg-neutral-950">
          <img
            src={heroBmwImage}
            alt="Black BMW performance coupe front three-quarter view at RS4 Cars Europe"
            loading="eager"
            fetchPriority="high"
            className="w-full h-full object-cover object-[center_72%] md:object-[center_60%]"
          />
          {/* Mobile: subtle bottom fade blending the road cleanly into the dark copy area */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-neutral-950 via-neutral-950/35 to-transparent md:hidden" />
          {/* Desktop: measured contrast scrims for legible left-aligned typography */}
          <div className="pointer-events-none hidden md:block absolute inset-0 bg-gradient-to-r from-neutral-950/92 via-neutral-950/70 to-neutral-950/30" />
          <div className="pointer-events-none hidden md:block absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-neutral-950/40" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-2 pb-10 md:py-20 w-full">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-amber-400 tracking-wide mb-2.5 md:mb-4">
              {t.hero.eyebrow}
            </p>

            <h1 className="text-[1.75rem] sm:text-4xl md:text-5xl lg:text-[3.25rem] font-bold tracking-tight text-white font-display leading-[1.12] md:leading-[1.1] [text-wrap:balance]">
              {t.hero.h1}
            </h1>

            <p className="mt-3 md:mt-5 text-sm sm:text-base text-neutral-300 md:text-neutral-200 max-w-xl leading-relaxed">
              {t.hero.subtitle}
            </p>

            {/* Three Clear Primary CTAs */}
            <div className="mt-6 md:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
              <a
                href="/inventory/"
                onClick={(e) => {
                  if (isModifiedClick(e)) return;
                  e.preventDefault();
                  onBrowseStock();
                }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 text-sm font-bold transition-colors whitespace-nowrap"
              >
                <span>{t.hero.ctaBrowse}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>

              <button
                type="button"
                data-ga-event="export_quote_open"
                data-ga-location="hero_cta"
                onClick={() => {
                  trackLeadEvent('export_quote_open', {
                    location: 'hero_cta',
                    label: t.hero.ctaQuote,
                  });
                  onRequestExportQuote();
                }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-xl bg-neutral-900/90 hover:bg-neutral-800 border border-neutral-600 text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <FileText className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{t.hero.ctaQuote}</span>
              </button>

              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                data-ga-event="whatsapp_click"
                data-ga-location="hero_cta"
                onClick={() =>
                  trackLeadEvent('whatsapp_click', {
                    location: 'hero_cta',
                    label: t.hero.ctaWhatsApp,
                  })
                }
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold transition-colors whitespace-nowrap shadow-lg shadow-emerald-950/50"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>{t.hero.ctaWhatsApp}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Trust Badges Strip (4-item full-width band right below hero) */}
      <section aria-label="Trust guarantees" className="bg-neutral-900/60 border-b border-neutral-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {trustItems.map(({ label, icon: Icon }) => (
              <div key={label} className="flex items-center gap-3">
                <Icon className="w-5 h-5 text-amber-400 shrink-0" />
                <span className="text-xs sm:text-sm font-semibold text-neutral-100 leading-tight">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
