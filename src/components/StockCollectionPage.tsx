import React, { useMemo } from 'react';
import { ChevronRight, ArrowRight, SlidersHorizontal } from 'lucide-react';
import type { Car } from '../types';
import {
  STOCK_CATEGORY_LINKS,
  STOCK_BRAND_LINKS,
  getFilteredStockForCollection,
  buildCollectionPageJsonLd,
  type StockCollectionDef,
} from '../data/stockCollections';
import type { PerformanceStockItem } from '../data/performanceStock';
import { PerformanceStockCard } from './PerformanceStockCard';
import { CarCard } from './CarCard';
import type { SupportedLocale } from '../config/site';
import { isModifiedClick, withLocalePrefix } from '../utils/router';

interface StockCollectionPageProps {
  collection: StockCollectionDef;
  allCars: Car[];
  locale: SupportedLocale;
  comparisonCarIds: string[];
  onToggleCompare: (car: Car) => void;
  onSelectCar: (car: Car) => void;
  onQuickInquire: (car: Car) => void;
  onQuickReserve: (car: Car) => void;
  onRequestQuoteForPerformanceItem: (item: PerformanceStockItem) => void;
  onNavigate: (path: string) => void;
}

export const StockCollectionPage: React.FC<StockCollectionPageProps> = ({
  collection,
  allCars,
  locale,
  comparisonCarIds,
  onToggleCompare,
  onSelectCar,
  onQuickInquire,
  onQuickReserve,
  onRequestQuoteForPerformanceItem,
  onNavigate,
}) => {
  const { performanceItems, cars } = useMemo(
    () => getFilteredStockForCollection(collection, allCars),
    [collection, allCars]
  );

  const totalCount = performanceItems.length + cars.length;

  const jsonLd = useMemo(
    () => buildCollectionPageJsonLd(collection, performanceItems, cars),
    [collection, performanceItems, cars]
  );

  const siblingLinks =
    collection.group === 'category' ? STOCK_CATEGORY_LINKS : STOCK_BRAND_LINKS;

  return (
    <section
      id={`stock-${collection.slug}`}
      aria-labelledby="stock-collection-heading"
      className="py-10 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumb Navigation: Home > Stock > Collection */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-neutral-400 mb-6">
        <a
          href={withLocalePrefix('/', locale)}
          onClick={(e) => {
            if (isModifiedClick(e)) return;
            e.preventDefault();
            onNavigate('/');
          }}
          className="text-neutral-300 font-medium hover:text-amber-400 transition-colors"
        >
          Home
        </a>
        <ChevronRight className="w-3.5 h-3.5 text-neutral-600" />
        <a
          href={withLocalePrefix('/inventory/', locale)}
          onClick={(e) => {
            if (isModifiedClick(e)) return;
            e.preventDefault();
            onNavigate('/inventory/');
          }}
          className="text-neutral-300 font-medium hover:text-amber-400 transition-colors"
        >
          Stock
        </a>
        <ChevronRight className="w-3.5 h-3.5 text-neutral-600" />
        <span className="text-amber-400 font-semibold">{collection.label}</span>
      </nav>

      {/* Page Header */}
      <div className="max-w-3xl mb-8">
        <p className="text-xs font-semibold text-amber-400 tracking-wide mb-2 tabular-nums">
          {collection.group === 'category' ? 'By Category' : 'By Brand'} · {totalCount} In Stock
        </p>
        <h1
          id="stock-collection-heading"
          className="text-3xl sm:text-4xl font-bold text-white font-display tracking-tight text-balance"
        >
          {collection.h1}
        </h1>
        <p className="text-sm sm:text-base text-neutral-300 mt-3 leading-relaxed">
          {collection.intro}{' '}
          <a
            href={withLocalePrefix('/eu-export-delivery/', locale)}
            onClick={(e) => {
              if (isModifiedClick(e)) return;
              e.preventDefault();
              onNavigate('/eu-export-delivery/');
            }}
            className="text-amber-400 hover:text-amber-300 underline underline-offset-4 font-semibold"
          >
            Need EU export &amp; enclosed delivery? View our export process
          </a>
          .
        </p>
      </div>

      {/* Crawl-friendly Sibling Category / Brand Navigation Tabs */}
      <div className="mb-8 flex flex-wrap items-center gap-2 pb-6 border-b border-neutral-800/80">
        {siblingLinks.map((link) => {
          const isActive = link.slug === collection.slug;
          return (
            <a
              key={link.path}
              href={withLocalePrefix(link.path, locale)}
              onClick={(e) => {
                if (isModifiedClick(e)) return;
                e.preventDefault();
                onNavigate(link.path);
              }}
              aria-current={isActive ? 'page' : undefined}
              className={`px-3.5 py-2 min-h-[38px] rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap inline-flex items-center ${
                isActive
                  ? 'bg-amber-500 border-amber-500 text-neutral-950'
                  : 'bg-neutral-900 border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-600'
              }`}
            >
              {link.label}
            </a>
          );
        })}

        <a
          href={withLocalePrefix('/inventory/', locale)}
          onClick={(e) => {
            if (isModifiedClick(e)) return;
            e.preventDefault();
            onNavigate('/inventory/');
          }}
          className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-amber-400 hover:text-amber-300 whitespace-nowrap"
        >
          <span>View All Stock</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Matching In-Stock Vehicles Grid */}
      {totalCount === 0 ? (
        <div className="p-12 text-center bg-neutral-900/60 border border-neutral-800 rounded-2xl">
          <SlidersHorizontal className="w-10 h-10 text-neutral-600 mx-auto mb-3" />
          <h2 className="text-base font-bold text-white">No vehicles currently listed in this category</h2>
          <p className="text-sm text-neutral-400 mt-1 max-w-md mx-auto">
            Browse all live in-stock vehicles across Europe or contact our team for incoming arrivals.
          </p>
          <a
            href={withLocalePrefix('/inventory/', locale)}
            onClick={(e) => {
              if (isModifiedClick(e)) return;
              e.preventDefault();
              onNavigate('/inventory/');
            }}
            className="mt-4 inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold text-xs"
          >
            Browse All Stock
          </a>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {performanceItems.map((item) => (
            <PerformanceStockCard
              key={item.id}
              item={item}
              onViewDetailsOrBuy={onRequestQuoteForPerformanceItem}
            />
          ))}
          {cars.map((car) => (
            <CarCard
              key={car.id}
              car={car}
              onSelectCar={onSelectCar}
              onQuickInquire={onQuickInquire}
              onQuickReserve={onQuickReserve}
              selectedCurrency="EUR"
              isComparing={comparisonCarIds.includes(car.id)}
              onToggleCompare={onToggleCompare}
            />
          ))}
        </div>
      )}
    </section>
  );
};
