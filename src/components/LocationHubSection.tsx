import React from 'react';
import {
  MapPin,
  ShieldCheck,
  Clock,
  Phone,
  Mail,
  Truck,
  Award,
  FileCheck2,
  MessageCircle,
} from 'lucide-react';
import { SITE_CONFIG, getWhatsAppLink } from '../config/site';
import { trackLeadEvent } from '../utils/tracking';

export const LocationHubSection: React.FC = () => {
  return (
    <section id="location-hub" className="py-16 border-t border-neutral-800 bg-neutral-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Why Netherlands for All of Europe */}
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold">
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              <span>Headquarters: Amsterdam & Port of Rotterdam, Netherlands</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-extrabold text-white font-mono leading-tight">
              Why the Netherlands as Europe’s Premier Transatlantic Vehicle Hub?
            </h2>

            <p className="text-sm text-neutral-300 leading-relaxed">
              Anchored by the Port of Rotterdam—Europe’s largest maritime gateway—and our Amsterdam Central Showroom just minutes from Schiphol Airport, RS4 Cars serves buyers across all of Europe. We handle customs clearance, EU homologation, and insured enclosed carrier delivery to every corner of the continent.
            </p>

            {/* Hub Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              <div className="p-3.5 rounded-xl bg-neutral-950 border border-neutral-800">
                <div className="flex items-center gap-2 text-amber-400 font-bold text-xs mb-1">
                  <Truck className="w-4 h-4 shrink-0" />
                  <span>Port of Rotterdam Express Terminal</span>
                </div>
                <p className="text-[11px] text-neutral-400 leading-snug">
                  Direct customs clearance from container & Ro-Ro vessels arriving weekly from Yokohama, Japan and Los Angeles/Baltimore, USA.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-neutral-950 border border-neutral-800">
                <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs mb-1">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>RDW & EU Type Approval Center</span>
                </div>
                <p className="text-[11px] text-neutral-400 leading-snug">
                  Full EU Certificate of Conformity (CoC), RDW individual homologation, E-mark amber lighting conversion, and Euro 6d emissions compliance.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-neutral-950 border border-neutral-800">
                <div className="flex items-center gap-2 text-blue-400 font-bold text-xs mb-1">
                  <Award className="w-4 h-4 shrink-0" />
                  <span>36-Month Pan-European Warranty</span>
                </div>
                <p className="text-[11px] text-neutral-400 leading-snug">
                  Covers hybrid batteries, electric drive units, and V8 powertrains at authorized service workshops throughout the EU, UK, and Switzerland.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-neutral-950 border border-neutral-800">
                <div className="flex items-center gap-2 text-purple-400 font-bold text-xs mb-1">
                  <FileCheck2 className="w-4 h-4 shrink-0" />
                  <span>0% EU B2B & Pan-EU Registration</span>
                </div>
                <p className="text-[11px] text-neutral-400 leading-snug">
                  Seamless Intra-Community EU VAT invoicing (0% net for registered EU businesses) plus export transit plates and doorstep European transport.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Physical Showroom Card & Hours */}
          <div className="lg:col-span-5">
            <div className="p-6 rounded-2xl bg-neutral-950 border border-neutral-800 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />

              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-800 pb-4 mb-4">
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-wider text-amber-500 font-bold">
                    Official European Flagship
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-white">RS4 Cars Europe B.V.</h3>
                </div>
                <span className="text-xs px-2.5 py-1 rounded bg-emerald-950 border border-emerald-800 text-emerald-400 font-mono whitespace-nowrap">
                  Open Today
                </span>
              </div>

              <div className="space-y-3.5 text-xs text-neutral-300">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white">Flagship Showroom & Port Hub</strong>
                    <p className="text-neutral-400">Arena Boulevard 220, 1101 DJ Amsterdam, Netherlands</p>
                    <p className="text-[10px] text-neutral-500 font-mono mt-0.5">15 mins from Schiphol Airport (AMS) • Port Logistics: Waalhaven, Rotterdam</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white">Showroom & European Test Drive Hours</strong>
                    <p className="text-neutral-400">Monday - Friday: 08:30 – 19:00 CET</p>
                    <p className="text-neutral-400">Saturday: 09:30 – 17:00 CET</p>
                    <p className="text-[10px] text-neutral-500">Sunday: Private Fly-In & VIP Appointments</p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                  <div>
                    <strong className="text-white">Pan-European Desk: </strong>
                    <a href={SITE_CONFIG.phoneHref} className="font-mono text-neutral-300 hover:text-amber-400 transition-colors tabular-nums">{SITE_CONFIG.phoneDisplay}</a>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                  <div>
                    <strong className="text-white">WhatsApp: </strong>
                    <a
                      href={getWhatsAppLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-ga-event="whatsapp_click"
                      data-ga-location="location_hub"
                      onClick={() =>
                        trackLeadEvent('whatsapp_click', {
                          location: 'location_hub',
                          label: `WhatsApp ${SITE_CONFIG.whatsappDisplay}`,
                        })
                      }
                      className="font-mono text-emerald-400 hover:text-emerald-300 transition-colors tabular-nums"
                    >
                      {SITE_CONFIG.whatsappDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-purple-400 shrink-0" />
                  <div>
                    <strong className="text-white">European Sales: </strong>
                    <a href="mailto:sales@rs4cars.com" className="font-mono text-neutral-300 hover:text-amber-400 transition-colors">sales@rs4cars.com</a>
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-neutral-800 flex flex-wrap items-center justify-between gap-2 text-[11px] text-neutral-400">
                <span>Delivery Hubs Across Europe:</span>
                <span className="font-mono text-neutral-200">Rotterdam • Brussels • Paris • Munich • Zurich • Milan</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
