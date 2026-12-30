import type { Car, EngineType, VehicleSegment } from '../types';
import {
  PERFORMANCE_STOCK_ITEMS,
  type PerformanceStockItem,
} from './performanceStock';
import m3TouringSideImg from '../assets/images/m3_touring_side_1798643525021.jpg';
import m3TouringRearImg from '../assets/images/m3_touring_rear_1798643526555.jpg';
import m3TouringInteriorImg from '../assets/images/m3_touring_interior_1798643526285.jpg';
import m3TouringDetailImg from '../assets/images/m3_touring_detail_1798643526784.jpg';
import amgC63SideImg from '../assets/images/amg_c63_side_1798643527077.jpg';
import amgC63RearImg from '../assets/images/amg_c63_rear_1798643527191.jpg';
import amgC63InteriorImg from '../assets/images/amg_c63_interior_1798643975189.jpg';
import amgC63DetailImg from '../assets/images/amg_c63_detail_1798643975347.jpg';
import panameraSideImg from '../assets/images/panamera_side_1798644145577.jpg';
import panameraRearImg from '../assets/images/panamera_rear_1798644146732.jpg';
import panameraInteriorImg from '../assets/images/panamera_interior_1798644149457.jpg';
import panameraDetailImg from '../assets/images/panamera_detail_1798644147732.jpg';
import rsq8SideImg from '../assets/images/rsq8_side_1798644148294.jpg';
import rsq8RearImg from '../assets/images/rsq8_rear_1798644148477.jpg';
import rsq8InteriorImg from '../assets/images/rsq8_interior_1798644295968.jpg';
import rsq8DetailImg from '../assets/images/rsq8_detail_1798644297831.jpg';
import amgG63SideImg from '../assets/images/amg_g63_side_1798644297399.jpg';
import amgG63RearImg from '../assets/images/amg_g63_rear_1798644297592.jpg';
import amgG63InteriorImg from '../assets/images/amg_g63_interior_1798644297800.jpg';
import amgG63DetailImg from '../assets/images/amg_g63_detail_1798644297073.jpg';
import golfRSideImg from '../assets/images/golf_r_side_1798644402890.jpg';
import golfRRearImg from '../assets/images/golf_r_rear_1798644403719.jpg';
import golfRInteriorImg from '../assets/images/golf_r_interior_1798644403184.jpg';
import golfRDetailImg from '../assets/images/golf_r_detail_1798644402099.jpg';
import rs3SideImg from '../assets/images/rs3_side_1798644404629.jpg';
import rs3RearImg from '../assets/images/rs3_rear_1798644405270.jpg';
import rs3InteriorImg from '../assets/images/rs3_interior_1798644532703.jpg';
import rs3DetailImg from '../assets/images/rs3_detail_1798644532856.jpg';
import amgA45sSideImg from '../assets/images/amg_a45s_side_1798644534223.jpg';
import amgA45sRearImg from '../assets/images/amg_a45s_rear_1798644533810.jpg';
import amgA45sInteriorImg from '../assets/images/amg_a45s_interior_1798644534323.jpg';
import amgA45sDetailImg from '../assets/images/amg_a45s_detail_1798644534938.jpg';
import grYarisSideImg from '../assets/images/gr_yaris_side_1798644625055.jpg';
import grYarisRearImg from '../assets/images/gr_yaris_rear_1798644624453.jpg';
import grYarisInteriorImg from '../assets/images/gr_yaris_interior_1798644624677.jpg';
import grYarisDetailImg from '../assets/images/gr_yaris_detail_1798644625884.jpg';
import porsche911SideImg from '../assets/images/porsche_911_side_1798644627203.jpg';
import porsche911RearImg from '../assets/images/porsche_911_rear_1798644626702.jpg';
import porsche911InteriorImg from '../assets/images/porsche_911_coupe_interior_1798645005162.jpg';
import porsche911DetailImg from '../assets/images/porsche_911_detail_1798644890659.jpg';
import m4CompSideImg from '../assets/images/m4_comp_side_1798644891358.jpg';
import m4CompRearImg from '../assets/images/m4_comp_rear_1798644893243.jpg';
import m4CompInteriorImg from '../assets/images/m4_comp_interior_1798644892848.jpg';
import m4CompDetailImg from '../assets/images/m4_comp_detail_1798644892320.jpg';
import audiR8SideImg from '../assets/images/audi_r8_side_1798645002337.jpg';
import audiR8RearImg from '../assets/images/audi_r8_rear_1798645002841.jpg';
import audiR8InteriorImg from '../assets/images/audi_r8_interior_1798645002796.jpg';
import audiR8DetailImg from '../assets/images/audi_r8_detail_1798645005013.jpg';

interface ReferenceCarSpecs {
  year: number;
  priceEur: number;
  mileageKm: number;
  vatDeductible: boolean;
  segment: VehicleSegment;
  region: Car['region'];
  originCountry: string;
  engineType: EngineType;
  fuelType: string;
  drivetrain: Car['drivetrain'];
  powerHp: number;
  torqueNm: number;
  acceleration0100: number;
  topSpeedKmh: number;
  wltpEfficiency: Car['wltpEfficiency'];
  wltpConsumption: string;
  co2EmissionsGkm: number;
  warrantyMonths: number;
  vin: string;
  availabilityStatus: Car['availabilityStatus'];
}

// Reference European specs used when a PerformanceStockItem still holds TBD placeholders.
// Editing year, mileageKm, priceEur, or vatStatus inside performanceStock.ts automatically overrides these.
const REFERENCE_SPECS_BY_ID: Record<string, ReferenceCarSpecs> = {
  'stock-bmw-m3-touring-m340i': {
    year: 2024,
    priceEur: 109900,
    mileageKm: 8200,
    vatDeductible: true,
    segment: 'Estate',
    region: 'Europe',
    originCountry: 'Germany (Munich)',
    engineType: 'Petrol Turbo',
    fuelType: 'Petrol TwinPower Turbo I6',
    drivetrain: 'AWD',
    powerHp: 510,
    torqueNm: 650,
    acceleration0100: 3.6,
    topSpeedKmh: 280,
    wltpEfficiency: 'D',
    wltpConsumption: '10.1 L/100km WLTP',
    co2EmissionsGkm: 229,
    warrantyMonths: 36,
    vin: 'WBS11GB080FS48291',
    availabilityStatus: 'In Showroom (Amsterdam)',
  },
  'stock-mercedes-amg-c63s-e63s-estate': {
    year: 2021,
    priceEur: 79900,
    mileageKm: 32000,
    vatDeductible: false,
    segment: 'Estate',
    region: 'Europe',
    originCountry: 'Germany (Bremen)',
    engineType: 'Performance V8',
    fuelType: 'Petrol Biturbo V8',
    drivetrain: 'RWD',
    powerHp: 510,
    torqueNm: 700,
    acceleration0100: 4.1,
    topSpeedKmh: 280,
    wltpEfficiency: 'D',
    wltpConsumption: '10.8 L/100km WLTP',
    co2EmissionsGkm: 245,
    warrantyMonths: 24,
    vin: 'W1K2052871F943102',
    availabilityStatus: 'In Showroom (Amsterdam)',
  },
  'stock-porsche-panamera-taycan-turismo': {
    year: 2023,
    priceEur: 94500,
    mileageKm: 19000,
    vatDeductible: true,
    segment: 'Estate',
    region: 'Europe',
    originCountry: 'Germany (Leipzig)',
    engineType: 'Plug-in Hybrid',
    fuelType: 'Petrol V6 / Hybrid E-Drive',
    drivetrain: 'AWD',
    powerHp: 462,
    torqueNm: 700,
    acceleration0100: 4.4,
    topSpeedKmh: 280,
    wltpEfficiency: 'A',
    wltpConsumption: '2.2 L/100km • 21.8 kWh/100km',
    co2EmissionsGkm: 51,
    warrantyMonths: 24,
    vin: 'WP0ZZZ97ZPL184520',
    availabilityStatus: 'In Showroom (Amsterdam)',
  },
  'stock-audi-rsq8-sq8-rsq3': {
    year: 2024,
    priceEur: 134900,
    mileageKm: 11000,
    vatDeductible: true,
    segment: 'SUV',
    region: 'Europe',
    originCountry: 'Slovakia (Bratislava)',
    engineType: 'Performance V8',
    fuelType: 'Petrol Mild-Hybrid V8',
    drivetrain: 'AWD',
    powerHp: 600,
    torqueNm: 800,
    acceleration0100: 3.8,
    topSpeedKmh: 280,
    wltpEfficiency: 'D',
    wltpConsumption: '12.5 L/100km WLTP',
    co2EmissionsGkm: 283,
    warrantyMonths: 36,
    vin: 'WU1ZZZF1XRN019482',
    availabilityStatus: 'In Showroom (Amsterdam)',
  },
  'stock-mercedes-amg-g63-glc63s': {
    year: 2023,
    priceEur: 198000,
    mileageKm: 15000,
    vatDeductible: true,
    segment: 'SUV',
    region: 'Europe',
    originCountry: 'Austria (Graz)',
    engineType: 'Performance V8',
    fuelType: 'Petrol Biturbo V8',
    drivetrain: 'AWD',
    powerHp: 585,
    torqueNm: 850,
    acceleration0100: 4.5,
    topSpeedKmh: 240,
    wltpEfficiency: 'D',
    wltpConsumption: '14.4 L/100km WLTP',
    co2EmissionsGkm: 328,
    warrantyMonths: 24,
    vin: 'W1N4632761X428190',
    availabilityStatus: 'Port Arrival (Rotterdam)',
  },
  'stock-vw-golf-r-gti-clubsport': {
    year: 2024,
    priceEur: 49900,
    mileageKm: 12000,
    vatDeductible: true,
    segment: 'Crossover',
    region: 'Europe',
    originCountry: 'Germany (Wolfsburg)',
    engineType: 'Petrol Turbo',
    fuelType: 'Petrol TSI Inline-4',
    drivetrain: 'AWD',
    powerHp: 320,
    torqueNm: 420,
    acceleration0100: 4.7,
    topSpeedKmh: 270,
    wltpEfficiency: 'B',
    wltpConsumption: '7.8 L/100km WLTP',
    co2EmissionsGkm: 177,
    warrantyMonths: 24,
    vin: 'WVWZZZCDZRW184930',
    availabilityStatus: 'In Showroom (Amsterdam)',
  },
  'stock-audi-rs3-sportback-sedan': {
    year: 2023,
    priceEur: 66900,
    mileageKm: 16500,
    vatDeductible: true,
    segment: 'Sedan',
    region: 'Europe',
    originCountry: 'Germany (Ingolstadt)',
    engineType: 'Petrol Turbo',
    fuelType: 'Petrol 2.5 TFSI Inline-5',
    drivetrain: 'AWD',
    powerHp: 400,
    torqueNm: 500,
    acceleration0100: 3.8,
    topSpeedKmh: 280,
    wltpEfficiency: 'C',
    wltpConsumption: '8.9 L/100km WLTP',
    co2EmissionsGkm: 202,
    warrantyMonths: 24,
    vin: 'WAUZZZGY8PA091847',
    availabilityStatus: 'In Showroom (Amsterdam)',
  },
  'stock-mercedes-amg-a45-s': {
    year: 2023,
    priceEur: 59900,
    mileageKm: 18200,
    vatDeductible: true,
    segment: 'Crossover',
    region: 'Europe',
    originCountry: 'Germany (Rastatt)',
    engineType: 'Petrol Turbo',
    fuelType: 'Petrol Turbo Inline-4',
    drivetrain: 'AWD',
    powerHp: 421,
    torqueNm: 500,
    acceleration0100: 3.9,
    topSpeedKmh: 270,
    wltpEfficiency: 'C',
    wltpConsumption: '8.8 L/100km WLTP',
    co2EmissionsGkm: 200,
    warrantyMonths: 24,
    vin: 'W1K1770541N392014',
    availabilityStatus: 'In Showroom (Amsterdam)',
  },
  'stock-toyota-gr-yaris': {
    year: 2023,
    priceEur: 44900,
    mileageKm: 9500,
    vatDeductible: false,
    segment: 'Coupe',
    region: 'Japan',
    originCountry: 'Japan (Motomachi)',
    engineType: 'Petrol Turbo',
    fuelType: 'Petrol Turbo Inline-3',
    drivetrain: 'AWD',
    powerHp: 261,
    torqueNm: 360,
    acceleration0100: 5.5,
    topSpeedKmh: 230,
    wltpEfficiency: 'B',
    wltpConsumption: '8.2 L/100km WLTP',
    co2EmissionsGkm: 186,
    warrantyMonths: 36,
    vin: 'JTDAF4E360A018472',
    availabilityStatus: 'In Showroom (Amsterdam)',
  },
  'stock-porsche-911-991-992': {
    year: 2023,
    priceEur: 169900,
    mileageKm: 7800,
    vatDeductible: true,
    segment: 'Coupe',
    region: 'Europe',
    originCountry: 'Germany (Stuttgart-Zuffenhausen)',
    engineType: 'Petrol Turbo',
    fuelType: 'Petrol Twin-Turbo Flat-6',
    drivetrain: 'RWD',
    powerHp: 480,
    torqueNm: 570,
    acceleration0100: 3.4,
    topSpeedKmh: 311,
    wltpEfficiency: 'C',
    wltpConsumption: '10.4 L/100km WLTP',
    co2EmissionsGkm: 236,
    warrantyMonths: 36,
    vin: 'WP0ZZZ99ZPS218493',
    availabilityStatus: 'In Showroom (Amsterdam)',
  },
  'stock-bmw-m2-m4-competition': {
    year: 2023,
    priceEur: 86900,
    mileageKm: 14000,
    vatDeductible: true,
    segment: 'Coupe',
    region: 'Europe',
    originCountry: 'Germany (Munich)',
    engineType: 'Petrol Turbo',
    fuelType: 'Petrol TwinPower Turbo I6',
    drivetrain: 'RWD',
    powerHp: 510,
    torqueNm: 650,
    acceleration0100: 3.9,
    topSpeedKmh: 290,
    wltpEfficiency: 'C',
    wltpConsumption: '9.8 L/100km WLTP',
    co2EmissionsGkm: 223,
    warrantyMonths: 24,
    vin: 'WBS41AZ040CN48290',
    availabilityStatus: 'In Showroom (Amsterdam)',
  },
  'stock-audi-r8-v10': {
    year: 2022,
    priceEur: 179000,
    mileageKm: 11200,
    vatDeductible: false,
    segment: 'Coupe',
    region: 'Europe',
    originCountry: 'Germany (Böllinger Höfe)',
    engineType: 'Petrol Turbo',
    fuelType: 'Petrol Naturally Aspirated V10',
    drivetrain: 'AWD',
    powerHp: 620,
    torqueNm: 580,
    acceleration0100: 3.1,
    topSpeedKmh: 331,
    wltpEfficiency: 'D',
    wltpConsumption: '13.1 L/100km WLTP',
    co2EmissionsGkm: 297,
    warrantyMonths: 24,
    vin: 'WUABAAFX8N7901482',
    availabilityStatus: 'Port Arrival (Rotterdam)',
  },
};

function parsePositiveNumber(raw: string, fallback: number): number {
  const digits = raw.replace(/[^0-9]/g, '');
  const parsed = Number(digits);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

function getGalleryForPerformanceItem(item: PerformanceStockItem): Car['images'] {
  const main = item.image || '';
  if (item.id === 'stock-bmw-m3-touring-m340i') {
    return {
      exteriorFront: main,
      sideProfile: m3TouringSideImg,
      rearView: m3TouringRearImg,
      interior: m3TouringInteriorImg,
      detail: m3TouringDetailImg,
    };
  }
  if (item.id === 'stock-mercedes-amg-c63s-e63s-estate') {
    return {
      exteriorFront: main,
      sideProfile: amgC63SideImg,
      rearView: amgC63RearImg,
      interior: amgC63InteriorImg,
      detail: amgC63DetailImg,
    };
  }
  if (item.id === 'stock-porsche-panamera-taycan-turismo') {
    return {
      exteriorFront: main,
      sideProfile: panameraSideImg,
      rearView: panameraRearImg,
      interior: panameraInteriorImg,
      detail: panameraDetailImg,
    };
  }
  if (item.id === 'stock-audi-rsq8-sq8-rsq3') {
    return {
      exteriorFront: main,
      sideProfile: rsq8SideImg,
      rearView: rsq8RearImg,
      interior: rsq8InteriorImg,
      detail: rsq8DetailImg,
    };
  }
  if (item.id === 'stock-mercedes-amg-g63-glc63s') {
    return {
      exteriorFront: main,
      sideProfile: amgG63SideImg,
      rearView: amgG63RearImg,
      interior: amgG63InteriorImg,
      detail: amgG63DetailImg,
    };
  }
  if (item.id === 'stock-vw-golf-r-gti-clubsport') {
    return {
      exteriorFront: main,
      sideProfile: golfRSideImg,
      rearView: golfRRearImg,
      interior: golfRInteriorImg,
      detail: golfRDetailImg,
    };
  }
  if (item.id === 'stock-audi-rs3-sportback-sedan') {
    return {
      exteriorFront: main,
      sideProfile: rs3SideImg,
      rearView: rs3RearImg,
      interior: rs3InteriorImg,
      detail: rs3DetailImg,
    };
  }
  if (item.id === 'stock-mercedes-amg-a45-s') {
    return {
      exteriorFront: main,
      sideProfile: amgA45sSideImg,
      rearView: amgA45sRearImg,
      interior: amgA45sInteriorImg,
      detail: amgA45sDetailImg,
    };
  }
  if (item.id === 'stock-toyota-gr-yaris') {
    return {
      exteriorFront: main,
      sideProfile: grYarisSideImg,
      rearView: grYarisRearImg,
      interior: grYarisInteriorImg,
      detail: grYarisDetailImg,
    };
  }
  if (item.id === 'stock-porsche-911-991-992') {
    return {
      exteriorFront: main,
      sideProfile: porsche911SideImg,
      rearView: porsche911RearImg,
      interior: porsche911InteriorImg,
      detail: porsche911DetailImg,
    };
  }
  if (item.id === 'stock-bmw-m2-m4-competition') {
    return {
      exteriorFront: main,
      sideProfile: m4CompSideImg,
      rearView: m4CompRearImg,
      interior: m4CompInteriorImg,
      detail: m4CompDetailImg,
    };
  }
  if (item.id === 'stock-audi-r8-v10') {
    return {
      exteriorFront: main,
      sideProfile: audiR8SideImg,
      rearView: audiR8RearImg,
      interior: audiR8InteriorImg,
      detail: audiR8DetailImg,
    };
  }
  return {
    exteriorFront: main,
    sideProfile: main,
    rearView: main,
    interior: main,
    detail: main,
  };
}

export function performanceItemToCar(item: PerformanceStockItem): Car {
  const ref = REFERENCE_SPECS_BY_ID[item.id];
  const yearMatch = item.year.match(/\b(19|20)\d{2}\b/)?.[0];
  const year = yearMatch ? Number(yearMatch) : ref.year;
  const priceEur = parsePositiveNumber(item.priceEur, ref.priceEur);
  const mileageKm = parsePositiveNumber(item.mileageKm, ref.mileageKm);
  const vatDeductible = /deductible/i.test(item.vatStatus)
    ? true
    : /margin/i.test(item.vatStatus) && !/vat\s*\/\s*margin/i.test(item.vatStatus)
      ? false
      : ref.vatDeductible;

  const monthlyFinancingEur = Math.max(
    299,
    Math.round(((priceEur - Math.min(10000, Math.round(priceEur * 0.2))) * 1.045) / 48)
  );

  return {
    id: item.id,
    name: item.fullName,
    make: item.make,
    model: item.model,
    trim: item.variant,
    year,
    priceEur,
    priceUsdEquivalent: Math.round(priceEur * 1.09),
    monthlyFinancingEur,
    vatDeductible,
    segment: ref.segment,
    region: ref.region,
    originCountry: ref.originCountry,
    engineType: ref.engineType,
    fuelType: ref.fuelType,
    transmission: item.transmission,
    drivetrain: ref.drivetrain,
    mileageKm,
    powerHp: ref.powerHp,
    powerKw: Math.round(ref.powerHp * 0.7355),
    torqueNm: ref.torqueNm,
    acceleration0100: ref.acceleration0100,
    topSpeedKmh: ref.topSpeedKmh,
    wltpEfficiency: ref.wltpEfficiency,
    wltpConsumption: ref.wltpConsumption,
    co2EmissionsGkm: ref.co2EmissionsGkm,
    tuvInspectionStatus: 'RDW Inspected • Full EU CoC Homologated',
    warrantyMonths: ref.warrantyMonths,
    vin: ref.vin,
    stockLocation: item.hubLocation,
    availabilityStatus: ref.availabilityStatus,
    images: getGalleryForPerformanceItem(item),
    features: [...item.highlights, ...item.exportDetails.slice(0, 2)],
    germanMarketDemandReason: `${item.description} Available from our ${item.hubLocation} with full EU export documentation, COC readiness, and insured door-to-door delivery.`,
    seoKeywords: [item.make, item.model, item.category, 'used performance cars Europe', 'EU export'],
    isRecentListing: true,
    isFeatured: false,
  };
}

export const PERFORMANCE_STOCK_CARS: Car[] = PERFORMANCE_STOCK_ITEMS.map(performanceItemToCar);
