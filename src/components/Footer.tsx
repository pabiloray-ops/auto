import React from 'react';
import {
  Car as CarIcon,
  ShieldCheck,
  ArrowUp,
  Code2,
} from 'lucide-react';
import { getSectionPath, isModifiedClick, navigateTo } from '../utils/router';

interface FooterProps {
  onScrollToSection: (sectionId: string) => void;
  onOpenSeoInspector: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onScrollToSection, onOpenSeoInspector }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-neutral-950 border-t border-neutral-800 text-xs text-neutral-400">
      {/* Container arrivals ticker */}
      <div className="bg-neutral-900/90 border-b border-neutral-800 py-3 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-start sm:items-center gap-2 text-neutral-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse mt-1 sm:mt-0 shrink-0" />
            <div>
              <span className="font-semibold text-white">Port of Rotterdam Import Log: </span>
              <span>Vessel "Tokyo Highway" docked at Waalhaven with 42x Toyota RAV4 Prime & Lexus RX units. EU homologation underway.</span>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenSeoInspector}
            className="flex items-center gap-1.5 text-amber-400 hover:text-amber-300 text-xs font-mono font-medium underline whitespace-nowrap"
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>Inspect SEO Schema.org & Meta</span>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 sm:pt-12 pb-24 md:pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-10">
          {/* Brand & Amsterdam HQ */}
          <div className="lg:col-span-2 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-neutral-950 font-bold">
                <CarIcon className="w-5 h-5 stroke-[2.2]" />
              </div>
              <span className="text-lg font-bold text-white font-mono">
                Global<span className="text-amber-500">AutoDrive</span>
              </span>
            </div>

            <p className="text-neutral-400 text-xs leading-relaxed max-w-sm">
              GlobalAutoDrive Europe B.V. is Europe’s premier marketplace headquartered in the Netherlands, connecting buyers across the EU, UK, Switzerland, and Scandinavia with high-demand SUVs, sedans, and performance cars from Japan, America, and Europe.
            </p>

            <div className="space-y-1 text-[11px] text-neutral-400 font-mono">
              <p>Showroom: Arena Boulevard 220, 1101 DJ Amsterdam, Netherlands</p>
              <p>Logistics & Delivery: Rotterdam Port • Brussels • Paris • Munich • Zurich • Milan</p>
              <p>Hotline: +31 (0) 20 894 3100 • amsterdam@globalautodrive.eu</p>
            </div>
          </div>

          {/* Vehicle Segments */}
          <div>
            <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-3 font-mono">
              Vehicle Segments
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a
                  href="/inventory?segment=SUV"
                  onClick={(e) => {
                    if (isModifiedClick(e)) return;
                    e.preventDefault();
                    navigateTo('/inventory?segment=SUV');
                    document.getElementById('inventory')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="hover:text-amber-400 transition-colors"
                >
                  Popular SUVs (PHEV & Hybrid)
                </a>
              </li>
              <li>
                <a
                  href="/inventory?segment=Sedan"
                  onClick={(e) => {
                    if (isModifiedClick(e)) return;
                    e.preventDefault();
                    navigateTo('/inventory?segment=Sedan');
                    document.getElementById('inventory')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="hover:text-amber-400 transition-colors"
                >
                  Executive Sedans & EVs
                </a>
              </li>
              <li>
                <a
                  href="/inventory?segment=Coupe"
                  onClick={(e) => {
                    if (isModifiedClick(e)) return;
                    e.preventDefault();
                    navigateTo('/inventory?segment=Coupe');
                    document.getElementById('inventory')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="hover:text-amber-400 transition-colors"
                >
                  American Muscle & V8 Coupes
                </a>
              </li>
              <li>
                <a
                  href="/inventory?segment=Estate"
                  onClick={(e) => {
                    if (isModifiedClick(e)) return;
                    e.preventDefault();
                    navigateTo('/inventory?segment=Estate');
                    document.getElementById('inventory')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="hover:text-amber-400 transition-colors"
                >
                  European Touring Estates
                </a>
              </li>
              <li>
                <a
                  href="/inventory?segment=Crossover"
                  onClick={(e) => {
                    if (isModifiedClick(e)) return;
                    e.preventDefault();
                    navigateTo('/inventory?segment=Crossover');
                    document.getElementById('inventory')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="hover:text-amber-400 transition-colors"
                >
                  800V Electric Crossovers
                </a>
              </li>
            </ul>
          </div>

          {/* Continents & Origins */}
          <div>
            <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-3 font-mono">
              Regional Origins
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href={getSectionPath('continents')} onClick={(e) => { if (isModifiedClick(e)) return; e.preventDefault(); onScrollToSection('continents'); }} className="hover:text-amber-400 transition-colors">
                  🇯🇵 Japan (Toyota, Lexus, Mazda, Honda)
                </a>
              </li>
              <li>
                <a href={getSectionPath('continents')} onClick={(e) => { if (isModifiedClick(e)) return; e.preventDefault(); onScrollToSection('continents'); }} className="hover:text-amber-400 transition-colors">
                  🇺🇸 North America (Tesla, Ford, Cadillac, Jeep)
                </a>
              </li>
              <li>
                <a href={getSectionPath('continents')} onClick={(e) => { if (isModifiedClick(e)) return; e.preventDefault(); onScrollToSection('continents'); }} className="hover:text-amber-400 transition-colors">
                  🇪🇺 Europe (Porsche, BMW, Audi)
                </a>
              </li>
              <li>
                <a href={getSectionPath('continents')} onClick={(e) => { if (isModifiedClick(e)) return; e.preventDefault(); onScrollToSection('continents'); }} className="hover:text-amber-400 transition-colors">
                  🇰🇷 South Korea (Hyundai N Track EVs)
                </a>
              </li>
              <li>
                <a href={getSectionPath('blog')} onClick={(e) => { if (isModifiedClick(e)) return; e.preventDefault(); onScrollToSection('blog'); }} className="hover:text-amber-400 transition-colors">
                  Expert Reviews & Import Blog
                </a>
              </li>
            </ul>
          </div>

          {/* Legal & European Compliance */}
          <div>
            <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-3 font-mono">
              European Compliance
            </h4>
            <ul className="space-y-2 text-xs">
              <li className="flex items-center gap-1.5 text-emerald-400 font-medium">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>RDW & EU WVTA Certified</span>
              </li>
              <li>
                <span>0% Intra-EU B2B VAT Supply</span>
              </li>
              <li>
                <span>Euro 6d Zero-Emission Zone Ready</span>
              </li>
              <li>
                <span>36-Month Pan-European Warranty</span>
              </li>
              <li>
                <span>ING Amsterdam Escrow Gateway</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Dutch / EU Mandatory Colofon & WLTP Legal Notice */}
        <div className="pt-8 border-t border-neutral-800/80 space-y-3 text-[11px] text-neutral-400">
          <div className="p-4 rounded-xl bg-neutral-900 border border-neutral-800">
            <strong className="text-neutral-300 block mb-1">
              EU Energy Labeling & Homologation Notice (Directive 1999/94/EC & WLTP):
            </strong>
            <p className="leading-relaxed">
              Official fuel consumption and CO2 emissions figures are measured under the Worldwide Harmonized Light Vehicles Test Procedure (WLTP). All vehicles supplied by GlobalAutoDrive Europe B.V. via the Netherlands undergo RDW inspection and EU Certificate of Conformity (CoC) / Individual Vehicle Approval (IKS) certification for legal registration across Europe.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-neutral-400">
            <p className="font-mono">
              © {new Date().getFullYear()} GlobalAutoDrive Europe B.V. • KvK Amsterdam 84920174 • BTW/VAT: NL 8632.49.102.B01
            </p>

            <button
              type="button"
              onClick={scrollToTop}
              className="flex items-center gap-1 text-neutral-400 hover:text-white transition-colors"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
