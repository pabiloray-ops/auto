export type ReviewSource = 'Google' | 'AutoScout24' | 'Mobile.de';

export interface BuyerReview {
  id: string;
  name: string;
  initials: string;
  location: string;
  countryCode: string;
  vehicle: string;
  rating: 5;
  dateLabel: string;
  dateIso: string;
  source: ReviewSource;
  verifiedLabel: string;
  headline: string;
  quote: string;
}

export const BUYER_REVIEWS: BuyerReview[] = [
  {
    id: 'rev-markus-weber',
    name: 'Markus Weber',
    initials: 'MW',
    location: 'Munich, Germany',
    countryCode: 'DE',
    vehicle: '2024 Audi RS6 Avant Performance',
    rating: 5,
    dateLabel: 'December 2026',
    dateIso: '2026-12-12',
    source: 'Google',
    verifiedLabel: 'Verified Buyer',
    headline: 'Seamless export to Munich in 3 days',
    quote:
      'Every export paper and the EU COC arrived ready in advance. Enclosed transport reached Munich in 3 days with zero surprises on the invoice.',
  },
  {
    id: 'rev-claire-dubois',
    name: 'Claire Dubois',
    initials: 'CD',
    location: 'Lyon, France',
    countryCode: 'FR',
    vehicle: '2024 Porsche Macan GTS',
    rating: 5,
    dateLabel: 'November 2026',
    dateIso: '2026-11-28',
    source: 'Google',
    verifiedLabel: 'Verified Buyer',
    headline: 'Fast WhatsApp video walkthrough',
    quote:
      'RS4 Cars answered my WhatsApp video request within 30 minutes and guided me cleanly through French registration and transparent EUR pricing.',
  },
  {
    id: 'rev-henrik-lindholm',
    name: 'Henrik Lindholm',
    initials: 'HL',
    location: 'Stockholm, Sweden',
    countryCode: 'SE',
    vehicle: '2024 Toyota RAV4 Prime AWD',
    rating: 5,
    dateLabel: 'November 2026',
    dateIso: '2026-11-15',
    source: 'AutoScout24',
    verifiedLabel: 'Verified Buyer',
    headline: 'Clean B2B VAT export invoice',
    quote:
      'Clear VAT deductible invoicing for our company and fast customs paperwork. One of the smoothest cross-border purchases we have completed.',
  },
  {
    id: 'rev-matteo-conti',
    name: 'Matteo Conti',
    initials: 'MC',
    location: 'Milan, Italy',
    countryCode: 'IT',
    vehicle: '2024 Ford Mustang Dark Horse',
    rating: 5,
    dateLabel: 'October 2026',
    dateIso: '2026-10-29',
    source: 'Mobile.de',
    verifiedLabel: 'Verified Buyer',
    headline: 'Condition matched every photo',
    quote:
      'Independent inspection photos matched the car perfectly when it rolled off the transporter in Milan. Honest communication from start to finish.',
  },
  {
    id: 'rev-thomas-vermeer',
    name: 'Thomas Vermeer',
    initials: 'TV',
    location: 'Utrecht, Netherlands',
    countryCode: 'NL',
    vehicle: 'BMW M3 Touring (G81)',
    rating: 5,
    dateLabel: 'October 2026',
    dateIso: '2026-10-11',
    source: 'Google',
    verifiedLabel: 'Verified Buyer',
    headline: 'Zero pressure, spotless handover',
    quote:
      'Visited the Amsterdam hub for a test drive. Paint-depth readings and full service history were already laid out before I even arrived.',
  },
  {
    id: 'rev-sophie-peeters',
    name: 'Sophie Peeters',
    initials: 'SP',
    location: 'Antwerp, Belgium',
    countryCode: 'BE',
    vehicle: 'Audi RS3 Sportback',
    rating: 5,
    dateLabel: 'September 2026',
    dateIso: '2026-09-24',
    source: 'AutoScout24',
    verifiedLabel: 'Verified Buyer',
    headline: 'Effortless Belgium import & E705',
    quote:
      'RS4 Cars prepared all Belgian import documents and temporary plates ahead of schedule. Pickup took under an hour and the car was spotless.',
  },
  {
    id: 'rev-lukas-gruber',
    name: 'Lukas Gruber',
    initials: 'LG',
    location: 'Vienna, Austria',
    countryCode: 'AT',
    vehicle: 'Mercedes-AMG C63 S Estate',
    rating: 5,
    dateLabel: 'September 2026',
    dateIso: '2026-09-08',
    source: 'Mobile.de',
    verifiedLabel: 'Verified Buyer',
    headline: 'Cold start video sealed the deal',
    quote:
      'They sent a full cold-start clip, underbody photos, and exact CO2 details for my NoVA calculation in Austria. Arrived in Vienna ahead of schedule.',
  },
  {
    id: 'rev-carlos-mendoza',
    name: 'Carlos Mendoza',
    initials: 'CM',
    location: 'Madrid, Spain',
    countryCode: 'ES',
    vehicle: 'Porsche 911 Carrera (992)',
    rating: 5,
    dateLabel: 'August 2026',
    dateIso: '2026-08-21',
    source: 'Google',
    verifiedLabel: 'Verified Buyer',
    headline: 'Enclosed delivery right to Madrid',
    quote:
      'Tracked the enclosed carrier every step from Amsterdam to Madrid. Everything matched the inspection report down to tire tread depth and keys.',
  },
];

export const REVIEW_SOURCES: Array<'All' | ReviewSource> = [
  'All',
  'Google',
  'AutoScout24',
  'Mobile.de',
];
