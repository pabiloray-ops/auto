import rs6AvantImg from '../assets/images/rs6_front_blue_1793889674947.jpg';
import bmwM3TouringImg from '../assets/images/stock_bmw_m3_touring_1798404037515.jpg';
import amgC63EstateImg from '../assets/images/stock_amg_c63_estate_1798404037465.jpg';
import bmwX5Img from '../assets/images/bmw_x5_50e_1789008795438.jpg';
import amgG63Img from '../assets/images/stock_amg_g63_1798404037446.jpg';
import porscheMacanGtsImg from '../assets/images/porsche_macan_gts_1789008776245.jpg';
import audiRs3Img from '../assets/images/stock_audi_rs3_sportback_1798404038344.jpg';
import porsche911Img from '../assets/images/stock_porsche_911_992_1798404038476.jpg';
import audiR8Img from '../assets/images/stock_audi_r8_v10_1798404038546.jpg';
import { SITE_CONFIG } from '../config/site';
import type { Car } from '../types';

export type PerformanceCategoryTab =
  | 'All'
  | 'Fast Wagons & Sedans'
  | 'Performance SUVs'
  | 'Hot Hatches'
  | 'Sports Cars & Coupes';

export type PerformanceCategory = Exclude<PerformanceCategoryTab, 'All'>;

export type StockSilhouette = 'wagon' | 'suv' | 'hatch' | 'coupe';

export interface PerformanceStockItem {
  id: string;
  category: PerformanceCategory;
  make: string;
  model: string;
  variant: string;
  fullName: string;
  description: string;
  // EDIT THESE PLACEHOLDER FIELDS WITH YOUR EXACT LIVE STOCK NUMBERS:
  year: string;
  mileageKm: string;
  priceEur: string;
  vatStatus: string;
  image?: string;
  imageAlt: string;
  silhouette: StockSilhouette;
  chassisLabel: string;
}

export const PERFORMANCE_CATEGORY_TABS: PerformanceCategoryTab[] = [
  'All',
  'Fast Wagons & Sedans',
  'Performance SUVs',
  'Hot Hatches',
  'Sports Cars & Coupes',
];

export const PERFORMANCE_STOCK_ITEMS: PerformanceStockItem[] = [
  // Category: Fast Wagons & Sedans
  {
    id: 'stock-audi-rs6-avant-c7-c8',
    category: 'Fast Wagons & Sedans',
    make: 'Audi',
    model: 'RS6 Avant',
    variant: '(C7 / C8)',
    fullName: 'Audi RS6 Avant (C7 / C8)',
    description:
      "One of Europe's most searched performance wagons with commanding power and everyday practicality.",
    year: 'TBD', // EDIT: e.g. '2024'
    mileageKm: 'TBD km', // EDIT: e.g. '14,500 km'
    priceEur: '€ TBD', // EDIT: e.g. '€129,900'
    vatStatus: 'VAT / Margin', // EDIT: 'VAT Deductible' or 'Margin Scheme'
    image: rs6AvantImg,
    imageAlt: 'Audi RS6 Avant C8 performance wagon',
    silhouette: 'wagon',
    chassisLabel: 'C7 / C8',
  },
  {
    id: 'stock-bmw-m3-touring-m340i',
    category: 'Fast Wagons & Sedans',
    make: 'BMW',
    model: 'M3 Touring & M340i Touring',
    variant: '(G81)',
    fullName: 'BMW M3 Touring (G81) & M340i Touring',
    description:
      "Highly sought-after touring models, led by BMW's first-ever M3 wagon.",
    year: 'TBD', // EDIT: e.g. '2024'
    mileageKm: 'TBD km', // EDIT: e.g. '8,200 km'
    priceEur: '€ TBD', // EDIT: e.g. '€109,900'
    vatStatus: 'VAT / Margin', // EDIT: 'VAT Deductible' or 'Margin Scheme'
    image: bmwM3TouringImg,
    imageAlt: 'BMW M3 Touring G81 performance wagon front three-quarter view',
    silhouette: 'wagon',
    chassisLabel: 'G81 / G21',
  },
  {
    id: 'stock-mercedes-amg-c63s-e63s-estate',
    category: 'Fast Wagons & Sedans',
    make: 'Mercedes-AMG',
    model: 'C63 S & E63 S Estate',
    variant: '(W205 V8)',
    fullName: 'Mercedes-AMG C63 S (W205 V8) & E63 S Estate',
    description:
      'Iconic V8 performance estates with strong enthusiast demand across Europe.',
    year: 'TBD', // EDIT: e.g. '2021'
    mileageKm: 'TBD km', // EDIT: e.g. '32,000 km'
    priceEur: '€ TBD', // EDIT: e.g. '€79,900'
    vatStatus: 'VAT / Margin', // EDIT: 'VAT Deductible' or 'Margin Scheme'
    image: amgC63EstateImg,
    imageAlt: 'Mercedes-AMG C63 S W205 V8 estate performance wagon',
    silhouette: 'wagon',
    chassisLabel: 'W205 / S213',
  },
  {
    id: 'stock-porsche-panamera-taycan-turismo',
    category: 'Fast Wagons & Sedans',
    make: 'Porsche',
    model: 'Panamera Sport Turismo',
    variant: '/ Taycan Cross Turismo',
    fullName: 'Porsche Panamera Sport Turismo / Taycan Cross Turismo',
    description:
      'Luxury badge prestige combined with everyday usability.',
    year: 'TBD', // EDIT: e.g. '2023'
    mileageKm: 'TBD km', // EDIT: e.g. '19,000 km'
    priceEur: '€ TBD', // EDIT: e.g. '€94,500'
    vatStatus: 'VAT / Margin', // EDIT: 'VAT Deductible' or 'Margin Scheme'
    imageAlt: 'Porsche Panamera Sport Turismo and Taycan Cross Turismo performance wagon',
    silhouette: 'wagon',
    chassisLabel: '971 / J1',
  },

  // Category: Performance SUVs
  {
    id: 'stock-audi-rsq8-sq8-rsq3',
    category: 'Performance SUVs',
    make: 'Audi',
    model: 'RS Q8 / SQ8 / RS Q3',
    variant: 'Quattro Performance',
    fullName: 'Audi RS Q8 / SQ8 / RS Q3',
    description:
      'Bold flagship performance SUVs complementing the RS4 lineup.',
    year: 'TBD', // EDIT: e.g. '2024'
    mileageKm: 'TBD km', // EDIT: e.g. '11,000 km'
    priceEur: '€ TBD', // EDIT: e.g. '€134,900'
    vatStatus: 'VAT / Margin', // EDIT: 'VAT Deductible' or 'Margin Scheme'
    imageAlt: 'Audi RS Q8 SQ8 and RS Q3 flagship performance SUV',
    silhouette: 'suv',
    chassisLabel: 'RS Q8 / RS Q3',
  },
  {
    id: 'stock-bmw-x3m-x5m-competition',
    category: 'Performance SUVs',
    make: 'BMW',
    model: 'X3 M / X5 M',
    variant: 'Competition',
    fullName: 'BMW X3 M / X5 M Competition',
    description:
      'Consistently popular across Western and Northern Europe.',
    year: 'TBD', // EDIT: e.g. '2023'
    mileageKm: 'TBD km', // EDIT: e.g. '22,400 km'
    priceEur: '€ TBD', // EDIT: e.g. '€104,900'
    vatStatus: 'VAT / Margin', // EDIT: 'VAT Deductible' or 'Margin Scheme'
    image: bmwX5Img,
    imageAlt: 'BMW X5 M Competition black luxury performance SUV',
    silhouette: 'suv',
    chassisLabel: 'F97 / F95',
  },
  {
    id: 'stock-mercedes-amg-g63-glc63s',
    category: 'Performance SUVs',
    make: 'Mercedes-AMG',
    model: 'G63 & GLC 63 S',
    variant: 'V8 Biturbo 4MATIC+',
    fullName: 'Mercedes-AMG G63 & GLC 63 S',
    description:
      'High-demand icons with strong cross-border export appeal.',
    year: 'TBD', // EDIT: e.g. '2023'
    mileageKm: 'TBD km', // EDIT: e.g. '15,000 km'
    priceEur: '€ TBD', // EDIT: e.g. '€198,000'
    vatStatus: 'VAT / Margin', // EDIT: 'VAT Deductible' or 'Margin Scheme'
    image: amgG63Img,
    imageAlt: 'Mercedes-AMG G63 black luxury performance SUV showroom view',
    silhouette: 'suv',
    chassisLabel: 'W463A / X253',
  },
  {
    id: 'stock-porsche-macan-cayenne-gts',
    category: 'Performance SUVs',
    make: 'Porsche',
    model: 'Macan GTS / Cayenne GTS',
    variant: 'GTS Sport',
    fullName: 'Porsche Macan GTS / Cayenne GTS',
    description:
      'Sharp-handling daily drivers favored by enthusiasts.',
    year: 'TBD', // EDIT: e.g. '2024'
    mileageKm: 'TBD km', // EDIT: e.g. '9,800 km'
    priceEur: '€ TBD', // EDIT: e.g. '€92,900'
    vatStatus: 'VAT / Margin', // EDIT: 'VAT Deductible' or 'Margin Scheme'
    image: porscheMacanGtsImg,
    imageAlt: 'Porsche Macan GTS performance SUV front view',
    silhouette: 'suv',
    chassisLabel: '95B / E3',
  },

  // Category: Hot Hatches
  {
    id: 'stock-vw-golf-r-gti-clubsport',
    category: 'Hot Hatches',
    make: 'Volkswagen',
    model: 'Golf R / GTI Clubsport',
    variant: '20 / Performance',
    fullName: 'Volkswagen Golf R / GTI Clubsport',
    description:
      "Europe's benchmark all-weather hot hatches.",
    year: 'TBD', // EDIT: e.g. '2024'
    mileageKm: 'TBD km', // EDIT: e.g. '12,000 km'
    priceEur: '€ TBD', // EDIT: e.g. '€49,900'
    vatStatus: 'VAT / Margin', // EDIT: 'VAT Deductible' or 'Margin Scheme'
    imageAlt: 'Volkswagen Golf R and GTI Clubsport performance hot hatch',
    silhouette: 'hatch',
    chassisLabel: 'Mk7.5 / Mk8',
  },
  {
    id: 'stock-audi-rs3-sportback-sedan',
    category: 'Hot Hatches',
    make: 'Audi',
    model: 'RS3 Sportback / Sedan',
    variant: '(8V & 8Y)',
    fullName: 'Audi RS3 Sportback / Sedan (8V & 8Y)',
    description:
      'Legendary 5-cylinder performance in a compact package.',
    year: 'TBD', // EDIT: e.g. '2023'
    mileageKm: 'TBD km', // EDIT: e.g. '16,500 km'
    priceEur: '€ TBD', // EDIT: e.g. '€66,900'
    vatStatus: 'VAT / Margin', // EDIT: 'VAT Deductible' or 'Margin Scheme'
    image: audiRs3Img,
    imageAlt: 'Audi RS3 Sportback 8Y dark grey performance hot hatch',
    silhouette: 'hatch',
    chassisLabel: '8V / 8Y',
  },
  {
    id: 'stock-mercedes-amg-a45-s',
    category: 'Hot Hatches',
    make: 'Mercedes-AMG',
    model: 'A45 S',
    variant: '4MATIC+ (W177)',
    fullName: 'Mercedes-AMG A45 S',
    description:
      'Maximum compact power with advanced all-wheel drive.',
    year: 'TBD', // EDIT: e.g. '2023'
    mileageKm: 'TBD km', // EDIT: e.g. '18,200 km'
    priceEur: '€ TBD', // EDIT: e.g. '€59,900'
    vatStatus: 'VAT / Margin', // EDIT: 'VAT Deductible' or 'Margin Scheme'
    imageAlt: 'Mercedes-AMG A45 S 4MATIC+ compact performance hot hatch',
    silhouette: 'hatch',
    chassisLabel: 'W177',
  },
  {
    id: 'stock-toyota-gr-yaris',
    category: 'Hot Hatches',
    make: 'Toyota',
    model: 'GR Yaris',
    variant: 'High Performance / Circuit',
    fullName: 'Toyota GR Yaris',
    description:
      'Rally-bred cult classic with strong enthusiast value.',
    year: 'TBD', // EDIT: e.g. '2023'
    mileageKm: 'TBD km', // EDIT: e.g. '9,500 km'
    priceEur: '€ TBD', // EDIT: e.g. '€44,900'
    vatStatus: 'VAT / Margin', // EDIT: 'VAT Deductible' or 'Margin Scheme'
    imageAlt: 'Toyota GR Yaris rally-bred performance hot hatch',
    silhouette: 'hatch',
    chassisLabel: 'GXPA16',
  },

  // Category: Sports Cars & Coupes
  {
    id: 'stock-porsche-911-991-992',
    category: 'Sports Cars & Coupes',
    make: 'Porsche',
    model: '911',
    variant: '(991 / 992 Carrera, GTS, GT3)',
    fullName: 'Porsche 911 (991 / 992 Carrera, GTS, GT3)',
    description:
      'Timeless benchmark with strong European demand and residual value.',
    year: 'TBD', // EDIT: e.g. '2023'
    mileageKm: 'TBD km', // EDIT: e.g. '7,800 km'
    priceEur: '€ TBD', // EDIT: e.g. '€169,900'
    vatStatus: 'VAT / Margin', // EDIT: 'VAT Deductible' or 'Margin Scheme'
    image: porsche911Img,
    imageAlt: 'Porsche 911 992 Carrera GTS agate grey sports coupe',
    silhouette: 'coupe',
    chassisLabel: '991 / 992',
  },
  {
    id: 'stock-bmw-m2-m4-competition',
    category: 'Sports Cars & Coupes',
    make: 'BMW',
    model: 'M2 & M4 Competition',
    variant: '(F87 / G87 / G82)',
    fullName: 'BMW M2 (F87 / G87) & M4 Competition',
    description:
      'Focused enthusiast coupes with sharp chassis dynamics.',
    year: 'TBD', // EDIT: e.g. '2023'
    mileageKm: 'TBD km', // EDIT: e.g. '14,000 km'
    priceEur: '€ TBD', // EDIT: e.g. '€86,900'
    vatStatus: 'VAT / Margin', // EDIT: 'VAT Deductible' or 'Margin Scheme'
    imageAlt: 'BMW M2 F87 G87 and M4 Competition performance coupe',
    silhouette: 'coupe',
    chassisLabel: 'F87 / G87 / G82',
  },
  {
    id: 'stock-audi-r8-v10',
    category: 'Sports Cars & Coupes',
    make: 'Audi',
    model: 'R8 V10',
    variant: 'Performance Quattro',
    fullName: 'Audi R8 V10',
    description:
      'V10 halo supercar built to turn heads across Europe.',
    year: 'TBD', // EDIT: e.g. '2022'
    mileageKm: 'TBD km', // EDIT: e.g. '11,200 km'
    priceEur: '€ TBD', // EDIT: e.g. '€179,000'
    vatStatus: 'VAT / Margin', // EDIT: 'VAT Deductible' or 'Margin Scheme'
    image: audiR8Img,
    imageAlt: 'Audi R8 V10 Performance coupe dark grey showroom view',
    silhouette: 'coupe',
    chassisLabel: 'Type 4S',
  },
];

export function matchesPerformanceCategory(
  car: Car,
  tab: PerformanceCategoryTab
): boolean {
  if (tab === 'All') return true;
  if (tab === 'Fast Wagons & Sedans') {
    return car.segment === 'Estate' || car.segment === 'Sedan';
  }
  if (tab === 'Performance SUVs') {
    return car.segment === 'SUV' || car.segment === 'Crossover';
  }
  if (tab === 'Hot Hatches') {
    return /civic type r|ioniq 5 n|golf|rs3|a45|gr yaris/i.test(car.name);
  }
  if (tab === 'Sports Cars & Coupes') {
    return car.segment === 'Coupe';
  }
  return true;
}

export function buildPerformanceVehicleJsonLd(item: PerformanceStockItem) {
  const numericYear = item.year.match(/\b(19|20)\d{2}\b/)?.[0];
  const parsedPrice = Number(item.priceEur.replace(/[^0-9.]/g, ''));

  return {
    '@context': 'https://schema.org',
    '@type': 'Vehicle',
    name: item.fullName,
    brand: { '@type': 'Brand', name: item.make },
    manufacturer: item.make,
    model: item.model,
    vehicleConfiguration: item.variant,
    bodyType: item.category,
    description: item.description,
    itemCondition: 'https://schema.org/UsedCondition',
    url: `${SITE_CONFIG.siteUrl}/inventory/#${item.id}`,
    ...(numericYear ? { vehicleModelDate: numericYear } : {}),
    offers: {
      '@type': 'Offer',
      url: `${SITE_CONFIG.siteUrl}/inventory/#${item.id}`,
      priceCurrency: 'EUR',
      ...(Number.isFinite(parsedPrice) && parsedPrice > 0 ? { price: parsedPrice } : {}),
      availability: 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/UsedCondition',
      seller: {
        '@type': 'AutoDealer',
        name: SITE_CONFIG.brandName,
        url: SITE_CONFIG.siteUrl,
      },
    },
  };
}

export function buildStockItemListJsonLd(
  visiblePerformanceItems: PerformanceStockItem[],
  visibleExistingCars: Car[]
) {
  const combined = [
    ...visiblePerformanceItems.map((item) => ({
      name: item.fullName,
      url: `${SITE_CONFIG.siteUrl}/inventory/#${item.id}`,
      brand: item.make,
    })),
    ...visibleExistingCars.map((car) => ({
      name: `${car.year} ${car.name}`,
      url: `${SITE_CONFIG.siteUrl}/cars/${encodeURIComponent(car.id)}/`,
      brand: car.make,
    })),
  ];

  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'RS4 Cars — In-Stock European Performance & Enthusiast Vehicles',
    url: `${SITE_CONFIG.siteUrl}/inventory/`,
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
          availability: 'https://schema.org/InStock',
          priceCurrency: 'EUR',
        },
      },
    })),
  };
}
