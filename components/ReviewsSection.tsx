'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, Pause, Play, Star } from 'lucide-react';
import { CLIENT_REVIEWS } from '@/lib/salon-data';
import { StarRatingShimmerBadge } from '@/components/StarRatingShimmerBadge';

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

function AnimatedReviewBadge({
  text,
  delay = 0,
  hasStar = false,
}: {
  text: string;
  delay?: number;
  hasStar?: boolean;
}) {
  return (
    <motion.span
      aria-hidden="true"
      initial={{ opacity: 0, scale: 0.9, y: 6 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, delay, ease: EASE_OUT_EXPO }}
      whileHover={{ scale: 1.05 }}
      className="group relative inline-flex items-center justify-center align-middle mx-1.5 sm:mx-3 px-3 sm:px-4 py-1 sm:py-1.5 text-[9px] sm:text-[11px] font-semibold tracking-[0.12em] text-[#0A0A0A] font-sans-body uppercase rounded-full border border-[#38BDF8]/70 bg-gradient-to-r from-[#F0F9FF] via-white to-[#E0F2FE] shadow-[0_0_18px_rgba(56,189,248,0.25)] overflow-hidden tabular-nums select-none"
    >
      {/* Subtle Glowing Shimmer Light Sweep (glides diagonally) */}
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -skew-x-12 bg-gradient-to-r from-transparent via-white/80 to-transparent will-change-transform"
        animate={{ x: ['-140%', '240%'] }}
        transition={{
          duration: 2.8,
          repeat: Infinity,
          repeatDelay: 1.2,
          ease: 'easeInOut',
        }}
      />

      {/* Ambient Breathing Sky-Blue Aura */}
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full bg-[#38BDF8]/10"
        animate={{ opacity: [0.35, 0.75, 0.35] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      />

      <span className="relative z-10 flex items-center gap-1.5">
        {hasStar && (
          <Star className="h-3 w-3 fill-amber-400 text-amber-500 drop-shadow-[0_0_4px_rgba(251,191,36,0.6)]" />
        )}
        <span>{text}</span>
      </span>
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

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 30 : -30,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -30 : 30,
    opacity: 0,
  }),
};

export function ReviewsSection() {
  const [page, setPage] = useState(0);
  const [direction, setDirection] = useState<number>(1);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const touchStartXRef = useRef<number | null>(null);

  const totalPages = Math.ceil(CLIENT_REVIEWS.length / 2);

  const firstIdx = (page * 2) % CLIENT_REVIEWS.length;
  const secondIdx = (firstIdx + 1) % CLIENT_REVIEWS.length;
  const visiblePair = [CLIENT_REVIEWS[firstIdx], CLIENT_REVIEWS[secondIdx]];

  // Auto-scroll carousel every 5.2 seconds (pauses on hover or manual pause)
  useEffect(() => {
    if (isPaused || isHovered) return;

    const interval = setInterval(() => {
      setDirection(1);
      setPage((prev) => (prev + 1) % totalPages);
    }, 5200);

    return () => clearInterval(interval);
  }, [isPaused, isHovered, totalPages]);

  const handleNext = () => {
    setDirection(1);
    setPage((prev) => (prev + 1) % totalPages);
  };

  const handlePrev = () => {
    setDirection(-1);
    setPage((prev) => (prev - 1 + totalPages) % totalPages);
  };

  const handleDotClick = (idx: number) => {
    setDirection(idx > page ? 1 : -1);
    setPage(idx);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diffX = touchStartXRef.current - touchEndX;
    if (Math.abs(diffX) > 40) {
      if (diffX > 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
    touchStartXRef.current = null;
  };

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="bg-white py-16 sm:py-24 px-4 sm:px-8 lg:px-12 border-t border-slate-200"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Animated Kinetic Headline with Glowing Shimmer Badges */}
        <h2
          id="reviews-heading"
          className="text-center font-display font-bold uppercase text-[#0A0A0A] tracking-[-0.03em] leading-[1.02] text-[clamp(1.65rem,4.3vw,3.6rem)] [text-wrap:balance]"
        >
          <KineticPhraseLine delay={0.05}>
            <span>REAL</span>
            <AnimatedReviewBadge text="4.9 AVERAGE RATING" delay={0.2} hasStar={true} />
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

        {/* Interactive Glowing Trust Seal and Auto-Scroll Status */}
        <div className="mt-5 flex flex-col sm:flex-row items-center justify-center gap-3 text-center">
          <StarRatingShimmerBadge
            rating="4.9"
            reviewCount="1,200+ Google Reviews"
            label="VERIFIED CLIENT SATISFACTION"
            size="sm"
            showStars={true}
          />
          <span className="hidden sm:inline text-slate-300">·</span>
          <p className="text-xs text-slate-500">
            Doddathoguru &amp; Electronic City Phase I
          </p>
        </div>

        {/* Carousel Container with Hover & Touch Pause */}
        <div
          className="mt-10 sm:mt-14"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="relative min-h-[340px] sm:min-h-[300px]">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={page}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                {visiblePair.map((review) => (
                  <article
                    key={`${page}-${review.id}`}
                    className="flex flex-col justify-between rounded-2xl bg-slate-50/70 border border-slate-200 p-6 sm:p-8 transition-colors hover:border-[#38BDF8]/60 hover:bg-white hover:shadow-[0_4px_20px_rgba(56,189,248,0.06)]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        {/* Shimmering Review Star Rating Chip */}
                        <div className="relative overflow-hidden inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-amber-200/80 bg-white shadow-[0_0_12px_rgba(251,191,36,0.2)]">
                          <motion.span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 -skew-x-12 bg-gradient-to-r from-transparent via-amber-100/50 to-transparent"
                            animate={{ x: ['-140%', '240%'] }}
                            transition={{
                              duration: 2.6,
                              repeat: Infinity,
                              repeatDelay: 2,
                              ease: 'easeInOut',
                            }}
                          />
                          <div className="relative z-10 flex items-center gap-0.5 text-amber-500">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                className="h-3 w-3 fill-amber-400 text-amber-500 drop-shadow-[0_0_3px_rgba(251,191,36,0.5)]"
                                aria-hidden="true"
                              />
                            ))}
                          </div>
                          <span className="relative z-10 text-xs font-bold font-display text-[#0A0A0A] tabular-nums">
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
          </div>

          {/* Auto-Scroll Controls & Pagination Bar */}
          <div className="mt-7 flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Auto-Scroll Progress Dots */}
            <div className="flex items-center gap-2" aria-label="Review pagination">
              {Array.from({ length: totalPages }).map((_, idx) => {
                const isActive = page === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`Show review pair ${idx + 1}`}
                    onClick={() => handleDotClick(idx)}
                    className={`relative h-2 rounded-full overflow-hidden transition-all duration-300 cursor-pointer ${
                      isActive ? 'w-10 bg-slate-200' : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        key={`progress-${page}-${isPaused || isHovered ? 'paused' : 'running'}`}
                        className="absolute inset-0 bg-[#0A0A0A] rounded-full origin-left"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: isPaused || isHovered ? 1 : 1 }}
                        transition={{
                          duration: isPaused || isHovered ? 0.3 : 5.2,
                          ease: 'linear',
                        }}
                      />
                    )}
                  </button>
                );
              })}

              <span className="ml-2 text-[11px] text-slate-400 hidden md:inline">
                {isHovered
                  ? 'Auto-scroll paused (reading)'
                  : isPaused
                  ? 'Auto-scroll paused'
                  : 'Auto-scrolling every 5s'}
              </span>
            </div>

            {/* Navigation Buttons + Play/Pause Toggle */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-label={isPaused ? 'Resume auto-scroll' : 'Pause auto-scroll'}
                title={isPaused ? 'Resume auto-scroll' : 'Pause auto-scroll'}
                className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-colors cursor-pointer ${
                  isPaused
                    ? 'border-[#0284C7] bg-[#F0F9FF] text-[#0284C7]'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-[#0A0A0A] hover:text-[#0A0A0A]'
                }`}
              >
                {isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
              </button>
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
