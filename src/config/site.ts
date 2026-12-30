import type { Car } from '../types';
import { BUYER_REVIEWS } from '../data/buyerReviews';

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
  defaultTitle: 'Used and Performance Cars Europe | RS4 Cars',
  defaultDescription:
    'Buy performance cars in Europe at RS4 Cars. Inspected used and performance vehicles with transparent EUR pricing, export support, and EU-wide delivery.',
  phoneDisplay: '+31 970 102 22666',
  phoneHref: 'tel:+3197010222666',
  whatsappNumber: '3197010222666',
  whatsappDisplay: '+31 970 102 22666',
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

export function getDescriptiveCarAlt(car: Car, angle: string = 'front view'): string {
  const colorMap: Record<string, string> = {
    'audi-rs6-avant-performance-2024': 'blue',
    'porsche-macan-gts-2024': 'red',
    'ford-mustang-dark-horse-2024': 'blue',
    'honda-civic-type-r-fl5-2024': 'white',
    'tesla-model-y-performance-2024': 'white',
    'tesla-model-3-long-range-2024': 'red',
    'bmw-x5-xdrive50e-2024': 'black',
    'cadillac-lyriq-luxury-awd-2024': 'black',
    'hyundai-ioniq-5-n-2024': 'blue',
    'mazda-cx-60-phev-2024': 'red',
    'toyota-rav4-prime-2024': 'metallic',
    'lexus-rx-500h-f-sport-2024': 'silver',
    'nissan-x-trail-epower-2024': 'metallic',
    'jeep-grand-cherokee-4xe-2024': 'dark grey',
  };
  const color = colorMap[car.id];
  const angleLabel = angle.toLowerCase();
  return color
    ? `${car.year} ${car.make} ${car.model} ${color} ${angleLabel}`
    : `${car.year} ${car.make} ${car.model} ${angleLabel}`;
}

export function buildAutoDealerJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'AutoDealer',
    '@id': `${SITE_CONFIG.siteUrl}/#dealership`,
    name: SITE_CONFIG.brandName,
    legalName: SITE_CONFIG.legalName,
    url: SITE_CONFIG.siteUrl,
    image: `${SITE_CONFIG.siteUrl}/og-cover.jpg`,
    description: SITE_CONFIG.defaultDescription,
    telephone: '+31-970-102-22666',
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
    review: BUYER_REVIEWS.map((r) => ({
      '@type': 'Review',
      author: {
        '@type': 'Person',
        name: r.name,
      },
      datePublished: r.dateIso,
      reviewBody: r.quote,
      reviewRating: {
        '@type': 'Rating',
        ratingValue: r.rating,
        bestRating: 5,
      },
      publisher: {
        '@type': 'Organization',
        name: r.source,
      },
    })),
  };
}

export function buildVehicleJsonLd(car: Car, carUrl?: string) {
  const absoluteUrl = carUrl || `${SITE_CONFIG.siteUrl}/cars/${encodeURIComponent(car.id)}/`;
  const rawImg = car.images?.exteriorFront || '';
  const absoluteImg = /^https?:\/\//i.test(rawImg)
    ? rawImg
    : rawImg.startsWith('/')
      ? `${SITE_CONFIG.siteUrl}${rawImg}`
      : `${SITE_CONFIG.siteUrl}/og-cover.jpg`;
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
    image: absoluteImg,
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
