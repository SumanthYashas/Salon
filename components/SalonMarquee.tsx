'use client';

import React from 'react';
import { Scissors, Sparkles } from 'lucide-react';
import { MARQUEE_SERVICES } from '@/lib/salon-data';
import { StarRatingShimmerBadge } from '@/components/StarRatingShimmerBadge';

export function SalonMarquee() {
  const repeated = [...MARQUEE_SERVICES, ...MARQUEE_SERVICES];

  const handleScrollToReviews = () => {
    const el = document.getElementById('reviews');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div
      aria-label="Eclipz Salon & Spa Featured Treatments Ticker"
      className="overflow-hidden bg-[#0A0A0A] text-white border-y border-white/10 py-3.5 select-none"
    >
      <div className="animate-salon-marquee items-center">
        {repeated.map((label, idx) => (
          <React.Fragment key={`${label}-${idx}`}>
            <span className="inline-flex items-center gap-5 px-5 text-xs sm:text-[13px] font-display font-medium tracking-[0.16em] text-white/90 whitespace-nowrap">
              <span>{label}</span>
              {idx % 2 === 0 ? (
                <Scissors className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
              ) : (
                <Sparkles className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
              )}
            </span>

            {/* Glowing Shimmer 4.9 Star Rating Badge every 4 items */}
            {idx % 4 === 0 && (
              <span className="inline-flex items-center px-2">
                <StarRatingShimmerBadge
                  rating="4.9"
                  reviewCount="1,200+"
                  label="GOOGLE RATING"
                  size="xs"
                  onClick={handleScrollToReviews}
                  className="shadow-[0_0_12px_rgba(56,189,248,0.35)]"
                />
              </span>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
