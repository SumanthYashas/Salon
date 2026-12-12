'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, Star } from 'lucide-react';
import { CLIENT_REVIEWS } from '@/lib/salon-data';

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

function AnimatedReviewBadge({
  text,
  delay = 0,
}: {
  text: string;
  delay?: number;
}) {
  return (
    <motion.span
      aria-hidden="true"
      initial={{ opacity: 0, scale: 0.9, y: 6 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, delay, ease: EASE_OUT_EXPO }}
      whileHover={{ scale: 1.04 }}
      className="relative inline-flex items-center justify-center align-middle mx-1.5 sm:mx-3 px-2.5 sm:px-3.5 py-1 text-[9px] sm:text-[11px] font-semibold tracking-[0.12em] text-[#0A0A0A] font-sans-body uppercase rounded-md border border-[#38BDF8]/60 bg-[#F0F9FF] tabular-nums"
    >
      <motion.span
        animate={{ opacity: [0.85, 1, 0.85] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        {text}
      </motion.span>
    </motion.span>
  );
}

function KineticPhraseLine({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <span className="block overflow-hidden py-0.5">
      <motion.span
        className="block will-change-transform"
        initial={{ y: '105%', opacity: 0 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65, delay, ease: EASE_OUT_EXPO }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function ReviewsSection() {
  const [page, setPage] = useState(0);
  const totalPages = Math.ceil(CLIENT_REVIEWS.length / 2);

  const firstIdx = (page * 2) % CLIENT_REVIEWS.length;
  const secondIdx = (firstIdx + 1) % CLIENT_REVIEWS.length;
  const visiblePair = [CLIENT_REVIEWS[firstIdx], CLIENT_REVIEWS[secondIdx]];

  const handleNext = () => setPage((prev) => (prev + 1) % totalPages);
  const handlePrev = () => setPage((prev) => (prev - 1 + totalPages) % totalPages);

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="bg-white py-16 sm:py-24 px-4 sm:px-8 lg:px-12 border-t border-slate-200"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Animated Kinetic Headline */}
        <h2
          id="reviews-heading"
          className="text-center font-display font-bold uppercase text-[#0A0A0A] tracking-[-0.03em] leading-[1.02] text-[clamp(1.65rem,4.3vw,3.6rem)] [text-wrap:balance]"
        >
          <KineticPhraseLine delay={0.05}>
            <span>REAL</span>
            <AnimatedReviewBadge text="4.9 AVERAGE RATING" delay={0.2} />
            <span>RESULTS</span>
          </KineticPhraseLine>
          <KineticPhraseLine delay={0.14}>
            NO FILTERS NO RETOUCHING
          </KineticPhraseLine>
          <KineticPhraseLine delay={0.23}>
            <span>JUST</span>
            <AnimatedReviewBadge text="1,200+ HAPPY CLIENTS" delay={0.35} />
            <span>REAL PEOPLE</span>
          </KineticPhraseLine>
        </h2>

        <p className="mt-4 text-center text-xs sm:text-sm text-slate-500">
          Verified Google Reviews from Electronic City &amp; Doddathoguru clients
        </p>

        <div className="mt-10 sm:mt-14">
          <AnimatePresence mode="wait">
            <motion.div
              key={page}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {visiblePair.map((review) => (
                <article
                  key={`${page}-${review.id}`}
                  className="flex flex-col justify-between rounded-2xl bg-slate-50/70 border border-slate-200 p-6 sm:p-8"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1 text-[#0A0A0A]">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className="h-3.5 w-3.5 fill-[#0A0A0A] text-[#0A0A0A]"
                            aria-hidden="true"
                          />
                        ))}
                        <span className="ml-1.5 text-xs font-semibold tabular-nums">
                          {review.rating}
                        </span>
                      </div>
                      <span className="text-[11px] text-slate-500">
                        {review.reviewDateLabel}
                      </span>
                    </div>

                    <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-slate-700">
                      &ldquo;{review.quote}&rdquo;
                    </p>

                    {review.ownerReply && (
                      <p className="mt-3 pt-3 border-t border-slate-200/80 text-xs leading-relaxed text-slate-500">
                        <span className="font-semibold text-[#0A0A0A]">
                          Eclipz Salon Reply:
                        </span>{' '}
                        {review.ownerReply}
                      </p>
                    )}
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-200/70 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="font-display font-bold text-sm text-[#0A0A0A]">
                        {review.clientName}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {review.treatmentNote}
                        {review.stylistName ? ` · Stylist: ${review.stylistName}` : ''}
                      </p>
                    </div>

                    {review.reviewerBadge && (
                      <p className="text-[11px] text-[#0284C7] font-medium">
                        {review.reviewerBadge}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Pagination Controls */}
          <div className="mt-6 flex items-center justify-between">
            <div className="flex items-center gap-2" aria-label="Review pages">
              {Array.from({ length: totalPages }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Show review pair ${idx + 1}`}
                  onClick={() => setPage(idx)}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    page === idx ? 'w-7 bg-[#0A0A0A]' : 'w-2 bg-slate-300 hover:bg-slate-400'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous client reviews"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#0A0A0A] hover:border-[#0A0A0A] transition-colors cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next client reviews"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#0A0A0A] hover:border-[#0A0A0A] transition-colors cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
