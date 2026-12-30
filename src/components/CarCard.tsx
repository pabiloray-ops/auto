import React, { useState } from 'react';
import {
  Heart,
  ShieldCheck,
  Gauge,
  Zap,
  Fuel,
  ChevronRight,
  MapPin,
  Sparkles,
  ArrowLeftRight,
} from 'lucide-react';
import { Car } from '../types';
import { useAuth } from '../context/AuthContext';
import { getCarPath, getCarInquirePath, getCarOrderPath, isModifiedClick } from '../utils/router';
import { buildVehicleJsonLd, getDescriptiveCarAlt, SITE_CONFIG } from '../config/site';
import { trackLeadEvent } from '../utils/tracking';

interface CarCardProps {
  car: Car;
  onSelectCar: (car: Car) => void;
  onQuickInquire: (car: Car) => void;
  onQuickReserve: (car: Car) => void;
  selectedCurrency: 'EUR' | 'USD';
  isComparing?: boolean;
  onToggleCompare?: (car: Car) => void;
}

const REGION_FLAGS: Record<string, string> = {
  Japan: '🇯🇵',
  'North America': '🇺🇸',
  Europe: '🇪🇺',
  'South Korea': '🇰🇷',
};

export const CarCard: React.FC<CarCardProps> = ({
  car,
  onSelectCar,
  onQuickInquire,
  onQuickReserve,
  selectedCurrency,
  isComparing = false,
  onToggleCompare,
}) => {
  const { isCarSaved, toggleFavoriteCar } = useAuth();
  const saved = isCarSaved(car.id);
  const [activeImageKey, setActiveImageKey] = useState<'exteriorFront' | 'sideProfile' | 'interior'>('exteriorFront');

  const displayPrice = selectedCurrency === 'EUR'
    ? `€${car.priceEur.toLocaleString('de-DE')}`
    : `$${car.priceUsdEquivalent.toLocaleString('en-US')}`;

  const vehicleSchema = buildVehicleJsonLd(car, `${SITE_CONFIG.siteUrl}${getCarPath(car.id)}`);

  return (
    <article className="group bg-neutral-900 border border-neutral-800 hover:border-neutral-700 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-amber-500/5 flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(vehicleSchema) }}
      />
      {/* Image Showcase — clean edge-to-edge 4:3 framing on mobile, quick view switcher on desktop */}
      <div
        onClick={() => onSelectCar(car)}
        className="relative aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden bg-neutral-950 cursor-pointer"
      >
        <img
          src={car.images[activeImageKey] || car.images.exteriorFront}
          alt={getDescriptiveCarAlt(
            car,
            activeImageKey === 'sideProfile'
              ? 'side profile'
              : activeImageKey === 'interior'
                ? 'interior cockpit'
                : 'exterior front view'
          )}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          referrerPolicy="no-referrer"
        />

        {/* Subtle Gradient Overlay — ultra-clean on mobile */}
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/60 via-transparent to-black/25 sm:from-neutral-950/90 sm:to-black/40 pointer-events-none" />

        {/* Top Badges & Action Icons */}
        <div className="absolute top-3 left-3 right-3 flex items-start justify-between gap-2 pointer-events-none">
          <div className="flex flex-wrap items-center gap-1.5 pointer-events-auto min-w-0">
            <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-emerald-600/95 backdrop-blur-sm text-white text-[10px] font-bold tracking-wide whitespace-nowrap">
              In Stock
            </span>

            <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-neutral-950/85 backdrop-blur-md border border-neutral-700/80 text-[11px] font-semibold text-white whitespace-nowrap">
              <span>{REGION_FLAGS[car.region] || '🌍'}</span>
              <span>{car.region}</span>
            </span>

            <span className="hidden sm:inline-block px-2 py-0.5 rounded-md bg-neutral-900/85 backdrop-blur-md border border-neutral-700 text-[10px] font-medium text-neutral-300 whitespace-nowrap">
              {car.segment}
            </span>

            {car.isRecentListing && (
              <span className="hidden sm:inline-block px-1.5 py-0.5 rounded-md bg-amber-500/95 text-neutral-950 text-[10px] font-bold uppercase tracking-wider whitespace-nowrap">
                New
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 pointer-events-auto shrink-0">
            {onToggleCompare && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleCompare(car);
                }}
                className={`hidden sm:flex p-2 rounded-full backdrop-blur-md border transition-all min-w-[36px] min-h-[36px] items-center justify-center ${
                  isComparing
                    ? 'bg-amber-500 border-amber-400 text-neutral-950 shadow-md shadow-amber-500/30 scale-105'
                    : 'bg-neutral-950/85 border-neutral-700 text-neutral-300 hover:text-amber-400 hover:border-amber-500/50 hover:scale-105'
                }`}
                title={isComparing ? 'Remove from Comparison' : 'Add to Side-by-Side Comparison (Max 3)'}
                aria-label={isComparing ? 'Remove from Comparison' : 'Add to Comparison'}
              >
                <ArrowLeftRight className="w-4 h-4" />
              </button>
            )}

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                toggleFavoriteCar(car.id);
              }}
              className="p-2 rounded-full bg-black/50 sm:bg-neutral-950/85 backdrop-blur-md border border-white/15 sm:border-neutral-700 text-white sm:text-neutral-300 hover:text-rose-500 hover:scale-105 transition-all min-w-[36px] min-h-[36px] flex items-center justify-center"
              title={saved ? 'Remove from Saved' : 'Save to Preferences'}
              aria-label={saved ? 'Remove from Saved' : 'Save to Preferences'}
            >
              <Heart className={`w-4 h-4 ${saved ? 'text-rose-500 fill-rose-500' : ''}`} />
            </button>
          </div>
        </div>

        {/* Bottom Image Meta Strip — desktop/tablet only so mobile photos stay completely clean */}
        <div className="hidden sm:flex absolute bottom-2.5 left-2.5 right-2.5 items-center justify-between gap-2 z-10">
          <div className="flex items-center gap-1 text-[11px] text-neutral-300 font-medium bg-neutral-950/85 px-2 py-1 rounded border border-neutral-800 whitespace-nowrap">
            <MapPin className="w-3 h-3 text-amber-500 shrink-0" />
            <span>Amsterdam Hub, NL</span>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveImageKey('exteriorFront');
              }}
              className={`px-2 py-1 text-[10px] rounded backdrop-blur-md transition-all whitespace-nowrap ${
                activeImageKey === 'exteriorFront'
                  ? 'bg-amber-500 text-neutral-950 font-bold'
                  : 'bg-black/65 text-white hover:bg-black/85'
              }`}
            >
              Front
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveImageKey('sideProfile');
              }}
              className={`px-2 py-1 text-[10px] rounded backdrop-blur-md transition-all whitespace-nowrap ${
                activeImageKey === 'sideProfile'
                  ? 'bg-amber-500 text-neutral-950 font-bold'
                  : 'bg-black/65 text-white hover:bg-black/85'
              }`}
            >
              Profile
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveImageKey('interior');
              }}
              className={`px-2 py-1 text-[10px] rounded backdrop-blur-md transition-all whitespace-nowrap ${
                activeImageKey === 'interior'
                  ? 'bg-amber-500 text-neutral-950 font-bold'
                  : 'bg-black/65 text-white hover:bg-black/85'
              }`}
            >
              Cockpit
            </button>
          </div>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Make, Model & Year */}
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-xs uppercase tracking-wider text-amber-500 font-semibold font-mono truncate">
              {car.make} • {car.year}
            </span>
            <span className="text-xs text-neutral-400 font-mono whitespace-nowrap shrink-0">
              {car.mileageKm.toLocaleString('de-DE')} km
            </span>
          </div>

          <h3 className="text-base sm:text-lg font-bold text-white mt-1 line-clamp-1">
            <a
              href={getCarPath(car.id)}
              onClick={(e) => {
                if (isModifiedClick(e)) return;
                e.preventDefault();
                onSelectCar(car);
              }}
              className="hover:text-amber-400 transition-colors"
            >
              {car.name}
            </a>
          </h3>

          <p className="text-xs text-neutral-400 line-clamp-1 mt-0.5 font-medium">
            {car.trim} • {car.drivetrain}
          </p>

          {/* Quick Technical Specs Grid */}
          <div className="grid grid-cols-3 gap-1.5 sm:gap-2 my-3.5 py-2.5 px-2 sm:px-3 bg-neutral-950/60 rounded-xl border border-neutral-800/80 text-center">
            <div className="min-w-0">
              <div className="text-[10px] text-neutral-400 flex items-center justify-center gap-1">
                <Zap className="w-3 h-3 text-amber-400 shrink-0" />
                <span>Power</span>
              </div>
              <p className="text-xs font-bold text-white mt-0.5 tabular-nums">{car.powerHp} PS</p>
              <p className="text-[9px] text-neutral-400 font-mono tabular-nums">({car.powerKw} kW)</p>
            </div>

            <div className="border-x border-neutral-800 min-w-0 px-1">
              <div className="text-[10px] text-neutral-400 flex items-center justify-center gap-1">
                <Gauge className="w-3 h-3 text-blue-400 shrink-0" />
                <span className="truncate">0-100</span>
              </div>
              <p className="text-xs font-bold text-white mt-0.5 tabular-nums">{car.acceleration0100}s</p>
              <p className="text-[9px] text-neutral-400 font-mono tabular-nums">{car.topSpeedKmh} km/h</p>
            </div>

            <div className="min-w-0">
              <div className="text-[10px] text-neutral-400 flex items-center justify-center gap-1">
                <Fuel className="w-3 h-3 text-emerald-400 shrink-0" />
                <span>WLTP</span>
              </div>
              <p className="text-xs font-bold text-emerald-400 mt-0.5">Class {car.wltpEfficiency}</p>
              <p className="text-[9px] text-neutral-400 truncate mx-auto font-mono tabular-nums">
                {car.co2EmissionsGkm}g/km
              </p>
            </div>
          </div>

          {/* Why High Demand in Europe Highlight */}
          <div className="bg-amber-500/5 border border-amber-500/20 rounded-lg p-2.5 mb-3.5 flex items-start gap-2">
            <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
            <p className="text-[11px] text-neutral-300 leading-snug">
              <strong className="text-amber-400 font-semibold">European Demand: </strong>
              {car.germanMarketDemandReason}
            </p>
          </div>

          {/* TÜV & Warranty Badge */}
          <div className="flex items-center gap-1.5 text-[11px] text-neutral-400 mb-4">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span className="truncate">{car.tuvInspectionStatus}</span>
          </div>
        </div>

        {/* Price & Action Buttons: Stacks gracefully on mobile AND narrower 3-col 1024px laptop cards */}
        <div className="pt-3 border-t border-neutral-800 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center lg:items-stretch xl:items-center justify-between gap-3">
          <div className="flex sm:block lg:flex xl:block items-baseline justify-between gap-2">
            <div className="flex items-baseline gap-1.5 flex-wrap">
              <span className="text-lg sm:text-xl font-extrabold text-white font-mono tabular-nums">
                {displayPrice}
              </span>
              <span className="text-[11px] font-medium text-neutral-300 whitespace-nowrap">
                {car.vatDeductible ? 'VAT Deductible' : 'Margin Scheme'}
              </span>
            </div>
            <p className="text-[11px] text-neutral-400 font-mono whitespace-nowrap">
              from €{car.monthlyFinancingEur}/mo
            </p>
          </div>

          <div className="flex items-center gap-1.5 flex-wrap sm:flex-nowrap">
            {onToggleCompare && (
              <button
                type="button"
                onClick={() => onToggleCompare(car)}
                className={`px-2 py-2 sm:py-1.5 min-h-[40px] sm:min-h-[34px] rounded-lg text-xs font-semibold transition-all flex items-center justify-center gap-1 border whitespace-nowrap ${
                  isComparing
                    ? 'bg-amber-500/20 border-amber-500 text-amber-400 font-bold'
                    : 'bg-neutral-800/80 hover:bg-neutral-800 border-neutral-700/80 text-neutral-300 hover:text-white'
                }`}
                title={isComparing ? 'Remove from comparison' : 'Add to side-by-side comparison'}
                aria-label={isComparing ? 'Remove from comparison' : 'Add to comparison'}
              >
                <ArrowLeftRight className="w-3.5 h-3.5 shrink-0" />
              </button>
            )}
            <a
              href={getCarPath(car.id)}
              data-ga-event="stock_view_details_click"
              data-ga-location="inventory_car_card"
              data-ga-vehicle={`${car.year} ${car.name}`}
              onClick={(e) => {
                if (isModifiedClick(e)) return;
                e.preventDefault();
                trackLeadEvent('stock_view_details_click', {
                  location: 'inventory_car_card',
                  vehicleName: `${car.year} ${car.name}`,
                });
                onSelectCar(car);
              }}
              className="px-2.5 py-2 sm:py-1.5 min-h-[40px] sm:min-h-[34px] rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-xs font-semibold transition-colors whitespace-nowrap border border-neutral-700/70 flex items-center justify-center"
              title="View full specs & photos"
            >
              Details
            </a>
            <a
              href={getCarInquirePath(car.id)}
              data-ga-event="export_quote_open"
              data-ga-location="inventory_car_card"
              data-ga-vehicle={`${car.year} ${car.name}`}
              onClick={(e) => {
                if (isModifiedClick(e)) return;
                e.preventDefault();
                trackLeadEvent('export_quote_open', {
                  location: 'inventory_car_card',
                  vehicleName: `${car.year} ${car.name}`,
                });
                onQuickInquire(car);
              }}
              className="px-2.5 py-2 sm:py-1.5 min-h-[40px] sm:min-h-[34px] rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-xs font-semibold transition-colors whitespace-nowrap flex items-center justify-center"
              title="Schedule Test Drive in Amsterdam or Request EU Delivery"
            >
              Inquire
            </a>
            <a
              href={getCarOrderPath(car.id)}
              data-ga-event="stock_view_details_click"
              data-ga-location="inventory_car_card_buy"
              data-ga-vehicle={`${car.year} ${car.name}`}
              onClick={(e) => {
                if (isModifiedClick(e)) return;
                e.preventDefault();
                trackLeadEvent('stock_view_details_click', {
                  location: 'inventory_car_card_buy',
                  vehicleName: `${car.year} ${car.name}`,
                });
                onQuickReserve(car);
              }}
              className="flex-1 sm:flex-none px-3 py-2 sm:py-1.5 min-h-[40px] sm:min-h-[34px] rounded-lg bg-amber-500 hover:bg-amber-400 text-neutral-950 text-xs font-extrabold flex items-center justify-center gap-1 shadow-md shadow-amber-500/15 transition-all whitespace-nowrap"
            >
              <span>Order Now</span>
              <ChevronRight className="w-3.5 h-3.5 shrink-0" />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
};
