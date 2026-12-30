import React, { useState } from 'react';
import { MessageCircle, ChevronRight } from 'lucide-react';
import {
  buildPerformanceVehicleJsonLd,
  type PerformanceStockItem,
  type StockSilhouette,
} from '../data/performanceStock';
import { getWhatsAppLink } from '../config/site';
import { trackLeadEvent } from '../utils/tracking';

interface PerformanceStockCardProps {
  item: PerformanceStockItem;
  onViewDetailsOrBuy: (item: PerformanceStockItem) => void;
}

const SILHOUETTE_PATHS: Record<StockSilhouette, string> = {
  wagon:
    'M24 98 L40 98 L44 74 C46 66 54 62 68 60 L122 52 L198 48 C222 48 242 52 256 64 L276 80 L282 98 L296 98',
  suv:
    'M26 98 L42 98 L44 68 C46 58 54 52 68 50 L118 46 L208 44 C230 44 248 48 262 60 L278 76 L282 98 L296 98',
  hatch:
    'M38 98 L54 98 L58 72 C62 62 72 56 88 54 L132 48 L194 46 C214 46 232 54 244 68 L266 84 L270 98 L284 98',
  coupe:
    'M24 98 L42 98 L48 78 C54 68 68 64 90 60 L144 48 C176 44 206 50 228 64 L274 78 L282 98 L296 98',
};

export const PerformanceStockCard: React.FC<PerformanceStockCardProps> = ({
  item,
  onViewDetailsOrBuy,
}) => {
  const [imgError, setImgError] = useState(false);
  const vehicleJsonLd = buildPerformanceVehicleJsonLd(item);
  const whatsappUrl = getWhatsAppLink(
    `Hello RS4 Cars, I am interested in the in-stock ${item.fullName}. Please send pricing, mileage, photos, and EU export details.`
  );

  const handleOpenDetails = () => {
    trackLeadEvent('stock_view_details_click', {
      location: 'inventory_stock_card',
      label: item.fullName,
      vehicleName: item.fullName,
      category: item.category,
    });
    onViewDetailsOrBuy(item);
  };

  return (
    <article
      id={item.id}
      role="button"
      tabIndex={0}
      aria-label={`View full details for ${item.fullName}`}
      onClick={handleOpenDetails}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleOpenDetails();
        }
      }}
      className="group cursor-pointer bg-neutral-900 border border-neutral-800 hover:border-amber-500/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-amber-500/5 flex flex-col"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(vehicleJsonLd) }}
      />

      {/* Vehicle Photo / Dark-Metallic Visual Frame */}
      <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden bg-neutral-950">
        {item.image && !imgError ? (
          <img
            src={item.image}
            alt={item.imageAlt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div
            role="img"
            aria-label={item.imageAlt}
            className="w-full h-full bg-gradient-to-br from-neutral-900 via-neutral-950 to-neutral-900 flex flex-col items-center justify-center px-6 relative"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 inset-x-10 h-px bg-gradient-to-r from-transparent via-neutral-500/70 to-transparent"
            />
            <svg
              viewBox="0 0 320 120"
              className="w-full max-w-[250px] h-auto text-neutral-500/80 group-hover:text-amber-400/85 transition-colors duration-300"
              fill="none"
              aria-hidden="true"
            >
              <path
                d={SILHOUETTE_PATHS[item.silhouette]}
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="88" cy="98" r="16" stroke="currentColor" strokeWidth="1.75" />
              <circle cx="88" cy="98" r="6" stroke="currentColor" strokeWidth="1.25" />
              <circle cx="236" cy="98" r="16" stroke="currentColor" strokeWidth="1.75" />
              <circle cx="236" cy="98" r="6" stroke="currentColor" strokeWidth="1.25" />
              <line
                x1="16"
                y1="115"
                x2="304"
                y2="115"
                stroke="currentColor"
                strokeOpacity="0.35"
                strokeWidth="1"
              />
            </svg>
            <span className="mt-1 text-xs font-medium text-neutral-400 tracking-wide">
              {item.make} · {item.chassisLabel}
            </span>
          </div>
        )}

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-neutral-950/55 via-transparent to-black/20 sm:from-neutral-950/90 sm:to-black/35 pointer-events-none"
        />

        {/* Clear Green "In Stock" Badge + Category Label (desktop) */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
          <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-emerald-600/95 backdrop-blur-sm text-white text-[10px] sm:text-[11px] font-bold tracking-wide whitespace-nowrap shadow-sm">
            In Stock
          </span>
          <span className="hidden sm:inline-block px-2 py-0.5 rounded-md bg-neutral-950/85 backdrop-blur-md border border-neutral-700/80 text-[10px] font-medium text-neutral-200 whitespace-nowrap truncate">
            {item.category}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-amber-400 tracking-wide">
            {item.make}
          </p>

          <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-amber-400 transition-colors mt-1 leading-snug">
            {item.model}{' '}
            <span className="text-neutral-300 group-hover:text-amber-300/90 font-semibold">{item.variant}</span>
          </h3>

          {/* Editable Placeholder Spec Fields: Year, Mileage, Price (EUR), VAT/Margin */}
          <dl className="grid grid-cols-2 gap-x-3 gap-y-2.5 my-3.5 p-3 bg-neutral-950/70 rounded-xl border border-neutral-800/80 text-xs">
            <div>
              <dt className="text-[10px] text-neutral-400 font-medium">Year</dt>
              <dd className="text-neutral-100 font-semibold tabular-nums mt-0.5">
                {item.year}
              </dd>
            </div>
            <div>
              <dt className="text-[10px] text-neutral-400 font-medium">Mileage (km)</dt>
              <dd className="text-neutral-100 font-semibold tabular-nums mt-0.5">
                {item.mileageKm}
              </dd>
            </div>
            <div>
              <dt className="text-[10px] text-neutral-400 font-medium">Price (EUR)</dt>
              <dd className="text-amber-400 font-bold tabular-nums mt-0.5">
                {item.priceEur}
              </dd>
            </div>
            <div>
              <dt className="text-[10px] text-neutral-400 font-medium">VAT / Margin</dt>
              <dd className="text-neutral-200 font-medium mt-0.5">
                {item.vatStatus}
              </dd>
            </div>
          </dl>

          <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
            {item.description}
          </p>
        </div>

        {/* Action Buttons with GA4 Tracking Attributes */}
        <div className="pt-3.5 border-t border-neutral-800 flex flex-col sm:flex-row gap-2">
          <button
            type="button"
            data-ga-event="stock_view_details_click"
            data-ga-location="inventory_stock_card"
            data-ga-vehicle={item.fullName}
            data-ga-category={item.category}
            onClick={(e) => {
              e.stopPropagation();
              handleOpenDetails();
            }}
            className="flex-1 inline-flex items-center justify-center gap-1 px-3.5 py-2.5 min-h-[42px] rounded-lg bg-amber-500 hover:bg-amber-400 text-neutral-950 text-xs font-extrabold whitespace-nowrap transition-colors cursor-pointer"
          >
            <span>View Details</span>
            <ChevronRight className="w-3.5 h-3.5 shrink-0" />
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-ga-event="stock_whatsapp_click"
            data-ga-location="inventory_stock_card"
            data-ga-vehicle={item.fullName}
            data-ga-category={item.category}
            onClick={(e) => {
              e.stopPropagation();
              trackLeadEvent('stock_whatsapp_click', {
                location: 'inventory_stock_card',
                label: item.fullName,
                vehicleName: item.fullName,
                category: item.category,
              });
            }}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 min-h-[42px] rounded-lg bg-neutral-800 hover:bg-emerald-600 border border-neutral-700 hover:border-emerald-500 text-white text-xs font-semibold whitespace-nowrap transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5 shrink-0" />
            <span>WhatsApp Us</span>
          </a>
        </div>
      </div>
    </article>
  );
};
