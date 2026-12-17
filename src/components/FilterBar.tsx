import React from 'react';
import {
  Filter,
  RotateCcw,
  Zap,
  Fuel,
  Building2,
  ArrowUpDown,
  Clock,
  Euro,
} from 'lucide-react';
import { EngineType } from '../types';

interface FilterBarProps {
  selectedMake: string;
  onSelectMake: (make: string) => void;
  availableMakes: string[];

  selectedEngineType: EngineType | 'ALL';
  onSelectEngineType: (type: EngineType | 'ALL') => void;

  maxPriceEur: number;
  onMaxPriceChange: (price: number) => void;

  onlyRecentListings: boolean;
  onToggleRecentListings: () => void;

  onlyVatDeductible: boolean;
  onToggleVatDeductible: () => void;

  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'power-desc' | 'accel-asc' | 'mileage-asc';
  onSortChange: (sort: 'featured' | 'price-asc' | 'price-desc' | 'power-desc' | 'accel-asc' | 'mileage-asc') => void;

  onResetFilters: () => void;
  resultsCount: number;
}

const ENGINE_TYPES: Array<{ label: string; value: EngineType | 'ALL' }> = [
  { label: 'All Engines', value: 'ALL' },
  { label: 'Electric (BEV)', value: 'Electric' },
  { label: 'Plug-in Hybrid (PHEV)', value: 'Plug-in Hybrid' },
  { label: 'Hybrid (HEV)', value: 'Hybrid' },
  { label: 'Petrol Turbo', value: 'Petrol Turbo' },
  { label: 'Performance V8', value: 'Performance V8' },
];

export const FilterBar: React.FC<FilterBarProps> = ({
  selectedMake,
  onSelectMake,
  availableMakes,
  selectedEngineType,
  onSelectEngineType,
  maxPriceEur,
  onMaxPriceChange,
  onlyRecentListings,
  onToggleRecentListings,
  onlyVatDeductible,
  onToggleVatDeductible,
  sortBy,
  onSortChange,
  onResetFilters,
  resultsCount,
}) => {
  return (
    <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-4 sm:p-5 shadow-lg mb-8">
      {/* Top Filter Controls Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3.5 border-b border-neutral-800">
        <div className="flex items-center flex-wrap gap-2 text-white font-medium text-sm">
          <Filter className="w-4 h-4 text-amber-500 shrink-0" />
          <span>Vehicle Filter Matrix</span>
          <span className="text-xs px-2.5 py-0.5 rounded-full bg-neutral-800 text-amber-400 font-mono whitespace-nowrap">
            {resultsCount} {resultsCount === 1 ? 'Car' : 'Cars'} Found
          </span>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
          {/* Reset Filters */}
          <button
            type="button"
            onClick={onResetFilters}
            className="flex items-center justify-center sm:justify-start gap-1.5 text-xs text-neutral-400 hover:text-white transition-colors min-h-[36px] px-2.5 rounded-lg bg-neutral-950/60 sm:bg-transparent border border-neutral-800 sm:border-0 whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Filters</span>
          </button>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2 text-xs w-full sm:w-auto">
            <ArrowUpDown className="w-3.5 h-3.5 text-neutral-500 shrink-0 hidden sm:block" />
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as any)}
              aria-label="Sort vehicles"
              className="w-full sm:w-auto min-h-[42px] sm:min-h-[34px] bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2 sm:py-1.5 focus:outline-none focus:border-amber-500"
            >
              <option value="featured">Sort: Featured & Recommended</option>
              <option value="price-asc">Price: Lowest to Highest</option>
              <option value="price-desc">Price: Highest to Lowest</option>
              <option value="power-desc">Power: Highest HP (PS)</option>
              <option value="accel-asc">Acceleration: 0-100 km/h</option>
              <option value="mileage-asc">Mileage: Lowest First</option>
            </select>
          </div>
        </div>
      </div>

      {/* Grid of Manufacturer, Engine Type & Price */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 pt-4">
        {/* Filter 1: Manufacturer (Make) */}
        <div>
          <label className="flex items-center gap-1.5 text-xs font-semibold text-neutral-300 mb-2">
            <Building2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            Manufacturer (Make)
          </label>
          <select
            value={selectedMake}
            onChange={(e) => onSelectMake(e.target.value)}
            className="w-full min-h-[44px] sm:min-h-[40px] bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-amber-500"
          >
            <option value="ALL">All Manufacturers (Japan, USA, Europe)</option>
            {availableMakes.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
          <p className="text-[11px] text-neutral-500 mt-1">
            Top Japanese (Toyota, Lexus, Mazda) & American (Tesla, Ford, Cadillac)
          </p>
        </div>

        {/* Filter 2: Engine & Propulsion Type */}
        <div>
          <label className="flex items-center gap-1.5 text-xs font-semibold text-neutral-300 mb-2">
            <Fuel className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            Engine & Powertrain Type
          </label>
          <select
            value={selectedEngineType}
            onChange={(e) => onSelectEngineType(e.target.value as any)}
            className="w-full min-h-[44px] sm:min-h-[40px] bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-amber-500"
          >
            {ENGINE_TYPES.map((et) => (
              <option key={et.value} value={et.value}>
                {et.label}
              </option>
            ))}
          </select>
          <p className="text-[11px] text-neutral-500 mt-1">
            Includes EU low-CO2 fleet & Bijtelling eligible PHEV/BEVs
          </p>
        </div>

        {/* Filter 3: Maximum Price in EUR */}
        <div>
          <div className="flex items-center justify-between mb-2 gap-2">
            <label className="flex items-center gap-1.5 text-xs font-semibold text-neutral-300">
              <Euro className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              Maximum Price (in € EUR)
            </label>
            <span className="text-xs font-mono font-bold text-amber-400 whitespace-nowrap">
              {maxPriceEur >= 150000 ? 'Any Budget' : `Up to €${maxPriceEur.toLocaleString('de-DE')}`}
            </span>
          </div>
          <div className="py-2">
            <input
              type="range"
              min="45000"
              max="150000"
              step="5000"
              value={maxPriceEur}
              onChange={(e) => onMaxPriceChange(Number(e.target.value))}
              className="w-full accent-amber-500 bg-neutral-800 rounded-lg cursor-pointer h-2"
            />
          </div>
          <div className="flex justify-between text-[10px] text-neutral-500 font-mono">
            <span>€45.000</span>
            <span>€90.000</span>
            <span>€150.000+</span>
          </div>
        </div>
      </div>

      {/* Quick Status Toggles: Recent Listings & VAT Deductible */}
      <div className="mt-4 pt-3.5 border-t border-neutral-800/80 flex flex-wrap items-center gap-2 sm:gap-3">
        <span className="text-xs text-neutral-400 w-full sm:w-auto">Quick Filters:</span>

        <button
          type="button"
          onClick={onToggleRecentListings}
          className={`px-3 py-2 sm:py-1.5 min-h-[40px] sm:min-h-[32px] rounded-full text-xs font-medium flex items-center gap-1.5 border transition-all ${
            onlyRecentListings
              ? 'bg-amber-500/20 border-amber-500 text-amber-300'
              : 'bg-neutral-950 border-neutral-800 text-neutral-400 hover:text-neutral-200'
          }`}
        >
          <Clock className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <span>Recent Arrivals from Japan & USA</span>
        </button>

        <button
          type="button"
          onClick={onToggleVatDeductible}
          className={`px-3 py-2 sm:py-1.5 min-h-[40px] sm:min-h-[32px] rounded-full text-xs font-medium flex items-center gap-1.5 border transition-all ${
            onlyVatDeductible
              ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300'
              : 'bg-neutral-950 border-neutral-800 text-neutral-400 hover:text-neutral-200'
          }`}
        >
          <Zap className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <span>VAT / BTW Deductible (0% EU B2B Export)</span>
        </button>
      </div>
    </div>
  );
};
