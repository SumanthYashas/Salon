'use client';

import React, { useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  Car,
  ChevronDown,
  Clock,
  Phone,
  Scissors,
  Sparkles,
} from 'lucide-react';
import {
  SALON_FAQS,
  SALON_INFO,
  type FaqCategory,
} from '@/lib/salon-data';

const FAQ_CATEGORIES: FaqCategory[] = [
  'All',
  'Parking & Walk-Ins',
  'Bridal & Skin',
  'Hair Aftercare',
];

export function FaqSection() {
  const [selectedCategory, setSelectedCategory] = useState<FaqCategory>('All');
  const [openFaqIds, setOpenFaqIds] = useState<string[]>([
    SALON_FAQS[0].id,
  ]);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const { scrollYProgress } = useScroll({
    target: headingRef,
    offset: ['start 95%', 'center 42%'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 22,
    mass: 0.35,
  });
  const headingY = useTransform(smoothProgress, [0, 1], [16, 0]);
  const headingOpacity = useTransform(smoothProgress, [0, 1], [0.65, 1]);

  const visibleFaqs = useMemo(() => {
    if (selectedCategory === 'All') return SALON_FAQS;
    return SALON_FAQS.filter((faq) => faq.category === selectedCategory);
  }, [selectedCategory]);

  const allExpanded = useMemo(
    () =>
      visibleFaqs.length > 0 &&
      visibleFaqs.every((faq) => openFaqIds.includes(faq.id)),
    [visibleFaqs, openFaqIds]
  );

  const toggleFaq = (id: string) => {
    setOpenFaqIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleAll = () => {
    if (allExpanded) {
      setOpenFaqIds([]);
    } else {
      setOpenFaqIds(visibleFaqs.map((f) => f.id));
    }
  };

  const handleCategoryChange = (cat: FaqCategory) => {
    setSelectedCategory(cat);
    const firstInCat =
      cat === 'All'
        ? SALON_FAQS[0]
        : SALON_FAQS.find((f) => f.category === cat);
    if (firstInCat) {
      setOpenFaqIds((prev) =>
        prev.includes(firstInCat.id) ? prev : [...prev, firstInCat.id]
      );
    }
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-slate-50/70 py-16 sm:py-24 px-4 sm:px-8 lg:px-12 border-t border-slate-200"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Editorial Summary */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0284C7] mb-3">
              Common Client Questions
            </p>
            <motion.h2
              ref={headingRef}
              id="faq-heading"
              style={{ y: headingY, opacity: headingOpacity }}
              className="font-display font-bold uppercase text-[#0A0A0A] tracking-[-0.03em] text-[clamp(1.85rem,4vw,3.35rem)] leading-[0.95] [text-wrap:balance] will-change-transform"
            >
              FREQUENTLY ASKED QUESTIONS
            </motion.h2>
            <p className="mt-4 text-sm sm:text-[15px] text-slate-600 leading-relaxed max-w-md">
              Everything you need to know before visiting Eclipz Family Salon &amp; Spa in
              Doddathoguru—from parking bays and daily walk-ins to bridal make-up trials and
              Nanoplasty aftercare.
            </p>

            {/* Quick Key-Topic Indicators */}
            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
              <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs text-slate-700">
                <Car className="h-4 w-4 text-[#0284C7] shrink-0" />
                <span>Two-wheeler &amp; car parking beside Four Points Super Market</span>
              </div>
              <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs text-slate-700">
                <Clock className="h-4 w-4 text-[#0284C7] shrink-0" />
                <span>Walk-ins welcome daily 9:30 AM – 9:00 PM</span>
              </div>
              <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs text-slate-700">
                <Sparkles className="h-4 w-4 text-[#0284C7] shrink-0" />
                <span>Bridal trials, HD/Airbrush &amp; 48-hr Sojat mehandi timing</span>
              </div>
              <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs text-slate-700">
                <Scissors className="h-4 w-4 text-[#0284C7] shrink-0" />
                <span>Sulfate-free care &amp; 48–72 hr wash guide for Nanoplasty</span>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-200 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-600">
              <span>Still have a specific question?</span>
              <a
                href={SALON_INFO.phoneHref}
                className="inline-flex items-center gap-1.5 font-semibold text-[#0A0A0A] underline underline-offset-4 decoration-[#0284C7] hover:text-[#0284C7] transition-colors tabular-nums"
              >
                <Phone className="h-3.5 w-3.5 text-[#0284C7]" />
                Call {SALON_INFO.phoneDisplay}
              </a>
            </div>
          </div>

          {/* Right Interactive Accordion */}
          <div className="lg:col-span-7">
            {/* Category Filter & Expand/Collapse Control */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
              <div
                role="tablist"
                aria-label="Filter FAQ topics"
                className="flex items-center gap-1.5 overflow-x-auto pb-1"
              >
                {FAQ_CATEGORIES.map((category) => {
                  const active = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => handleCategoryChange(category)}
                      className={`relative px-3.5 py-2 text-xs font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        active
                          ? 'text-white'
                          : 'bg-white text-slate-700 border border-slate-200 hover:border-[#0A0A0A] hover:text-[#0A0A0A]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="faq-category-tab"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-lg bg-[#0A0A0A]"
                        />
                      )}
                      <span className="relative z-10">{category}</span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleToggleAll}
                className="self-start sm:self-auto text-xs font-medium text-[#0284C7] hover:text-[#0A0A0A] underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0 py-1"
              >
                {allExpanded ? 'Collapse All' : 'Expand All'}
              </button>
            </div>

            {/* Accordion Stack */}
            <div className="space-y-3">
              {visibleFaqs.map((faq, index) => {
                const isOpen = openFaqIds.includes(faq.id);
                const panelId = `faq-panel-${faq.id}`;
                const triggerId = `faq-trigger-${faq.id}`;

                return (
                  <div
                    key={faq.id}
                    className={`overflow-hidden rounded-2xl border bg-white transition-colors duration-200 ${
                      isOpen
                        ? 'border-[#0284C7]/60 shadow-[0_6px_20px_rgba(2,132,199,0.06)]'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleFaq(faq.id)}
                      className="flex w-full items-start justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#38BDF8]"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0284C7] mb-1">
                          <span className="tabular-nums">0{index + 1}</span>
                          <span aria-hidden="true">·</span>
                          <span>{faq.category}</span>
                        </div>
                        <h3 className="font-display font-semibold text-base sm:text-lg text-[#0A0A0A] leading-snug">
                          {faq.question}
                        </h3>
                      </div>

                      <motion.span
                        aria-hidden="true"
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                        className={`mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                          isOpen
                            ? 'bg-[#0A0A0A] border-[#0A0A0A] text-[#38BDF8]'
                            : 'bg-slate-50 border-slate-200 text-[#0A0A0A]'
                        }`}
                      >
                        <ChevronDown className="h-4 w-4" />
                      </motion.span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={triggerId}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-0 border-t border-slate-100">
                            <p className="mt-3.5 text-sm sm:text-[15px] leading-relaxed text-slate-600">
                              {faq.answer}
                            </p>

                            <ul className="mt-4 flex flex-wrap gap-2">
                              {faq.quickHighlights.map((point) => (
                                <li
                                  key={point}
                                  className="inline-flex items-center gap-1.5 rounded-lg bg-slate-50 border border-slate-200/80 px-3 py-1.5 text-xs font-medium text-[#0A0A0A]"
                                >
                                  <span
                                    aria-hidden="true"
                                    className="h-1.5 w-1.5 rounded-full bg-[#0284C7] shrink-0"
                                  />
                                  <span>{point}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
