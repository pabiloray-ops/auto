import React from 'react';
import { Star } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import type { SiteTranslations } from '../i18n/translations';

interface TestimonialsSectionProps {
  t: SiteTranslations;
}

const BUYER_REVIEWS = [
  {
    name: 'Markus Weber',
    location: 'Munich, Germany',
    vehicle: '2024 Audi RS6 Avant Performance',
    quote:
      'Every export paper and the EU COC arrived ready in advance. Enclosed transport reached Munich in 3 days with zero surprises on the invoice.',
  },
  {
    name: 'Claire Dubois',
    location: 'Lyon, France',
    vehicle: '2024 Porsche Macan GTS',
    quote:
      'RS4 Cars answered my WhatsApp video request within 30 minutes and guided me cleanly through French registration and transparent EUR pricing.',
  },
  {
    name: 'Henrik Lindholm',
    location: 'Stockholm, Sweden',
    vehicle: '2024 Toyota RAV4 Prime AWD',
    quote:
      'Clear VAT deductible invoicing for our company and fast customs paperwork. One of the smoothest cross-border purchases we have completed.',
  },
  {
    name: 'Matteo Conti',
    location: 'Milan, Italy',
    vehicle: '2024 Ford Mustang Dark Horse',
    quote:
      'Independent inspection photos matched the car perfectly when it rolled off the transporter in Milan. Honest communication from start to finish.',
  },
];

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ t }) => {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="py-16 sm:py-20 border-b border-neutral-800/80 bg-neutral-950"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold text-amber-400 tracking-wide mb-2">
              {t.testimonials.eyebrow}
            </p>
            <h2
              id="testimonials-heading"
              className="text-2xl sm:text-3xl font-bold text-white font-display tracking-tight"
            >
              {t.testimonials.title}
            </h2>
          </div>

          {/* Google Rating Summary */}
          <div className="flex items-center gap-4 px-5 py-3.5 rounded-xl bg-neutral-900 border border-neutral-800 shrink-0">
            <div className="text-2xl font-bold text-white tabular-nums">
              {SITE_CONFIG.googleRating.ratingValue.toFixed(1)}
            </div>
            <div>
              <div className="flex items-center gap-0.5 text-amber-400" aria-label="4.9 out of 5 stars">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-xs text-neutral-400 mt-1">
                {t.testimonials.ratingLabel}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {BUYER_REVIEWS.map((review) => (
            <figure
              key={review.name}
              className="p-5 rounded-2xl bg-neutral-900/70 border border-neutral-800 flex flex-col justify-between gap-5"
            >
              <div>
                <div className="flex items-center gap-0.5 text-amber-400 mb-3" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <blockquote className="text-sm text-neutral-200 leading-relaxed">
                  “{review.quote}”
                </blockquote>
              </div>

              <figcaption className="pt-4 border-t border-neutral-800/80 text-xs">
                <p className="font-bold text-white">{review.name}</p>
                <p className="text-neutral-400 mt-0.5">
                  {review.location} · {review.vehicle}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};
