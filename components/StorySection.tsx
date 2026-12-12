'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
} from 'motion/react';
import { ChevronUp } from 'lucide-react';

export function StorySection({ sectionId = 'story' }: { sectionId?: string }) {
  const [expanded, setExpanded] = useState(false);
  const numbersRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: numbersRef,
    offset: ['start 92%', 'center 52%'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 22,
    mass: 0.4,
  });

  const [yrsCount, setYrsCount] = useState(8);
  const [staffCount, setStaffCount] = useState(14);
  const [treatmentsCount, setTreatmentsCount] = useState(30);

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    const clamped = Math.min(1, Math.max(0.15, latest));
    setYrsCount(Math.max(1, Math.round(8 * clamped)));
    setStaffCount(Math.max(1, Math.round(14 * clamped)));
    setTreatmentsCount(Math.max(1, Math.round(30 * clamped)));
  });

  const stat1Y = useTransform(smoothProgress, [0, 1], [16, 0]);
  const stat2Y = useTransform(smoothProgress, [0, 1], [22, 0]);
  const stat3Y = useTransform(smoothProgress, [0, 1], [28, 0]);
  const statScale = useTransform(smoothProgress, [0, 1], [0.92, 1]);

  return (
    <section
      id={sectionId}
      aria-labelledby="story-heading"
      className="bg-white text-[#0A0A0A] py-16 sm:py-24 lg:py-28 px-4 sm:px-8 lg:px-12 border-t border-slate-200"
    >
      <div className="mx-auto max-w-[1440px] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Studio Photography Grid (Real Eclipz Interior & Spa Suites) */}
        <div className="lg:col-span-6 space-y-3.5">
          <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm">
            <Image
              src="/images/eclipz-salon-styling-chairs-electronic-city.webp"
              alt="Eclipz Family Salon and Spa styling stations, mirrors, and wall branding in Doddathoguru, Electronic City"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              referrerPolicy="no-referrer"
              className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <div aria-hidden="true" className="film-grain-overlay absolute inset-0" />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/25 via-transparent to-transparent"
            />
          </div>

          <div className="grid grid-cols-3 gap-2.5 sm:gap-3.5">
            <div className="group relative aspect-square sm:aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100 shadow-xs">
              <Image
                src="/images/eclipz-spa-bridal-suite-doddathoguru.webp"
                alt="Private spa therapy and bridal preparation suite at Eclipz Family Salon and Spa"
                fill
                sizes="(max-width: 1024px) 33vw, 18vw"
                referrerPolicy="no-referrer"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <div aria-hidden="true" className="film-grain-overlay absolute inset-0" />
            </div>

            <div className="group relative aspect-square sm:aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100 shadow-xs">
              <Image
                src="/images/eclipz-pedicure-spa-wash-station.webp"
                alt="Pedicure spa bowls and cushioned hair wash recliner inside Eclipz Electronic City"
                fill
                sizes="(max-width: 1024px) 33vw, 18vw"
                referrerPolicy="no-referrer"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <div aria-hidden="true" className="film-grain-overlay absolute inset-0" />
            </div>

            <div className="group relative aspect-square sm:aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100 shadow-xs">
              <Image
                src="/images/eclipz-hair-wash-shampoo-station.webp"
                alt="Reclining hair wash shampoo stations and foot spa zone inside Eclipz Doddathoguru"
                fill
                sizes="(max-width: 1024px) 33vw, 18vw"
                referrerPolicy="no-referrer"
                className="object-cover object-[50%_72%] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <div aria-hidden="true" className="film-grain-overlay absolute inset-0" />
            </div>
          </div>
        </div>

        {/* Right Editorial Story & Metrics */}
        <div className="lg:col-span-6 max-w-xl">
          <h2
            id="story-heading"
            className="font-display font-bold uppercase text-[#0A0A0A] tracking-[-0.03em] leading-[0.95] text-[clamp(2rem,4vw,3.5rem)] [text-wrap:balance]"
          >
            THE STORY
            <br />
            OF ECLIPZ
          </h2>

          <div className="mt-6 space-y-4 text-sm sm:text-[15px] leading-relaxed text-slate-600">
            <p>
              Eclipz Family Salon &amp; Spa was born in Doddathoguru, Electronic City Phase I with
              a clear belief: great grooming and restorative self-care should feel welcoming for
              every member of the family—men, women, and brides alike.
            </p>
            <p>
              Above Four Points Super Market, our specialists including Wasim, Bhagwati, and Ajay
              pair precision haircuts, Nanoplasty, and hair botox with private spa suites and
              dermatologically tested skin rituals designed for Bengaluru&apos;s climate.
            </p>
          </div>

          {/* Numbers Grid (scroll-animated metrics) */}
          <div ref={numbersRef} className="mt-8 pt-6 border-t border-slate-200">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0284C7] mb-4">
              Eclipz in Numbers
            </p>
            <div className="grid grid-cols-3 gap-4 sm:gap-8">
              <div>
                <p className="text-xs text-slate-500">Experience</p>
                <motion.p
                  style={{ y: stat1Y, scale: statScale }}
                  className="mt-1 font-display font-bold text-2xl sm:text-3xl text-[#0A0A0A] tabular-nums will-change-transform origin-left"
                >
                  {yrsCount}+ Yrs
                </motion.p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Specialists</p>
                <motion.p
                  style={{ y: stat2Y, scale: statScale }}
                  className="mt-1 font-display font-bold text-2xl sm:text-3xl text-[#0A0A0A] tabular-nums will-change-transform origin-left"
                >
                  {staffCount}
                </motion.p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Treatments</p>
                <motion.p
                  style={{ y: stat3Y, scale: statScale }}
                  className="mt-1 font-display font-bold text-2xl sm:text-3xl text-[#0A0A0A] tabular-nums will-change-transform origin-left"
                >
                  {treatmentsCount}+
                </motion.p>
              </div>
            </div>
          </div>

          <div className="mt-7">
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              className="inline-flex items-center gap-1.5 text-sm sm:text-base font-medium text-[#0A0A0A] underline underline-offset-4 decoration-[#0284C7] hover:text-[#0284C7] transition-colors cursor-pointer"
            >
              {expanded ? (
                <>
                  Show Less <ChevronUp className="h-4 w-4" />
                </>
              ) : (
                'Read More'
              )}
            </button>
          </div>

          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-5 text-xs sm:text-sm text-slate-700 leading-relaxed space-y-2.5"
              >
                <p>
                  Every comb, scissor, and cuticle tool undergoes UV-cabinet sanitization between
                  guests, and all waxing treatments use single-use disposable spatulas.
                </p>
                <p>
                  Whether you visit for Nanoplasty smoothing, a quick beard trim, organic Sojat
                  mehandi, or a relaxing pedi spa massage, we never rush your chair time.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
