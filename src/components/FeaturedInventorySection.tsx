import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { Car } from '../types';
import {
  buildVehicleJsonLd,
  getDescriptiveCarAlt,
  SITE_CONFIG,
} from '../config/site';
import { getCarPath, isModifiedClick, withLocalePrefix } from '../utils/router';
import type { SupportedLocale } from '../config/site';
import type { SiteTranslations } from '../i18n/translations';

interface FeaturedInventorySectionProps {
  cars: Car[];
  locale: SupportedLocale;
  t: SiteTranslations;
  onSelectCar: (car: Car) => void;
  onViewAllStock: () => void;
}

export const FeaturedInventorySection: React.FC<FeaturedInventorySectionProps> = ({
  cars,
  locale,
  t,
  onSelectCar,
  onViewAllStock,
}) => {
  return (
    <section
      id="featured-inventory"
      aria-labelledby="featured-inventory-heading"
      className="py-14 sm:py-16 border-b border-neutral-800/80 bg-neutral-950"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold text-amber-400 tracking-wide mb-2">
              {t.featured.eyebrow}
            </p>
            <h2
              id="featured-inventory-heading"
              className="text-2xl sm:text-3xl font-bold text-white font-display tracking-tight"
            >
              {t.featured.title}
            </h2>
            <p className="text-sm text-neutral-400 mt-2 max-w-2xl">
              {t.featured.subtitle}
            </p>
          </div>

          <a
            href={withLocalePrefix('/inventory/', locale)}
            onClick={(e) => {
              if (isModifiedClick(e)) return;
              e.preventDefault();
              onViewAllStock();
            }}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-400 hover:text-amber-300 transition-colors whitespace-nowrap shrink-0"
          >
            <span>Used sports cars for sale</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* 6 Featured Vehicles Grid — pure photo + plain crawlable HTML metadata */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cars.slice(0, 6).map((car) => {
            const carHref = withLocalePrefix(getCarPath(car.id), locale);
            const vehicleSchema = buildVehicleJsonLd(
              car,
              `${SITE_CONFIG.siteUrl}${getCarPath(car.id)}`
            );

            return (
              <article
                key={car.id}
                className="group flex flex-col bg-neutral-900 border border-neutral-800 hover:border-neutral-700 rounded-2xl overflow-hidden transition-transform duration-200 hover:-translate-y-0.5"
              >
                <script
                  type="application/ld+json"
                  dangerouslySetInnerHTML={{ __html: JSON.stringify(vehicleSchema) }}
                />

                <a
                  href={carHref}
                  onClick={(e) => {
                    if (isModifiedClick(e)) return;
                    e.preventDefault();
                    onSelectCar(car);
                  }}
                  className="block aspect-[4/3] sm:aspect-[16/10] bg-neutral-950 overflow-hidden"
                >
                  <img
                    src={car.images.exteriorFront}
                    alt={getDescriptiveCarAlt(car)}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                </a>

                <div className="p-5 flex-1 flex flex-col justify-between gap-5">
                  <div>
                    <p className="text-xs text-neutral-400 font-medium">
                      <span>{car.make}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{car.year}</span>
                      <span aria-hidden="true"> · </span>
                      <span className="tabular-nums">
                        {car.mileageKm.toLocaleString('en-US')} km
                      </span>
                    </p>

                    <h3 className="mt-1.5 text-lg font-bold text-white leading-snug">
                      <a
                        href={carHref}
                        onClick={(e) => {
                          if (isModifiedClick(e)) return;
                          e.preventDefault();
                          onSelectCar(car);
                        }}
                        className="hover:text-amber-400 transition-colors"
                      >
                        {car.make} {car.model}
                      </a>
                    </h3>

                    <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-neutral-400 border-t border-neutral-800/80 pt-3">
                      <div>
                        <dt className="inline">Make: </dt>
                        <dd className="inline text-neutral-200 font-medium">{car.make}</dd>
                      </div>
                      <div>
                        <dt className="inline">Model: </dt>
                        <dd className="inline text-neutral-200 font-medium">{car.model}</dd>
                      </div>
                      <div>
                        <dt className="inline">Year: </dt>
                        <dd className="inline text-neutral-200 font-medium tabular-nums">{car.year}</dd>
                      </div>
                      <div>
                        <dt className="inline">{t.featured.mileageLabel}: </dt>
                        <dd className="inline text-neutral-200 font-medium tabular-nums">
                          {car.mileageKm.toLocaleString('en-US')} km
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="pt-4 border-t border-neutral-800 flex items-end justify-between gap-3">
                    <div>
                      <p className="text-xl font-bold text-white tabular-nums">
                        €{car.priceEur.toLocaleString('en-US')}
                      </p>
                      <p className="text-xs font-medium text-neutral-300 mt-0.5">
                        {car.vatDeductible ? t.featured.vatDeductible : t.featured.marginScheme}
                      </p>
                    </div>

                    <a
                      href={carHref}
                      onClick={(e) => {
                        if (isModifiedClick(e)) return;
                        e.preventDefault();
                        onSelectCar(car);
                      }}
                      className="inline-flex items-center justify-center px-4 py-2.5 min-h-[40px] rounded-lg bg-amber-500 hover:bg-amber-400 text-neutral-950 text-xs font-bold transition-colors whitespace-nowrap shrink-0"
                    >
                      {t.featured.ctaDetails}
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
