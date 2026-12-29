import bmwM3TouringImg from '../assets/images/stock_bmw_m3_touring_1798404037515.jpg';
import amgC63EstateImg from '../assets/images/stock_amg_c63_estate_1798404037465.jpg';
import amgG63Img from '../assets/images/stock_amg_g63_1798404037446.jpg';
import audiRs3Img from '../assets/images/stock_audi_rs3_sportback_1798404038344.jpg';
import porsche911Img from '../assets/images/stock_porsche_911_992_1798404038476.jpg';
import audiR8Img from '../assets/images/stock_audi_r8_v10_1798404038546.jpg';
import porschePanameraImg from '../assets/images/stock_porsche_panamera_turismo_1798514600390.jpg';
import audiRsq8Img from '../assets/images/stock_audi_rsq8_suv_1798514601019.jpg';
import vwGolfRImg from '../assets/images/stock_vw_golf_r_1798514601612.jpg';
import amgA45sImg from '../assets/images/stock_amg_a45s_hatch_1798514600580.jpg';
import toyotaGrYarisImg from '../assets/images/stock_toyota_gr_yaris_1798514602492.jpg';
import bmwM4CompImg from '../assets/images/stock_bmw_m4_competition_1798514602342.jpg';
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
  // Detailed modal specs (reference model specifications)
  engine: string;
  powerOutput: string;
  acceleration: string;
  drivetrain: string;
  transmission: string;
  hubLocation: string;
  highlights: string[];
  exportDetails: string[];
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
    engine: '3.0L TwinPower Turbo Inline-6 (S58 / B58)',
    powerOutput: '374 – 510 hp',
    acceleration: '3.6 – 4.5 s (0–100 km/h)',
    drivetrain: 'M xDrive AWD (2WD Mode on M3)',
    transmission: '8-speed M Steptronic Automatic',
    hubLocation: 'Amsterdam Central Hub (Arena Boulevard)',
    highlights: [
      'BMW Curved Display with M Head-Up Display & Live Telemetry',
      'M Carbon Bucket Seats / Heated Merino Leather Interior',
      'Adaptive M Suspension & Active M Differential',
      'Verified Paint-Depth & BMW Digital Service History',
    ],
    exportDetails: [
      'Complete EU registration & COC paperwork prepared prior to handover',
      'Fast B2B net export invoice or private margin purchase',
      'Live WhatsApp video walkaround & cold-start clip on request',
      'Insured EU-wide enclosed or open carrier delivery',
    ],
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
    engine: '4.0L Handcrafted Biturbo V8 (M177)',
    powerOutput: '510 – 612 hp',
    acceleration: '3.5 – 4.1 s (0–100 km/h)',
    drivetrain: 'RWD (C63 S) / 4MATIC+ (E63 S)',
    transmission: 'AMG SPEEDSHIFT MCT 9G',
    hubLocation: 'Amsterdam Central Hub (Arena Boulevard)',
    highlights: [
      'AMG Performance Switchable Exhaust System',
      'Burmester Surround Sound & Panoramic Glass Roof',
      'AMG Ride Control+ Suspension & Performance Seats',
      'Complete Mercedes-Benz Digital Service Record',
    ],
    exportDetails: [
      'Full RDW deregistration & EU COC documentation handled',
      'Export plates ready for same-day European drive-away',
      'Transparent EUR contract with zero hidden fees',
      'Enclosed transport available to DE, FR, AT, CH, IT & SE',
    ],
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
    image: porschePanameraImg,
    imageAlt: 'Porsche Panamera Sport Turismo chalk grey luxury performance wagon front three-quarter view',
    silhouette: 'wagon',
    chassisLabel: '971 / J1',
    engine: 'Twin-Turbo V6/V8 Hybrid or Dual-Motor EV',
    powerOutput: '462 – 761 hp',
    acceleration: '2.9 – 4.4 s (0–100 km/h)',
    drivetrain: 'All-Wheel Drive (PTM)',
    transmission: '8-speed PDK / 2-speed EV Drive',
    hubLocation: 'Amsterdam Central Hub (Arena Boulevard)',
    highlights: [
      'Sport Chrono Package & Adaptive Air Suspension (PASM)',
      'Rear-Axle Steering & Porsche Ceramic Composite Option',
      'BOSE / Burmester Audio & Soft-Close Doors',
      'Porsche Service History & Battery State-of-Health Check',
    ],
    exportDetails: [
      'Official EU COC & WLTP emissions sheet for national tax calculation',
      'High-voltage battery health certificate for hybrid / EV specs',
      'Zero-hassle cross-border VAT / Margin invoicing',
      'Enclosed insured carrier straight to your address in Europe',
    ],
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
    image: audiRsq8Img,
    imageAlt: 'Audi RS Q8 Daytona grey flagship performance SUV front three-quarter view',
    silhouette: 'suv',
    chassisLabel: 'RS Q8 / RS Q3',
    engine: '4.0L Twin-Turbo V8 / 2.5L TFSI 5-Cyl',
    powerOutput: '400 – 600 hp',
    acceleration: '3.8 – 4.5 s (0–100 km/h)',
    drivetrain: 'quattro All-Wheel Drive',
    transmission: '8-speed Tiptronic / 7-speed S tronic',
    hubLocation: 'Amsterdam Central Hub (Arena Boulevard)',
    highlights: [
      '23-inch Forged Wheels & RS Sport Exhaust (RS Q8 / SQ8)',
      'Adaptive Air Suspension & All-Wheel Steering',
      'Panoramic Sunroof, Head-Up Display & 360° Cameras',
      'Verified Non-Accident History & Multi-Point Inspection',
    ],
    exportDetails: [
      'EU COC & RDW export clearance prepared within 24 hours',
      'Temporary transit plates with valid EU liability insurance',
      'Clear B2B net export option on VAT-qualifying chassis',
      'Door-to-door enclosed or multi-car EU delivery',
    ],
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
    engine: '4.0L Handcrafted Biturbo V8 (M177)',
    powerOutput: '510 – 585 hp',
    acceleration: '3.8 – 4.5 s (0–100 km/h)',
    drivetrain: 'AMG Performance 4MATIC AWD',
    transmission: 'AMG SPEEDSHIFT TCT 9G / MCT 9G',
    hubLocation: 'Rotterdam Port Logistics Hub (Waalhaven)',
    highlights: [
      'G Manufaktur Nappa Leather & Burmester 3D Audio',
      '22-inch Forged AMG Cross-Spoke Wheels & Red Calipers',
      'Night Package, 360° Camera & Adaptive Dampers',
      'Clean Provenance & Comprehensive Pre-Delivery Check',
    ],
    exportDetails: [
      'Fully enclosed high-value insured transport across Europe',
      'Customs, T1/EUR.1 & EU COC support for EU and non-EU buyers',
      'Private fly-in pickup from Schiphol Airport (15 min away)',
      'Clear VAT / Margin breakdown provided before reservation',
    ],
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
    image: vwGolfRImg,
    imageAlt: 'Volkswagen Golf R Lapiz blue performance hot hatch front three-quarter view',
    silhouette: 'hatch',
    chassisLabel: 'Mk7.5 / Mk8',
    engine: '2.0L TSI Turbo Inline-4 (EA888)',
    powerOutput: '300 – 333 hp',
    acceleration: '4.6 – 5.6 s (0–100 km/h)',
    drivetrain: '4MOTION AWD (Golf R) / FWD LSD (GTI CS)',
    transmission: '7-speed DSG Dual-Clutch Automatic',
    hubLocation: 'Amsterdam Central Hub (Arena Boulevard)',
    highlights: [
      'R-Performance Torque Vectoring / Akrapovič Exhaust Option',
      'IQ.LIGHT Matrix LED Headlights & DCC Adaptive Chassis',
      'Digital Cockpit Pro & Heated Sport Bucket Seats',
      'Inspected Mileage, Chassis & Service History Report',
    ],
    exportDetails: [
      'Easy EU registration with official VW Certificate of Conformity',
      'Cost-effective open or enclosed transport across Europe',
      'Same-day export plate arrangement for personal pickup',
      'Transparent EUR price quote including optional delivery',
    ],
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
    engine: '2.5L TFSI Turbo Inline-5 (EA855 evo)',
    powerOutput: '400 hp / 500 Nm',
    acceleration: '3.8 s (0–100 km/h)',
    drivetrain: 'quattro AWD with RS Torque Splitter',
    transmission: '7-speed S tronic Dual-Clutch',
    hubLocation: 'Amsterdam Central Hub (Arena Boulevard)',
    highlights: [
      'Iconic 5-Cylinder Sound & Optional RS Sport Exhaust',
      'RS Adaptive Suspension, Ceramic Brake Option & Matrix LED',
      'Virtual Cockpit Plus & Fine Nappa Honeycomb RS Seats',
      'Verified Paint Thickness & Full Audi Maintenance Record',
    ],
    exportDetails: [
      'EU COC & RDW export clearance handled by our in-house desk',
      'Temporary transit plates ready for European road trips home',
      'VAT / Margin invoice status clearly verified per unit',
      'Fast WhatsApp video walkthrough & cold-start audio clip',
    ],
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
    image: amgA45sImg,
    imageAlt: 'Mercedes-AMG A45 S 4MATIC+ matte grey performance hot hatch front three-quarter view',
    silhouette: 'hatch',
    chassisLabel: 'W177',
    engine: '2.0L Handcrafted Turbo Inline-4 (M139)',
    powerOutput: '421 hp / 500 Nm',
    acceleration: '3.9 s (0–100 km/h)',
    drivetrain: 'AMG Performance 4MATIC+ (Drift Mode)',
    transmission: 'AMG SPEEDSHIFT DCT 8G',
    hubLocation: 'Amsterdam Central Hub (Arena Boulevard)',
    highlights: [
      'AMG Aerodynamics Package & 19-inch Forged Cross-Spoke Wheels',
      'AMG Performance Seats, MBUX Track Pace & Burmester Audio',
      'MULTIBEAM LED Headlights & Panoramic Sliding Sunroof',
      'Full Mercedes-Benz Service & Multi-Point Inspection Check',
    ],
    exportDetails: [
      'COC & export registration documents included for EU buyers',
      'Direct insured delivery to DE, FR, BE, AT, ES, IT & Nordics',
      'No hidden dealer preparation or export handling surprises',
      'Private showroom viewing or live WhatsApp walkaround',
    ],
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
    image: toyotaGrYarisImg,
    imageAlt: 'Toyota GR Yaris pearl white rally-bred performance hot hatch front three-quarter view',
    silhouette: 'hatch',
    chassisLabel: 'GXPA16',
    engine: '1.6L Turbo Inline-3 (G16E-GTS)',
    powerOutput: '261 – 280 hp',
    acceleration: '5.2 – 5.5 s (0–100 km/h)',
    drivetrain: 'GR-FOUR Variable AWD (Torsen LSDs)',
    transmission: '6-speed Manual / 8-speed GR-DAT',
    hubLocation: 'Amsterdam Central Hub (Arena Boulevard)',
    highlights: [
      'High Performance / Circuit Pack with Front & Rear Torsen LSDs',
      'Forged BBS 18-inch Alloy Wheels & Forged Carbon-Fiber Roof',
      'Red 4-Piston Brakes, Alcantara Sport Seats & Dual-Zone AC',
      'Original Unmodified Specification & Full Toyota History',
    ],
    exportDetails: [
      'EU Certificate of Conformity ready for fast registration',
      'Ideal enthusiast import with competitive EU delivery pricing',
      'Clear paint-depth & underbody inspection photos available',
      'Reserve online or verify live via WhatsApp video call',
    ],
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
    engine: '3.0L Twin-Turbo / 4.0L Naturally Aspirated Flat-6',
    powerOutput: '385 – 510 hp',
    acceleration: '3.2 – 4.0 s (0–100 km/h)',
    drivetrain: 'Rear-Wheel Drive / Carrera 4 AWD',
    transmission: '8-speed PDK / 7-speed Manual',
    hubLocation: 'Amsterdam Central Hub (Arena Boulevard)',
    highlights: [
      'Sport Chrono Package, Sport Exhaust & PASM Sport Suspension',
      'Matrix LED Headlights, Front-Axle Lift & BOSE Audio',
      '18-Way Adaptive Sport Seats Plus / Carbon Bucket Option',
      'Full Porsche Centre History & Over-Rev / DME Check',
    ],
    exportDetails: [
      'Climate-protected enclosed transporter across all of Europe',
      'Complete EU COC, provenance dossier & export invoice',
      'Private airport transfer from Schiphol for in-person viewing',
      'Insured cross-border handover with transparent EUR terms',
    ],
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
    image: bmwM4CompImg,
    imageAlt: 'BMW M4 Competition Isle of Man green performance coupe front three-quarter view',
    silhouette: 'coupe',
    chassisLabel: 'F87 / G87 / G82',
    engine: '3.0L TwinPower Turbo Inline-6 (S55 / S58)',
    powerOutput: '410 – 510 hp',
    acceleration: '3.5 – 4.2 s (0–100 km/h)',
    drivetrain: 'RWD / M xDrive AWD',
    transmission: '8-speed M Steptronic / 6-speed Manual',
    hubLocation: 'Amsterdam Central Hub (Arena Boulevard)',
    highlights: [
      'M Carbon Roof, M Carbon Exterior & M Driver’s Package',
      'Forged Double-Spoke Wheels & Carbon-Ceramic Brake Option',
      'Adaptive M Chassis, Active M Differential & Head-Up Display',
      'Verified Non-Accident Bodywork & Complete BMW History',
    ],
    exportDetails: [
      'Full EU COC & Dutch RDW export paperwork prepared in-house',
      'Transit plates with European coverage issued same day',
      'Door-to-door enclosed delivery across Europe in 3–5 days',
      'Cold-start clip & live walkaround via WhatsApp anytime',
    ],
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
    engine: '5.2L Naturally Aspirated V10 (FSI)',
    powerOutput: '570 – 620 hp',
    acceleration: '3.1 – 3.4 s (0–100 km/h)',
    drivetrain: 'quattro Permanent All-Wheel Drive',
    transmission: '7-speed S tronic Dual-Clutch',
    hubLocation: 'Rotterdam Port Logistics Hub (Waalhaven)',
    highlights: [
      'Carbon-Ceramic Brakes & Carbon Fiber Sideblades / Aero',
      'Bang & Olufsen Sound, Laser Headlights & Sport Exhaust',
      'Quilted Fine Nappa Leather R8 Bucket Seats & Virtual Cockpit',
      'Collector-Grade Provenance & Complete Audi Service File',
    ],
    exportDetails: [
      'Dedicated single-car enclosed insured EU transport',
      'Full EU COC, customs & export documentation managed end-to-end',
      'Discreet private viewing by appointment near Schiphol Airport',
      'Direct WhatsApp specialist line for high-value inquiries',
    ],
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
