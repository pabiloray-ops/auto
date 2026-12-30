import type { Car } from '../types';
import {
  PERFORMANCE_STOCK_ITEMS,
  type PerformanceStockItem,
} from './performanceStock';
import { SITE_CONFIG } from '../config/site';

export type StockCollectionGroup = 'category' | 'brand';

export interface StockCollectionDef {
  slug: string;
  path: string;
  group: StockCollectionGroup;
  label: string;
  h1: string;
  title: string;
  description: string;
  intro: string;
  matchesPerformance: (item: PerformanceStockItem) => boolean;
  matchesCar: (car: Car) => boolean;
}

export const STOCK_COLLECTIONS: StockCollectionDef[] = [
  // Column A — By Category / Body Style
  {
    slug: 'wagons',
    path: '/stock/wagons/',
    group: 'category',
    label: 'Wagons & Estates',
    h1: 'Performance Wagons & Estates In Stock',
    title: 'Performance Wagons & Estates for Sale Europe | RS4 Cars',
    description:
      'Browse inspected performance wagons and estates in stock across Europe—Audi RS6 Avant, BMW M3 Touring, Mercedes-AMG C63 S & E63 S Estate, and Porsche Sport Turismo.',
    intro:
      'Browse inspected performance wagons and estates available in stock across Europe with transparent EUR pricing and insured EU-wide delivery.',
    matchesPerformance: (item) =>
      item.category === 'Fast Wagons & Sedans' &&
      /avant|touring|estate|turismo/i.test(item.fullName),
    matchesCar: (car) => car.segment === 'Estate',
  },
  {
    slug: 'sedans',
    path: '/stock/sedans/',
    group: 'category',
    label: 'Sedans',
    h1: 'Executive & Performance Sedans In Stock',
    title: 'Used Performance Sedans for Sale Europe | RS4 Cars',
    description:
      'Explore inspected executive and performance sedans in stock in the Netherlands with EU export, COC documentation, and door-to-door delivery across Europe.',
    intro:
      'Explore inspected executive and performance sedans available in stock across Europe, ready for immediate reservation and EU-wide delivery.',
    matchesPerformance: (item) => /sedan|panamera/i.test(item.fullName),
    matchesCar: (car) => car.segment === 'Sedan',
  },
  {
    slug: 'suvs',
    path: '/stock/suvs/',
    group: 'category',
    label: 'SUVs',
    h1: 'Performance & Luxury SUVs In Stock',
    title: 'Performance SUVs for Sale Europe | RS4 Cars',
    description:
      'Browse inspected performance SUVs available in stock across Europe—Audi RS Q8, Mercedes-AMG G63 & GLC 63 S, BMW X5 xDrive50e, and Porsche Macan GTS.',
    intro:
      'Browse inspected performance SUVs available in stock across Europe with EU-wide delivery and full export paperwork handled.',
    matchesPerformance: (item) => item.category === 'Performance SUVs',
    matchesCar: (car) => car.segment === 'SUV' || car.segment === 'Crossover',
  },
  {
    slug: 'hot-hatches',
    path: '/stock/hot-hatches/',
    group: 'category',
    label: 'Hot Hatches',
    h1: 'Hot Hatches & Compact Performance In Stock',
    title: 'Hot Hatches for Sale Europe | RS4 Cars',
    description:
      'Discover inspected hot hatches in stock across Europe—Volkswagen Golf R, GTI Clubsport, Audi RS3 Sportback, Mercedes-AMG A45 S, Toyota GR Yaris, and Honda Civic Type R.',
    intro:
      'Discover Europe’s most sought-after hot hatches in stock from our Netherlands hub, inspected and ready for cross-border delivery.',
    matchesPerformance: (item) => item.category === 'Hot Hatches',
    matchesCar: (car) => /civic type r|ioniq 5 n|golf|rs3|a45|gr yaris/i.test(car.name),
  },
  {
    slug: 'coupes',
    path: '/stock/coupes/',
    group: 'category',
    label: 'Sports Cars & Coupes',
    h1: 'Sports Cars & Coupes In Stock',
    title: 'Sports Cars & Coupes for Sale Europe | RS4 Cars',
    description:
      'Explore pure sports cars and coupes in stock across Europe—Porsche 911 (991/992), BMW M2 & M4 Competition, Audi R8 V10, and Ford Mustang Dark Horse.',
    intro:
      'Explore inspected sports cars and enthusiast coupes available in stock across Europe with enclosed door-to-door delivery.',
    matchesPerformance: (item) => item.category === 'Sports Cars & Coupes',
    matchesCar: (car) => car.segment === 'Coupe',
  },

  // Column B — By Brand
  {
    slug: 'audi',
    path: '/stock/audi/',
    group: 'brand',
    label: 'Audi',
    h1: 'Audi RS & Performance Cars In Stock',
    title: 'Audi RS Cars for Sale Europe | RS4 Cars',
    description:
      'Browse inspected Audi performance cars in stock across Europe—RS6 Avant, RS3 Sportback & Sedan, RS Q8 / SQ8 / RS Q3, and Audi R8 V10 with EU export delivery.',
    intro:
      'Browse inspected Audi RS and performance models in stock across Europe, backed by transparent EUR pricing and full EU export documentation.',
    matchesPerformance: (item) => item.make.toLowerCase() === 'audi',
    matchesCar: (car) => car.make.toLowerCase() === 'audi',
  },
  {
    slug: 'bmw',
    path: '/stock/bmw/',
    group: 'brand',
    label: 'BMW',
    h1: 'BMW M & Performance Cars In Stock',
    title: 'BMW M Cars for Sale Europe | RS4 Cars',
    description:
      'Explore inspected BMW M and performance vehicles in stock across Europe—M3 Touring (G81), M340i Touring, X5 xDrive50e, and M2 / M4 Competition.',
    intro:
      'Explore inspected BMW M and Touring models available in stock from our Amsterdam hub with insured EU-wide delivery.',
    matchesPerformance: (item) => item.make.toLowerCase() === 'bmw',
    matchesCar: (car) => car.make.toLowerCase() === 'bmw',
  },
  {
    slug: 'mercedes-amg',
    path: '/stock/mercedes-amg/',
    group: 'brand',
    label: 'Mercedes-AMG',
    h1: 'Mercedes-AMG Performance Cars In Stock',
    title: 'Mercedes-AMG Cars for Sale Europe | RS4 Cars',
    description:
      'Browse inspected Mercedes-AMG vehicles in stock across Europe—C63 S & E63 S Estate, G63, GLC 63 S, and A45 S 4MATIC+ with transparent EUR pricing and EU delivery.',
    intro:
      'Browse inspected Mercedes-AMG estates, SUVs, and hot hatches available in stock with full export paperwork and insured transport across Europe.',
    matchesPerformance: (item) => item.make.toLowerCase() === 'mercedes-amg',
    matchesCar: (car) => car.make.toLowerCase().includes('mercedes'),
  },
  {
    slug: 'porsche',
    path: '/stock/porsche/',
    group: 'brand',
    label: 'Porsche',
    h1: 'Porsche Sports Cars & SUVs In Stock',
    title: 'Porsche Cars for Sale Europe | RS4 Cars',
    description:
      'Explore inspected Porsche vehicles in stock across Europe—911 (991/992), Macan GTS, Panamera Sport Turismo, and Taycan Cross Turismo.',
    intro:
      'Explore inspected Porsche sports cars, grand tourers, and GTS SUVs available in stock across Europe with insured enclosed delivery.',
    matchesPerformance: (item) => item.make.toLowerCase() === 'porsche',
    matchesCar: (car) => car.make.toLowerCase() === 'porsche',
  },
  {
    slug: 'volkswagen',
    path: '/stock/volkswagen/',
    group: 'brand',
    label: 'Volkswagen',
    h1: 'Volkswagen R & GTI Performance Cars In Stock',
    title: 'Volkswagen Golf R & GTI for Sale Europe | RS4 Cars',
    description:
      'Browse inspected Volkswagen Golf R and GTI Clubsport models in stock across Europe with transparent EUR pricing, inspection history, and EU-wide delivery.',
    intro:
      'Browse inspected Volkswagen performance hatchbacks available in stock across Europe with straightforward export paperwork and EU delivery.',
    matchesPerformance: (item) => item.make.toLowerCase() === 'volkswagen',
    matchesCar: (car) => car.make.toLowerCase() === 'volkswagen',
  },
  {
    slug: 'toyota',
    path: '/stock/toyota/',
    group: 'brand',
    label: 'Toyota',
    h1: 'Toyota GR & Hybrid Vehicles In Stock',
    title: 'Toyota GR Yaris & Hybrid Cars Europe | RS4 Cars',
    description:
      'Explore inspected Toyota performance and hybrid vehicles in stock across Europe, including the Toyota GR Yaris and RAV4 Prime PHEV with EU delivery.',
    intro:
      'Explore inspected Toyota enthusiast and hybrid models available in stock from our Netherlands hub with EU-wide delivery.',
    matchesPerformance: (item) => item.make.toLowerCase() === 'toyota',
    matchesCar: (car) => car.make.toLowerCase() === 'toyota',
  },
];

export const STOCK_CATEGORY_LINKS: Array<{ label: string; path: string; slug: string }> = [
  { label: 'All Stock', path: '/inventory/', slug: 'all' },
  ...STOCK_COLLECTIONS.filter((c) => c.group === 'category').map((c) => ({
    label: c.label,
    path: c.path,
    slug: c.slug,
  })),
];

export const STOCK_BRAND_LINKS: Array<{ label: string; path: string; slug: string }> =
  STOCK_COLLECTIONS.filter((c) => c.group === 'brand').map((c) => ({
    label: c.label,
    path: c.path,
    slug: c.slug,
  }));

export function getStockCollectionBySlug(slug: string): StockCollectionDef | undefined {
  const normalized = slug.toLowerCase().replace(/^\/+|\/+$/g, '');
  return STOCK_COLLECTIONS.find((c) => c.slug === normalized);
}

export function getFilteredStockForCollection(
  collection: StockCollectionDef,
  allCars: Car[]
): { performanceItems: PerformanceStockItem[]; cars: Car[] } {
  return {
    performanceItems: PERFORMANCE_STOCK_ITEMS.filter(collection.matchesPerformance),
    cars: allCars.filter(collection.matchesCar),
  };
}

export function buildCollectionPageJsonLd(
  collection: StockCollectionDef,
  performanceItems: PerformanceStockItem[],
  cars: Car[]
) {
  const canonicalUrl = `${SITE_CONFIG.siteUrl}${collection.path}`;
  const combined = [
    ...performanceItems.map((item) => {
      const parsedPrice = Number(item.priceEur.replace(/[^0-9.]/g, ''));
      return {
        name: item.fullName,
        brand: item.make,
        url: `${SITE_CONFIG.siteUrl}/cars/${encodeURIComponent(item.id)}/`,
        price: Number.isFinite(parsedPrice) && parsedPrice > 0 ? parsedPrice : undefined,
      };
    }),
    ...cars.map((car) => ({
      name: `${car.year} ${car.name}`,
      brand: car.make,
      url: `${SITE_CONFIG.siteUrl}/cars/${encodeURIComponent(car.id)}/`,
      price: car.priceEur,
    })),
  ];

  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: collection.h1,
    description: collection.description,
    url: canonicalUrl,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: combined.length,
      itemListElement: combined.map((entry, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'Vehicle',
          name: entry.name,
          brand: { '@type': 'Brand', name: entry.brand },
          url: entry.url,
          offers: {
            '@type': 'Offer',
            ...(entry.price ? { price: entry.price } : {}),
            availability: 'https://schema.org/InStock',
            priceCurrency: 'EUR',
          },
        },
      })),
    },
  };
}
