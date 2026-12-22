import type { Car } from '../types';

export type SupportedLocale = 'en' | 'nl' | 'de' | 'fr';

export const SUPPORTED_LOCALES: Array<{
  code: SupportedLocale;
  label: string;
  shortLabel: string;
  hreflang: string;
  ogLocale: string;
}> = [
  { code: 'en', label: 'English', shortLabel: 'EN', hreflang: 'en', ogLocale: 'en_EU' },
  { code: 'nl', label: 'Nederlands', shortLabel: 'NL', hreflang: 'nl', ogLocale: 'nl_NL' },
  { code: 'de', label: 'Deutsch', shortLabel: 'DE', hreflang: 'de', ogLocale: 'de_DE' },
  { code: 'fr', label: 'Français', shortLabel: 'FR', hreflang: 'fr', ogLocale: 'fr_FR' },
];

export const SITE_CONFIG = {
  brandName: 'RS4 Cars',
  legalName: 'RS4 Cars Europe B.V.',
  siteUrl: 'https://www.rs4cars.com',
  defaultTitle: 'RS4 Cars | Used & Performance Cars Across Europe',
  defaultDescription:
    'Buy inspected used and performance cars across Europe at RS4 Cars. Transparent EUR pricing, export support, and EU-wide delivery. Request a quote today.',
  phoneDisplay: '+31 20 894 3100',
  phoneHref: 'tel:+31208943100',
  whatsappNumber: '31208943100',
  responseTimeNote: 'Replies within 1 hour',
  email: 'sales@rs4cars.com',
  address: {
    streetAddress: 'Arena Boulevard 220',
    postalCode: '1101 DJ',
    addressLocality: 'Amsterdam',
    addressRegion: 'Noord-Holland',
    addressCountry: 'NL',
    countryName: 'Netherlands',
    formatted: 'Arena Boulevard 220, 1101 DJ Amsterdam, Netherlands',
  },
  geo: {
    latitude: 52.3132,
    longitude: 4.9415,
  },
  businessHours: [
    { days: 'Mon – Fri', hours: '08:30 – 19:00 CET' },
    { days: 'Saturday', hours: '09:30 – 17:00 CET' },
    { days: 'Sunday', hours: 'By private appointment' },
  ],
  kvkNumber: '84920174',
  vatNumber: 'NL 8632.49.102.B01',
  googleRating: {
    ratingValue: 4.9,
    reviewCount: 184,
  },
} as const;

export function getWhatsAppLink(message?: string): string {
  const defaultMsg =
    'Hello RS4 Cars, I would like information about your available vehicles and EU export delivery.';
  const text = encodeURIComponent(message || defaultMsg);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${text}`;
}

export function getDescriptiveCarAlt(car: Car, angle: string = 'exterior front view'): string {
  const colorHints: Record<string, string> = {
    'audi-rs6-avant-performance-2024': 'blue exterior',
    'porsche-macan-gts-2024': 'red exterior',
    'ford-mustang-dark-horse-2024': 'blue exterior',
    'honda-civic-type-r-fl5-2024': 'white exterior',
    'tesla-model-y-performance-2024': 'white exterior',
    'tesla-model-3-long-range-2024': 'red exterior',
    'bmw-x5-xdrive50e-2024': 'black exterior',
    'cadillac-lyriq-luxury-awd-2024': 'black exterior',
    'hyundai-ioniq-5-n-2024': 'blue exterior',
    'mazda-cx-60-phev-2024': 'red exterior',
  };
  const colorHint = colorHints[car.id] || angle;
  return `${car.year} ${car.make} ${car.model} ${colorHint}`;
}

export function buildAutoDealerJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'AutoDealer',
    '@id': `${SITE_CONFIG.siteUrl}/#dealership`,
    name: SITE_CONFIG.brandName,
    legalName: SITE_CONFIG.legalName,
    url: SITE_CONFIG.siteUrl,
    description: SITE_CONFIG.defaultDescription,
    telephone: '+31-20-894-3100',
    email: SITE_CONFIG.email,
    priceRange: '€€€€',
    currenciesAccepted: 'EUR',
    areaServed: {
      '@type': 'Place',
      name: 'Europe',
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE_CONFIG.address.streetAddress,
      addressLocality: SITE_CONFIG.address.addressLocality,
      postalCode: SITE_CONFIG.address.postalCode,
      addressRegion: SITE_CONFIG.address.addressRegion,
      addressCountry: SITE_CONFIG.address.addressCountry,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: SITE_CONFIG.geo.latitude,
      longitude: SITE_CONFIG.geo.longitude,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '08:30',
        closes: '19:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Saturday'],
        opens: '09:30',
        closes: '17:00',
      },
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: SITE_CONFIG.googleRating.ratingValue,
      reviewCount: SITE_CONFIG.googleRating.reviewCount,
      bestRating: 5,
    },
  };
}

export function buildVehicleJsonLd(car: Car, carUrl?: string) {
  const absoluteUrl = carUrl || `${SITE_CONFIG.siteUrl}/cars/${encodeURIComponent(car.id)}`;
  const availability =
    car.availabilityStatus.toLowerCase().includes('reserved')
      ? 'https://schema.org/LimitedAvailability'
      : 'https://schema.org/InStock';

  return {
    '@context': 'https://schema.org',
    '@type': 'Vehicle',
    name: `${car.year} ${car.name}`,
    brand: {
      '@type': 'Brand',
      name: car.make,
    },
    manufacturer: car.make,
    model: car.model,
    vehicleConfiguration: car.trim,
    vehicleModelDate: String(car.year),
    bodyType: car.segment,
    fuelType: car.fuelType,
    vehicleTransmission: car.transmission,
    driveWheelConfiguration: car.drivetrain,
    vehicleIdentificationNumber: car.vin,
    mileageFromOdo: {
      '@type': 'QuantitativeValue',
      value: car.mileageKm,
      unitCode: 'KMT',
    },
    vehicleEngine: {
      '@type': 'EngineSpecification',
      enginePower: {
        '@type': 'QuantitativeValue',
        value: car.powerHp,
        unitCode: 'HP',
      },
    },
    itemCondition: 'https://schema.org/UsedCondition',
    url: absoluteUrl,
    offers: {
      '@type': 'Offer',
      url: absoluteUrl,
      price: car.priceEur,
      priceCurrency: 'EUR',
      availability,
      itemCondition: 'https://schema.org/UsedCondition',
      priceValidUntil: '2027-12-31',
      seller: {
        '@type': 'AutoDealer',
        name: SITE_CONFIG.brandName,
        url: SITE_CONFIG.siteUrl,
      },
    },
  };
}
