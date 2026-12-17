import React from 'react';
import {
  Sparkles,
  ShieldCheck,
  PlaneTakeoff,
  Zap,
  ChevronRight,
} from 'lucide-react';
import { VehicleSegment, RegionOfOrigin } from '../types';
import heroBmwImage from '../assets/images/pexels-mikebird-892522.jpg';

interface HeroSectionProps {
  selectedSegment: VehicleSegment | 'ALL';
  onSelectSegment: (segment: VehicleSegment | 'ALL') => void;
  selectedRegion: RegionOfOrigin | 'ALL';
  onSelectRegion: (region: RegionOfOrigin | 'ALL') => void;
  onExploreClick: () => void;
  totalVehiclesCount: number;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  selectedSegment,
  onSelectSegment,
  selectedRegion,
  onSelectRegion,
  onExploreClick,
  totalVehiclesCount,
}) => {
  const segments: Array<{ label: string; value: VehicleSegment | 'ALL'; icon: string }> = [
    { label: 'All Models', value: 'ALL', icon: '⚡' },
    { label: 'Popular SUVs', value: 'SUV', icon: '🚙' },
    { label: 'Executive Sedans', value: 'Sedan', icon: '🚘' },
    { label: 'Sports & Muscle', value: 'Coupe', icon: '🏎️' },
    { label: 'Touring Estates', value: 'Estate', icon: '🚗' },
    { label: 'EV Crossovers', value: 'Crossover', icon: '🔋' },
  ];

  const regions: Array<{ label: string; value: RegionOfOrigin | 'ALL'; flag: string; highlight: string }> = [
    { label: 'All Continents', value: 'ALL', flag: '🌍', highlight: 'Global Curation' },
    { label: 'Japan', value: 'Japan', flag: '🇯🇵', highlight: 'PHEV & Hybrid SUVs' },
    { label: 'North America', value: 'North America', flag: '🇺🇸', highlight: 'Performance V8s & EVs' },
    { label: 'Europe (EU-Spec)', value: 'Europe', flag: '🇪🇺', highlight: 'Continental Benchmarks' },
    { label: 'South Korea', value: 'South Korea', flag: '🇰🇷', highlight: '800V Track EVs' },
  ];

  return (
    <section
      id="hero"
      className="relative lg:min-h-[calc(100vh-5.5rem)] w-full flex flex-col justify-between overflow-hidden py-5 sm:py-8 lg:py-8 border-b border-neutral-800/80"
    >
      {/* Full-Screen Hero Image & Scrim Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBmwImage}
          alt="GlobalAutoDrive Hero Vehicle - BMW M Sport Coupe"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/80 via-neutral-950/45 to-neutral-950/95" />
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-950/75 via-neutral-950/20 to-neutral-950/50" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full flex-1 flex flex-col justify-between gap-5 lg:gap-6">
        {/* Top / Main Hero Content */}
        <div className="max-w-2xl pt-1 sm:pt-3">
          <div className="inline-flex flex-wrap items-center gap-1.5 sm:gap-2 px-2.5 py-1 rounded-full bg-neutral-950/80 border border-neutral-700/80 text-[10px] sm:text-[11px] text-neutral-200 mb-3 shadow-sm backdrop-blur-md">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
            <span className="font-semibold text-white">Amsterdam & Rotterdam Hub, NL</span>
            <span className="hidden sm:inline text-neutral-500">|</span>
            <span className="hidden sm:inline">Pan-European Delivery</span>
            <span className="text-neutral-500">|</span>
            <span className="text-amber-400 font-medium">RDW & EU CoC Ready</span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-[2rem] xl:text-4xl font-bold tracking-tight text-white font-mono leading-snug drop-shadow-md [text-wrap:balance]">
            High-Demand Cars from Every Continent, Curated for{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-amber-500">
              All of Europe
            </span>
          </h1>

          <p className="mt-2.5 text-xs sm:text-sm text-neutral-200 max-w-xl leading-relaxed drop-shadow">
            From our Netherlands hub in Amsterdam & Port of Rotterdam to every corner of Europe. Explore Japanese hybrid SUVs, iconic American V8s and EVs, and European icons with full RDW / EU CoC homologation, 0% EU B2B VAT export, and insured door-to-door delivery.
          </p>

          {/* Compact Quick Metrics Bar */}
          <div className="mt-4 lg:mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5 max-w-xl">
            <div className="p-2.5 rounded-xl bg-neutral-950/80 border border-neutral-800/90 backdrop-blur-md text-left">
              <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px] text-neutral-300">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>EU Approval</span>
              </div>
              <p className="text-xs sm:text-sm font-bold text-white mt-0.5">RDW & EU CoC</p>
              <p className="text-[10px] text-neutral-400 truncate">Ready Across 27+ States</p>
            </div>

            <div className="p-2.5 rounded-xl bg-neutral-950/80 border border-neutral-800/90 backdrop-blur-md text-left">
              <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px] text-neutral-300">
                <PlaneTakeoff className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                <span>Sea Gateway</span>
              </div>
              <p className="text-xs sm:text-sm font-bold text-white mt-0.5">Rotterdam Port</p>
              <p className="text-[10px] text-neutral-400 truncate">Weekly Tokyo/US Vessels</p>
            </div>

            <div className="p-2.5 rounded-xl bg-neutral-950/80 border border-neutral-800/90 backdrop-blur-md text-left">
              <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px] text-neutral-300">
                <Zap className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>EU B2B Supply</span>
              </div>
              <p className="text-xs sm:text-sm font-bold text-white mt-0.5">0% EU Export</p>
              <p className="text-[10px] text-neutral-400 truncate">Net VAT Invoicing</p>
            </div>

            <div className="p-2.5 rounded-xl bg-neutral-950/80 border border-neutral-800/90 backdrop-blur-md text-left">
              <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px] text-neutral-300">
                <Sparkles className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                <span>Live Inventory</span>
              </div>
              <p className="text-xs sm:text-sm font-bold text-white mt-0.5">{totalVehiclesCount} Verified Cars</p>
              <p className="text-[10px] text-neutral-400 truncate">Amsterdam & Port NL</p>
            </div>
          </div>
        </div>

        {/* Bottom Docked Vehicle Segment & Region Selection Filters */}
        <div className="p-3.5 sm:p-4 rounded-2xl bg-neutral-950/85 border border-neutral-800/90 shadow-2xl backdrop-blur-md">
          {/* Section 1: Region / Continent Filter */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-1.5 mb-2">
              <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-neutral-300 font-mono">
                1. Select Region of Origin / Continent
              </span>
              <span className="hidden sm:inline text-[10px] text-amber-400">
                Featuring Japanese SUVs & American Icons
              </span>
            </div>

            {/* Mobile horizontal swipe carousel, tablet/laptop clean grid */}
            <div className="flex md:grid md:grid-cols-3 lg:grid-cols-5 gap-2 overflow-x-auto no-scrollbar pb-1 md:pb-0 snap-x snap-mandatory">
              {regions.map((reg) => {
                const isActive = selectedRegion === reg.value;
                return (
                  <button
                    key={reg.value}
                    type="button"
                    onClick={() => onSelectRegion(reg.value)}
                    className={`flex flex-col justify-center text-left p-2.5 md:p-2 rounded-xl border transition-all min-w-[152px] md:min-w-0 min-h-[48px] shrink-0 snap-start ${
                      isActive
                        ? 'bg-amber-500/15 border-amber-500 text-white shadow-md shadow-amber-500/10'
                        : 'bg-neutral-900/75 border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-700'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 text-xs font-semibold whitespace-nowrap">
                      <span>{reg.flag}</span>
                      <span className={isActive ? 'text-amber-400' : 'text-neutral-100'}>{reg.label}</span>
                    </div>
                    <span className="text-[10px] text-neutral-400 mt-0.5 truncate w-full">
                      {reg.highlight}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 2: Vehicle Segment Filter */}
          <div className="mt-3 pt-3 border-t border-neutral-800/80">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-neutral-300 font-mono">
                2. Select Vehicle Segment
              </span>
              <button
                type="button"
                onClick={onExploreClick}
                className="text-[11px] text-amber-400 hover:text-amber-300 flex items-center gap-1 font-medium whitespace-nowrap min-h-[32px]"
              >
                <span>View All Inventory</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto sm:flex-wrap no-scrollbar pb-0.5 sm:pb-0">
              {segments.map((seg) => {
                const isActive = selectedSegment === seg.value;
                return (
                  <button
                    key={seg.value}
                    type="button"
                    onClick={() => onSelectSegment(seg.value)}
                    className={`px-3 py-2 sm:py-1.5 min-h-[40px] sm:min-h-[34px] rounded-xl sm:rounded-lg text-[11px] font-semibold flex items-center gap-1.5 border transition-all whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-white text-neutral-950 border-white shadow-lg'
                        : 'bg-neutral-900/75 border-neutral-800 text-neutral-200 hover:border-neutral-700 hover:bg-neutral-800'
                    }`}
                  >
                    <span>{seg.icon}</span>
                    <span>{seg.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
