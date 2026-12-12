'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'motion/react';
import { ChevronUp, Phone, MapPin, Clock, ArrowUpRight } from 'lucide-react';
import { AnimatedLineReveal } from '@/components/AnimatedText';
import { SALON_INFO } from '@/lib/salon-data';

const STUDIO_CHAPTERS = [
  {
    id: 'unisex',
    tab: '01. Men & Women Grooming',
    heading: 'Precision Cuts, Shaving & Everyday Confidence',
    summary:
      'Designed for Electronic City families and professionals—featuring bespoke haircuts, Nanoplasty, hair botox, blow drys, hot-towel straight-razor shaves, and brow sculpting.',
    highlights: [
      'Unisex Haircuts & Nanoplasty',
      'Hot-Towel Straight-Razor Shaving',
      'Organic Threading & Brow Shaping',
    ],
  },
  {
    id: 'skin-spa',
    tab: '02. Skin & Spa Sanctuary',
    heading: 'Clinical Glow & Calm Body Recovery',
    summary:
      'Private, serene treatment suites above Four Points Super Market offering barrier-repair facials, acne care, sun de-tanning, deep-tissue head & body massage, and gentle Rica waxing.',
    highlights: [
      'Barrier-Safe Acne Facials',
      'Head, Neck & Pedi Spa Massage',
      'Hygienic Body & Brazilian Waxing',
    ],
  },
  {
    id: 'bridal',
    tab: '03. Bridal & Mehandi Atelier',
    heading: 'Unhurried Wedding & Event Preparation',
    summary:
      'Complete bridal timelines combining natural Sojat mehandi stain artistry, sculpted acrylic nails, silk eyelash extensions, and timeless HD make-up tailored to your ceremony.',
    highlights: [
      'HD & Airbrush Bridal Make-Up',
      '100% Organic Sojat Mehandi',
      'Acrylic Nails & Silk Lash Extensions',
    ],
  },
] as const;

function BracketTag({ label }: { label: string }) {
  return (
    <span
      aria-hidden="true"
      className="relative inline-flex items-center justify-center align-middle mx-1.5 sm:mx-3 px-2.5 sm:px-3.5 py-1 sm:py-1.5 text-[9px] sm:text-[11px] font-semibold tracking-[0.14em] text-[#0A0A0A] font-sans-body uppercase rounded-md border border-[#0A0A0A]/25 bg-[#F0F9FF]"
    >
      {label}
    </span>
  );
}

export function AboutSection() {
  const [expanded, setExpanded] = useState(false);
  const [activeChapter, setActiveChapter] = useState<string>('unisex');
  const headingRef = useRef<HTMLHeadingElement>(null);

  const { scrollYProgress } = useScroll({
    target: headingRef,
    offset: ['start 95%', 'end 20%'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.4,
  });

  const line1X = useTransform(smoothProgress, [0, 1], [-18, 10]);
  const line2X = useTransform(smoothProgress, [0, 1], [18, -10]);
  const line3X = useTransform(smoothProgress, [0, 1], [-14, 12]);
  const line4X = useTransform(smoothProgress, [0, 1], [14, -8]);
  const tagScale = useTransform(smoothProgress, [0, 0.5, 1], [0.92, 1.05, 1]);

  const currentChapter =
    STUDIO_CHAPTERS.find((c) => c.id === activeChapter) || STUDIO_CHAPTERS[0];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="overflow-x-clip bg-white py-16 sm:py-24 lg:py-32 px-4 sm:px-8"
    >
      <div className="mx-auto max-w-5xl text-center">
        <h2
          ref={headingRef}
          id="about-heading"
          className="font-display font-bold uppercase text-[#0A0A0A] tracking-[-0.03em] leading-[0.98] text-[clamp(1.85rem,5.2vw,4.35rem)] [text-wrap:balance]"
        >
          <AnimatedLineReveal delay={0}>
            <motion.span style={{ x: line1X }} className="inline-block will-change-transform">
              <span>WE</span>
              <motion.span style={{ scale: tagScale }} className="inline-block will-change-transform">
                <BracketTag label="ABOUT US" />
              </motion.span>
              <span>HELP CREATE</span>
            </motion.span>
          </AnimatedLineReveal>
          <AnimatedLineReveal delay={0.08}>
            <motion.span style={{ x: line2X }} className="inline-block will-change-transform">
              MOMENTS OF BEAUTY
            </motion.span>
          </AnimatedLineReveal>
          <AnimatedLineReveal delay={0.16}>
            <motion.span style={{ x: line3X }} className="inline-block will-change-transform">
              <span>FOR YOU</span>
              <motion.span style={{ scale: tagScale }} className="inline-block will-change-transform">
                <BracketTag label="MEN & WOMEN" />
              </motion.span>
              <span>AND</span>
            </motion.span>
          </AnimatedLineReveal>
          <AnimatedLineReveal delay={0.24}>
            <motion.span style={{ x: line4X }} className="inline-block will-change-transform">
              <span>YOUR GLOW</span>
              <motion.span style={{ scale: tagScale }} className="inline-block will-change-transform">
                <BracketTag label="SKIN · HAIR · SPA" />
              </motion.span>
            </motion.span>
          </AnimatedLineReveal>
        </h2>

        <p className="mx-auto mt-6 sm:mt-8 max-w-md text-sm sm:text-[15px] leading-relaxed text-slate-600">
          Eclipz Family Salon &amp; Spa is an established beauty studio for men and women in
          Electronic City Phase I, offering expert care for hair, skin, nails, bridal makeovers,
          and spa relaxation tailored to each guest&apos;s individual needs.
        </p>

        <div className="mt-7 flex items-center justify-center">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className="inline-flex items-center gap-1.5 text-base font-medium text-[#0A0A0A] underline underline-offset-4 decoration-[#0284C7] hover:text-[#0284C7] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded-md px-2 py-1"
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
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto mt-10 max-w-4xl rounded-xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8 text-left"
            >
              <div
                role="tablist"
                aria-label="Explore Eclipz Studio Pillars"
                className="flex flex-wrap gap-2 pb-6 border-b border-slate-200"
              >
                {STUDIO_CHAPTERS.map((chapter) => {
                  const isActive = chapter.id === activeChapter;
                  return (
                    <button
                      key={chapter.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveChapter(chapter.id)}
                      className={`relative px-4 py-2 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'text-white'
                          : 'text-slate-700 hover:text-[#0A0A0A] bg-white border border-slate-200'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="about-chapter-tab"
                          transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                          className="absolute inset-0 bg-[#0A0A0A] rounded-lg"
                        />
                      )}
                      <span className="relative z-10">{chapter.tab}</span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentChapter.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="py-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-start"
                >
                  <div className="md:col-span-7">
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-[#0A0A0A] tracking-tight">
                      {currentChapter.heading}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {currentChapter.summary}
                    </p>
                  </div>
                  <div className="md:col-span-5 rounded-lg bg-white border border-slate-200 p-4 space-y-2">
                    <p className="text-xs font-medium text-slate-500">Featured Focus</p>
                    <ul className="space-y-1.5 text-xs text-[#0A0A0A]">
                      {currentChapter.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-center justify-between py-1 border-b border-slate-100 last:border-b-0"
                        >
                          <span>{item}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-[#0284C7]" />
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-600">
                <div className="flex flex-wrap items-center gap-4">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#0284C7]" />
                    Doddathoguru, Electronic City Phase I
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-[#0284C7]" />
                    {SALON_INFO.hoursSummary}
                  </span>
                  <a
                    href={SALON_INFO.phoneHref}
                    className="inline-flex items-center gap-1.5 font-medium text-[#0A0A0A] tabular-nums hover:underline"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#0284C7]" />
                    {SALON_INFO.phoneDisplay}
                  </a>
                </div>
                <Link
                  href="/services"
                  className="text-xs font-medium text-[#0A0A0A] underline underline-offset-4 decoration-[#0284C7]"
                >
                  Browse Full Treatment Menu
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
