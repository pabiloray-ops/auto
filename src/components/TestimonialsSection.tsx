import React, { useMemo, useState } from 'react';
import { BadgeCheck, MessageCircle, ShieldCheck, Star } from 'lucide-react';
import { SITE_CONFIG, getWhatsAppLink } from '../config/site';
import { BUYER_REVIEWS, REVIEW_SOURCES, type ReviewSource } from '../data/buyerReviews';
import { trackLeadEvent } from '../utils/tracking';
import type { SiteTranslations } from '../i18n/translations';

interface TestimonialsSectionProps {
  t: SiteTranslations;
}

const SOURCE_ACCENT: Record<ReviewSource, string> = {
  Google: 'text-amber-400 border-amber-500/30 bg-amber-500/10',
  AutoScout24: 'text-sky-400 border-sky-500/30 bg-sky-500/10',
  'Mobile.de': 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10',
};

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ t }) => {
  const [activeSource, setActiveSource] = useState<'All' | ReviewSource>('All');

  const filteredReviews = useMemo(() => {
    if (activeSource === 'All') return BUYER_REVIEWS;
    return BUYER_REVIEWS.filter((review) => review.source === activeSource);
  }, [activeSource]);

  const sourceCounts = useMemo(() => {
    const counts: Record<string, number> = { All: BUYER_REVIEWS.length };
    for (const review of BUYER_REVIEWS) {
      counts[review.source] = (counts[review.source] || 0) + 1;
    }
    return counts;
  }, []);

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="py-16 sm:py-20 border-b border-neutral-800/80 bg-neutral-950"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 tracking-wide mb-2">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              {t.testimonials.eyebrow}
            </p>
            <h2
              id="testimonials-heading"
              className="text-2xl sm:text-3xl font-bold text-white font-display tracking-tight"
            >
              {t.testimonials.title}
            </h2>
            <p className="text-sm text-neutral-400 mt-2 max-w-2xl">
              Confirmed feedback from private buyers and B2B export clients across Germany, France, Belgium, Sweden, Austria, Italy, Spain, and the Netherlands.
            </p>
          </div>

          {/* Google Rating Summary */}
          <div className="flex items-center gap-4 px-5 py-3.5 rounded-xl bg-neutral-900 border border-neutral-800 shrink-0">
            <div className="text-3xl font-bold text-white tabular-nums">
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

        {/* Source Filter Tabs */}
        <div
          className="flex flex-wrap items-center gap-2 mb-8"
          role="tablist"
          aria-label="Filter verified reviews by platform"
        >
          {REVIEW_SOURCES.map((source) => {
            const isActive = activeSource === source;
            return (
              <button
                key={source}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveSource(source)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-amber-500 text-neutral-950 border-amber-500'
                    : 'bg-neutral-900 text-neutral-300 border-neutral-800 hover:border-neutral-700 hover:text-white'
                }`}
              >
                {source === 'All' ? 'All Verified' : source}{' '}
                <span className={isActive ? 'text-neutral-900/75' : 'text-neutral-500'}>
                  ({sourceCounts[source] || 0})
                </span>
              </button>
            );
          })}
        </div>

        {/* Verified Reviews Grid (Plain Crawlable HTML) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredReviews.map((review) => (
            <figure
              key={review.id}
              className="p-5 rounded-2xl bg-neutral-900/70 border border-neutral-800 hover:border-neutral-700 transition-colors flex flex-col justify-between gap-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div
                    className="flex items-center gap-0.5 text-amber-400"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {[0, 1, 2, 3, 4].map((i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded border text-[10px] font-semibold tracking-wide ${SOURCE_ACCENT[review.source]}`}
                  >
                    {review.source}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-white mb-2 leading-snug">
                  {review.headline}
                </h3>

                <blockquote className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                  “{review.quote}”
                </blockquote>
              </div>

              <figcaption className="pt-4 border-t border-neutral-800/80 space-y-2">
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-full bg-neutral-800 border border-neutral-700 text-amber-400 font-bold text-[11px] flex items-center justify-center shrink-0">
                    {review.initials}
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <p className="text-xs font-bold text-white truncate">{review.name}</p>
                      <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-emerald-400 whitespace-nowrap">
                        <BadgeCheck className="w-3.5 h-3.5 shrink-0" />
                        {review.verifiedLabel}
                      </span>
                    </div>
                    <p className="text-[11px] text-neutral-400 truncate">
                      {review.location} ·{' '}
                      <time dateTime={review.dateIso}>{review.dateLabel}</time>
                    </p>
                  </div>
                </div>
                <p className="text-[11px] text-neutral-500 truncate">
                  Purchased: <span className="text-neutral-300">{review.vehicle}</span>
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Verification Note + Direct WhatsApp CTA */}
        <div className="mt-8 pt-6 border-t border-neutral-800/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-neutral-400">
          <p className="inline-flex items-center gap-2">
            <BadgeCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>
              Want a live verification video of any vehicle before reserving? Message our export desk directly on WhatsApp.
            </span>
          </p>
          <a
            href={getWhatsAppLink(
              'Hello RS4 Cars, I would like to request a live verification video walkthrough of a vehicle in stock.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            data-ga-event="whatsapp_click"
            data-ga-location="testimonials"
            onClick={() =>
              trackLeadEvent('whatsapp_click', {
                location: 'testimonials',
                label: `WhatsApp ${SITE_CONFIG.whatsappDisplay}`,
              })
            }
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 text-emerald-300 font-semibold whitespace-nowrap shrink-0 transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>Verify on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
};
