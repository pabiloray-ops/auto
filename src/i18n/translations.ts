import type { SupportedLocale } from '../config/site';

export interface SiteTranslations {
  nav: {
    home: string;
    inventory: string;
    exportDelivery: string;
    reviews: string;
    hub: string;
    callNote: string;
  };
  hero: {
    eyebrow: string;
    h1: string;
    subtitle: string;
    ctaBrowse: string;
    ctaQuote: string;
    ctaWhatsApp: string;
  };
  trust: [string, string, string, string];
  featured: {
    eyebrow: string;
    title: string;
    subtitle: string;
    viewAll: string;
    mileageLabel: string;
    vatDeductible: string;
    marginScheme: string;
    ctaDetails: string;
  };
  exportSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ctaQuote: string;
    ctaWhatsApp: string;
  };
  testimonials: {
    eyebrow: string;
    title: string;
    ratingLabel: string;
  };
  mobileBar: {
    call: string;
    whatsapp: string;
  };
  footer: {
    hoursTitle: string;
    contactTitle: string;
    legalTitle: string;
    vatTerms: string;
    privacyPolicy: string;
  };
}

export const TRANSLATIONS: Record<SupportedLocale, SiteTranslations> = {
  en: {
    nav: {
      home: 'Home',
      inventory: 'Stock',
      exportDelivery: 'EU Export',
      reviews: 'Reviews',
      hub: 'Amsterdam Hub',
      callNote: 'Replies within 1 hour',
    },
    hero: {
      eyebrow: 'Amsterdam & Port of Rotterdam Hub · Serving All of Europe',
      h1: 'Used and Performance Cars Across Europe',
      subtitle:
        'Buy performance cars in Europe with confidence. Explore inspected used and performance vehicles from our Netherlands hub—with transparent EUR pricing, full COC export documentation, and insured EU-wide delivery.',
      ctaBrowse: 'Browse Stock',
      ctaQuote: 'Request Export Quote',
      ctaWhatsApp: 'WhatsApp Us',
    },
    trust: [
      'Inspected & Verified',
      'EU-Wide Delivery',
      'Export Paperwork Handled',
      'Transparent EUR Pricing',
    ],
    featured: {
      eyebrow: 'Ready for Immediate Export',
      title: 'Featured European Inventory',
      subtitle:
        'Handpicked vehicles inspected in the Netherlands with verified mileage, transparent EUR pricing, and EU registration paperwork ready.',
      viewAll: 'View Full Stock',
      mileageLabel: 'Mileage',
      vatDeductible: 'VAT Deductible',
      marginScheme: 'Margin Scheme',
      ctaDetails: 'View Details / Inquire',
    },
    exportSection: {
      eyebrow: 'Cross-Border Specialists',
      title: 'EU Export & Door-to-Door Delivery',
      subtitle:
        'From German autobahn deliveries to Spain, France, Italy, and Scandinavia—we manage paperwork, transit plates, enclosed transport, and warranty coverage.',
      ctaQuote: 'Request Export Quote',
      ctaWhatsApp: 'Ask on WhatsApp',
    },
    testimonials: {
      eyebrow: 'Verified European Buyers',
      title: 'Trusted by Drivers Across Europe',
      ratingLabel: 'Google rating across 184 verified reviews',
    },
    mobileBar: {
      call: 'Call',
      whatsapp: 'WhatsApp',
    },
    footer: {
      hoursTitle: 'Business Hours',
      contactTitle: 'Netherlands Hub & Contact',
      legalTitle: 'Transparency & Legal',
      vatTerms: 'VAT & Export Terms',
      privacyPolicy: 'Privacy Policy',
    },
  },
  nl: {
    nav: {
      home: 'Home',
      inventory: 'Voorraad',
      exportDelivery: 'EU Export',
      reviews: 'Reviews',
      hub: 'Amsterdam Hub',
      callNote: 'Reactie binnen 1 uur',
    },
    hero: {
      eyebrow: 'Amsterdam & Haven van Rotterdam · Levering in heel Europa',
      h1: 'Used and Performance Cars Across Europe',
      subtitle:
        'Buy performance cars in Europe met zekerheid: gecontroleerde occasions en sportwagens met transparante EUR-prijzen, volledige COC- en exportdocumentatie en verzekerde EU-levering.',
      ctaBrowse: 'Bekijk Voorraad',
      ctaQuote: 'Vraag Exportofferte aan',
      ctaWhatsApp: 'WhatsApp Ons',
    },
    trust: [
      'Gecontroleerd & Geverifieerd',
      'EU-Brede Levering',
      'Exportpapieren Geregeld',
      'Transparante EUR-Prijzen',
    ],
    featured: {
      eyebrow: 'Direct Beschikbaar voor Export',
      title: 'Uitgelichte Europese Voorraad',
      subtitle:
        'Geselecteerde auto’s gecontroleerd in Nederland met geverifieerde kilometerstand, duidelijke BTW/Marge vermelding en EU-papieren.',
      viewAll: 'Volledige Voorraad',
      mileageLabel: 'Kilometerstand',
      vatDeductible: 'BTW Aftrekbaar',
      marginScheme: 'Margeregeling',
      ctaDetails: 'Details / Aanvragen',
    },
    exportSection: {
      eyebrow: 'Grensoverschrijdende Specialisten',
      title: 'EU Export & Levering aan Huis',
      subtitle:
        'Van Nederland en België tot Duitsland, Frankrijk en Scandinavië: wij regelen exportkentekens, COC-documenten, transport en garantie.',
      ctaQuote: 'Vraag Exportofferte aan',
      ctaWhatsApp: 'Stuur WhatsApp',
    },
    testimonials: {
      eyebrow: 'Geverifieerde Kopers',
      title: 'Vertrouwd door Rijders in Heel Europa',
      ratingLabel: 'Google-score op basis van 184 reviews',
    },
    mobileBar: {
      call: 'Bellen',
      whatsapp: 'WhatsApp',
    },
    footer: {
      hoursTitle: 'Openingstijden',
      contactTitle: 'Hub Nederland & Contact',
      legalTitle: 'Transparantie & Juridisch',
      vatTerms: 'BTW & Exportvoorwaarden',
      privacyPolicy: 'Privacybeleid',
    },
  },
  de: {
    nav: {
      home: 'Startseite',
      inventory: 'Bestand',
      exportDelivery: 'EU-Export',
      reviews: 'Bewertungen',
      hub: 'Amsterdam Hub',
      callNote: 'Antwort in 1 Stunde',
    },
    hero: {
      eyebrow: 'Amsterdam & Hafen Rotterdam · Europaweite Lieferung',
      h1: 'Used and Performance Cars Across Europe',
      subtitle:
        'Geprüfte Gebraucht- und Performance-Fahrzeuge europaweit kaufen – mit transparenten EUR-Preisen, COC- & Exportpapieren sowie versicherter Haustürlieferung.',
      ctaBrowse: 'Bestand ansehen',
      ctaQuote: 'Export-Angebot anfragen',
      ctaWhatsApp: 'WhatsApp',
    },
    trust: [
      'Geprüft & Verifiziert',
      'EU-weite Lieferung',
      'Exportpapiere inklusive',
      'Transparente EUR-Preise',
    ],
    featured: {
      eyebrow: 'Sofort Exportbereit',
      title: 'Ausgewählter EU-Bestand',
      subtitle:
        'Sorgfältig geprüfte Fahrzeuge aus den Niederlanden mit verifiziertem Kilometerstand, MwSt./Differenzbesteuerung und EU-COC.',
      viewAll: 'Gesamter Bestand',
      mileageLabel: 'Laufleistung',
      vatDeductible: 'MwSt. ausweisbar',
      marginScheme: 'Differenzbesteuert',
      ctaDetails: 'Details / Anfragen',
    },
    exportSection: {
      eyebrow: 'Export-Spezialisten',
      title: 'EU Export & Door-to-Door Delivery',
      subtitle:
        'Zuverlässige Lieferung nach Deutschland, Österreich, in die Schweiz und ganz Europa – inklusive Ausfuhrkennzeichen, COC und Garantie.',
      ctaQuote: 'Export-Angebot anfragen',
      ctaWhatsApp: 'Per WhatsApp fragen',
    },
    testimonials: {
      eyebrow: 'Verifizierte Käufer',
      title: 'Vertraut von Fahrern in ganz Europa',
      ratingLabel: 'Google-Bewertung aus 184 Rezensionen',
    },
    mobileBar: {
      call: 'Anrufen',
      whatsapp: 'WhatsApp',
    },
    footer: {
      hoursTitle: 'Öffnungszeiten',
      contactTitle: 'Standort Niederlande & Kontakt',
      legalTitle: 'Transparenz & Rechtliches',
      vatTerms: 'MwSt. & Exportbedingungen',
      privacyPolicy: 'Datenschutz',
    },
  },
  fr: {
    nav: {
      home: 'Accueil',
      inventory: 'Stock',
      exportDelivery: 'Export UE',
      reviews: 'Avis',
      hub: 'Hub Amsterdam',
      callNote: 'Réponse sous 1 heure',
    },
    hero: {
      eyebrow: 'Amsterdam & Port de Rotterdam · Livraison toute Europe',
      h1: 'Used and Performance Cars Across Europe',
      subtitle:
        'Achetez des voitures d’occasion et sportives en Europe avec prix EUR transparents, documents COC / export complets et livraison assurée dans toute l’UE.',
      ctaBrowse: 'Voir le Stock',
      ctaQuote: 'Demander un Devis Export',
      ctaWhatsApp: 'WhatsApp',
    },
    trust: [
      'Inspecté & Vérifié',
      'Livraison dans toute l’UE',
      'Papiers Export Gérés',
      'Prix EUR Transparents',
    ],
    featured: {
      eyebrow: 'Prêt pour l’Export',
      title: 'Sélection en Vedette Europe',
      subtitle:
        'Véhicules inspectés aux Pays-Bas avec kilométrage vérifié, prix EUR clairs, statut TVA / Marge et certificat de conformité européen.',
      viewAll: 'Tout le Stock',
      mileageLabel: 'Kilométrage',
      vatDeductible: 'TVA Déductible',
      marginScheme: 'Régime Marge',
      ctaDetails: 'Voir / Demander',
    },
    exportSection: {
      eyebrow: 'Spécialistes Transfrontaliers',
      title: 'EU Export & Door-to-Door Delivery',
      subtitle:
        'Livraison sécurisée vers la France, la Belgique, l’Espagne, l’Italie et toute l’Europe avec plaques transit, COC et garantie.',
      ctaQuote: 'Demander un Devis Export',
      ctaWhatsApp: 'Écrire sur WhatsApp',
    },
    testimonials: {
      eyebrow: 'Acheteurs Vérifiés',
      title: 'Plébiscité partout en Europe',
      ratingLabel: 'Note Google sur 184 avis vérifiés',
    },
    mobileBar: {
      call: 'Appeler',
      whatsapp: 'WhatsApp',
    },
    footer: {
      hoursTitle: 'Horaires d’ouverture',
      contactTitle: 'Hub Pays-Bas & Contact',
      legalTitle: 'Transparence & Mentions',
      vatTerms: 'TVA & Conditions Export',
      privacyPolicy: 'Confidentialité',
    },
  },
};
