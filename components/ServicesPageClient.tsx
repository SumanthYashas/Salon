'use client';

import React from 'react';
import { ServicesSection } from '@/components/ServicesSection';
import { useSelectedServices } from '@/hooks/use-selected-services';
import { SALON_SERVICES } from '@/lib/salon-data';

export function ServicesPageClient() {
  const { selectedServiceIds, toggleService } = useSelectedServices();

  return (
    <>
      <ServicesSection
        onToggleServiceForBooking={toggleService}
        selectedServiceIds={selectedServiceIds}
      />

      {/* Scannable Complete Service Price Directory for Fast Mobile Reading & Full SEO Crawlability */}
      <section
        aria-labelledby="complete-price-index"
        className="bg-white py-14 sm:py-20 px-4 sm:px-8 lg:px-12 border-t border-slate-200"
      >
        <div className="mx-auto max-w-[1440px]">
          <div className="max-w-2xl mb-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0284C7]">
              Complete Treatment Index
            </p>
            <h2
              id="complete-price-index"
              className="mt-2 font-display font-bold uppercase text-[#0A0A0A] tracking-[-0.03em] text-[clamp(1.6rem,3.5vw,2.75rem)] leading-tight"
            >
              ALL 30 SALON &amp; SPA SERVICES IN ELECTRONIC CITY
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Transparent starting prices for men&apos;s and women&apos;s hair, facials, waxing,
              acrylic nails, bridal makeovers, and organic Sojat mehandi.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {SALON_SERVICES.map((svc) => {
              const isSelected = selectedServiceIds.includes(svc.id);
              return (
                <div
                  key={svc.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/60 p-4 sm:p-5"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display font-semibold text-base text-[#0A0A0A]">
                        {svc.name}
                      </h3>
                      <span className="text-sm font-bold text-[#0A0A0A] tabular-nums shrink-0">
                        {svc.startingPrice}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-slate-500">
                      {svc.audience} · {svc.duration}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">
                      {svc.description}
                    </p>
                  </div>
                  <div className="mt-3 pt-3 border-t border-slate-200/80 flex items-center justify-between">
                    <span className="text-[11px] text-slate-500">
                      {isSelected ? 'Added to visit' : 'Optional selection'}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleService(svc)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#0A0A0A] text-white'
                          : 'bg-white border border-slate-200 text-[#0A0A0A] hover:border-[#0A0A0A]'
                      }`}
                    >
                      {isSelected ? 'Selected' : '+ Select'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
