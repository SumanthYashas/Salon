import React from 'react';
import { Scissors, Sparkles } from 'lucide-react';
import { MARQUEE_SERVICES } from '@/lib/salon-data';

export function SalonMarquee() {
  const repeated = [...MARQUEE_SERVICES, ...MARQUEE_SERVICES];

  return (
    <div
      aria-label="Eclipz Salon & Spa Featured Treatments Ticker"
      className="overflow-hidden bg-[#0A0A0A] text-white border-y border-white/10 py-3.5 select-none"
    >
      <div className="animate-salon-marquee items-center">
        {repeated.map((label, idx) => (
          <span
            key={`${label}-${idx}`}
            className="inline-flex items-center gap-5 px-5 text-xs sm:text-[13px] font-display font-medium tracking-[0.16em] text-white/90 whitespace-nowrap"
          >
            <span>{label}</span>
            {idx % 2 === 0 ? (
              <Scissors className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
            ) : (
              <Sparkles className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
            )}
          </span>
        ))}
      </div>
    </div>
  );
}
