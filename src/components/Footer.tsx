import React from 'react';
import {
  Car as CarIcon,
  ArrowUp,
  Code2,
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
} from 'lucide-react';
import {
  getSectionPath,
  isModifiedClick,
  navigateTo,
  withLocalePrefix,
} from '../utils/router';
import {
  SITE_CONFIG,
  getWhatsAppLink,
  type SupportedLocale,
} from '../config/site';
import { trackLeadEvent } from '../utils/tracking';
import type { SiteTranslations } from '../i18n/translations';

interface FooterProps {
  locale: SupportedLocale;
  t: SiteTranslations;
  onScrollToSection: (sectionId: string) => void;
  onOpenSeoInspector: () => void;
  onOpenLegal: (mode: 'vat-terms' | 'privacy') => void;
}

export const Footer: React.FC<FooterProps> = ({
  locale,
  t,
  onScrollToSection,
  onOpenSeoInspector,
  onOpenLegal,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-neutral-950 border-t border-neutral-800 text-xs text-neutral-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-24 md:pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
          {/* Brand & Address */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-amber-500 flex items-center justify-center text-neutral-950 font-bold shrink-0">
                <CarIcon className="w-5 h-5 stroke-[2.2]" />
              </div>
              <span className="text-lg font-bold text-white font-display">
                RS4 <span className="text-amber-400">Cars</span>
              </span>
            </div>

            <p className="text-neutral-400 text-xs leading-relaxed">
              Inspected used and performance cars sourced for buyers across Europe. Transparent EUR pricing, full COC & export support, and insured door-to-door delivery from the Netherlands.
            </p>

            <div className="flex items-start gap-2 text-xs text-neutral-300">
              <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <address className="not-italic leading-relaxed">
                {SITE_CONFIG.address.streetAddress}
                <br />
                {SITE_CONFIG.address.postalCode} {SITE_CONFIG.address.addressLocality},{' '}
                {SITE_CONFIG.address.countryName}
              </address>
            </div>
          </div>

          {/* Business Hours */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-xs tracking-wide flex items-center gap-2">
              <Clock className="w-4 h-4 text-amber-400 shrink-0" />
              <span>{t.footer.hoursTitle}</span>
            </h4>
            <ul className="space-y-2 text-xs">
              {SITE_CONFIG.businessHours.map((row) => (
                <li key={row.days} className="flex items-baseline justify-between gap-4 border-b border-neutral-800/70 pb-1.5">
                  <span className="text-neutral-400">{row.days}</span>
                  <span className="text-neutral-200 tabular-nums whitespace-nowrap">{row.hours}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-xs tracking-wide">
              {t.footer.contactTitle}
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a
                  href={SITE_CONFIG.phoneHref}
                  data-ga-event="call_click"
                  data-ga-location="footer"
                  onClick={() =>
                    trackLeadEvent('call_click', {
                      location: 'footer',
                      label: SITE_CONFIG.phoneDisplay,
                    })
                  }
                  className="inline-flex items-center gap-2 text-neutral-200 hover:text-amber-400 transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{SITE_CONFIG.phoneDisplay}</span>
                </a>
                <p className="text-[11px] text-neutral-500 pl-6">{SITE_CONFIG.responseTimeNote}</p>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-2 text-neutral-200 hover:text-amber-400 transition-colors"
                >
                  <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ga-event="whatsapp_click"
                  data-ga-location="footer"
                  onClick={() =>
                    trackLeadEvent('whatsapp_click', {
                      location: 'footer',
                      label: `WhatsApp ${SITE_CONFIG.whatsappDisplay}`,
                    })
                  }
                  className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 font-medium transition-colors tabular-nums"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>WhatsApp: {SITE_CONFIG.whatsappDisplay}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Navigation & Transparency / Legal */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-xs tracking-wide">
              {t.footer.legalTitle}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a
                  href={withLocalePrefix('/', locale)}
                  onClick={(e) => {
                    if (isModifiedClick(e)) return;
                    e.preventDefault();
                    onScrollToSection('hero');
                  }}
                  className="hover:text-amber-400 transition-colors"
                >
                  Used and performance cars Europe
                </a>
              </li>
              <li>
                <a
                  href={withLocalePrefix('/inventory/', locale)}
                  onClick={(e) => {
                    if (isModifiedClick(e)) return;
                    e.preventDefault();
                    onScrollToSection('inventory');
                  }}
                  className="hover:text-amber-400 transition-colors"
                >
                  Used sports cars for sale
                </a>
              </li>
              <li>
                <a
                  href={withLocalePrefix('/eu-export-delivery/', locale)}
                  onClick={(e) => {
                    if (isModifiedClick(e)) return;
                    e.preventDefault();
                    onScrollToSection('export-delivery');
                  }}
                  className="hover:text-amber-400 transition-colors"
                >
                  EU car export and delivery
                </a>
              </li>
              <li>
                <a
                  href={withLocalePrefix('/vat-export-terms', locale)}
                  onClick={(e) => {
                    if (isModifiedClick(e)) return;
                    e.preventDefault();
                    navigateTo(withLocalePrefix('/vat-export-terms', locale));
                    onOpenLegal('vat-terms');
                  }}
                  className="text-neutral-200 hover:text-amber-400 transition-colors underline underline-offset-4"
                >
                  {t.footer.vatTerms}
                </a>
              </li>
              <li>
                <a
                  href={withLocalePrefix('/privacy-policy', locale)}
                  onClick={(e) => {
                    if (isModifiedClick(e)) return;
                    e.preventDefault();
                    navigateTo(withLocalePrefix('/privacy-policy', locale));
                    onOpenLegal('privacy');
                  }}
                  className="text-neutral-200 hover:text-amber-400 transition-colors underline underline-offset-4"
                >
                  {t.footer.privacyPolicy}
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenSeoInspector}
                  className="inline-flex items-center gap-1.5 text-neutral-400 hover:text-amber-400 transition-colors pt-1"
                >
                  <Code2 className="w-3.5 h-3.5" />
                  <span>SEO Schema &amp; Metadata</span>
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 border-t border-neutral-800/80 flex flex-wrap items-center justify-between gap-3 text-[11px] text-neutral-500">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.legalName} · KvK {SITE_CONFIG.kvkNumber} · VAT {SITE_CONFIG.vatNumber}
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1 text-neutral-400 hover:text-white transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
