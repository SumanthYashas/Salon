'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, MapPin, Plus, X } from 'lucide-react';
import {
  BLOG_ARTICLES,
  SALON_SERVICES,
  type BlogArticle,
  type SalonService,
} from '@/lib/salon-data';

interface BlogSectionProps {
  onToggleService: (service: SalonService) => void;
  selectedServiceIds: string[];
}

const LOCAL_DISCOVERY_AREAS = [
  'Doddathoguru Main Road (Above Four Points Super Market)',
  'Electronic City Phase I & II',
  'Neeladri Nagar & Neeladri Road',
  'Konappana Agrahara Metro Corridor',
  'Hosur Road & Bommasandra Link',
];

export function BlogSection({
  onToggleService,
  selectedServiceIds,
}: BlogSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);
  const [checkedTips, setCheckedTips] = useState<Record<string, boolean>>({});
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
  const headingX = useTransform(smoothProgress, [0, 1], [-18, 0]);
  const headingY = useTransform(smoothProgress, [0, 1], [14, 0]);
  const headingOpacity = useTransform(smoothProgress, [0, 1], [0.65, 1]);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(BLOG_ARTICLES.map((a) => a.category)))],
    []
  );

  const visibleArticles = useMemo(() => {
    if (selectedCategory === 'All') return BLOG_ARTICLES;
    return BLOG_ARTICLES.filter((a) => a.category === selectedCategory);
  }, [selectedCategory]);

  const activeArticleIndex = useMemo(() => {
    if (!activeArticle) return -1;
    return BLOG_ARTICLES.findIndex((a) => a.id === activeArticle.id);
  }, [activeArticle]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!activeArticle) return;
      if (e.key === 'Escape') {
        setActiveArticle(null);
      } else if (e.key === 'ArrowRight') {
        const nextIdx = (activeArticleIndex + 1) % BLOG_ARTICLES.length;
        setActiveArticle(BLOG_ARTICLES[nextIdx]);
      } else if (e.key === 'ArrowLeft') {
        const prevIdx =
          (activeArticleIndex - 1 + BLOG_ARTICLES.length) % BLOG_ARTICLES.length;
        setActiveArticle(BLOG_ARTICLES[prevIdx]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeArticle, activeArticleIndex]);

  const toggleTip = (tipKey: string) => {
    setCheckedTips((prev) => ({ ...prev, [tipKey]: !prev[tipKey] }));
  };

  return (
    <section
      id="blog"
      aria-labelledby="blog-heading"
      className="bg-white py-16 sm:py-24 px-4 sm:px-8 lg:px-12 border-t border-slate-200"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Header & Category Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <motion.h2
              ref={headingRef}
              id="blog-heading"
              style={{ x: headingX, y: headingY, opacity: headingOpacity }}
              className="font-display font-bold uppercase text-[#0A0A0A] tracking-[-0.03em] text-[clamp(1.85rem,4vw,3.5rem)] leading-[0.95] [text-wrap:balance] will-change-transform"
            >
              BEAUTY JOURNAL &amp; LOCAL GUIDE
            </motion.h2>
            <p className="mt-3 max-w-2xl text-sm sm:text-base text-slate-600 leading-relaxed">
              Practical skincare, haircare, bridal, and mehandi guides written by our Doddathoguru
              specialists for Electronic City residents and working professionals.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter beauty blog articles"
            className="flex items-center gap-1.5 overflow-x-auto pb-1 shrink-0"
          >
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative px-3.5 py-2 text-xs font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'text-white'
                      : 'bg-slate-50 text-slate-700 border border-slate-200 hover:border-[#0A0A0A] hover:text-[#0A0A0A]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="blog-category-tab"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-[#0A0A0A]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Downward Alternating Editorial Zig-Zag Blog Layout */}
        <div className="relative space-y-10 sm:space-y-14 lg:space-y-16">
          {/* Subtle Center Vertical Zig-Zag Spine on Desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden lg:block absolute top-10 bottom-10 left-1/2 -translate-x-1/2 w-px bg-gradient-to-b from-slate-200 via-[#38BDF8]/60 to-slate-200"
          />

          {visibleArticles.map((article, idx) => {
            const isEven = idx % 2 === 0;
            const stepNo = `0${idx + 1}`;

            return (
              <motion.article
                key={article.id}
                initial={{ opacity: 0, x: isEven ? -26 : 26, y: 18 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className={`group relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-6 lg:p-8 shadow-[0_2px_12px_rgba(10,10,10,0.03)] transition-colors hover:border-[#0284C7]/60 ${
                  isEven ? 'mr-0 lg:mr-6' : 'ml-0 lg:ml-6'
                }`}
              >
                {/* Center Spine Step Marker on Desktop */}
                <span
                  aria-hidden="true"
                  className="hidden lg:inline-flex items-center justify-center absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 z-20 h-9 w-9 rounded-full bg-white border border-slate-200 shadow-xs text-[11px] font-bold text-[#0284C7] tabular-nums"
                >
                  {stepNo}
                </span>

                {/* Photo Column (Alternates Left / Right Downward) */}
                <div
                  className={`lg:col-span-6 ${
                    isEven ? 'lg:order-1 lg:pr-4' : 'lg:order-2 lg:pl-4'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className="relative block aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden rounded-xl bg-slate-100 text-left cursor-pointer"
                  >
                    <Image
                      src={article.image}
                      alt={article.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 46vw"
                      referrerPolicy="no-referrer"
                      className="object-cover transition-transform duration-600 ease-out group-hover:scale-[1.04]"
                    />
                    <div aria-hidden="true" className="film-grain-overlay absolute inset-0" />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/55 via-transparent to-transparent"
                    />
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 text-[11px] font-medium text-white">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0A0A0A]/80 backdrop-blur-xs px-3 py-1">
                        <span className="text-[#38BDF8] font-bold tabular-nums">{stepNo}</span>
                        <span>{article.category}</span>
                      </span>
                      <span className="rounded-full bg-white/90 text-[#0A0A0A] px-2.5 py-0.5 text-[10px] font-semibold tabular-nums">
                        {article.readTime}
                      </span>
                    </div>
                  </button>
                </div>

                {/* Editorial Content Column (Alternates Right / Left Downward) */}
                <div
                  className={`lg:col-span-6 flex flex-col justify-between ${
                    isEven ? 'lg:order-2 lg:pl-6' : 'lg:order-1 lg:pr-6'
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                      <span className="font-semibold text-[#0284C7] uppercase tracking-wider text-[11px]">
                        Guide {stepNo}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{article.publishedDate}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.author}</span>
                    </div>

                    <h3 className="mt-2.5 font-display font-bold text-xl sm:text-2xl text-[#0A0A0A] leading-snug">
                      <button
                        type="button"
                        onClick={() => setActiveArticle(article)}
                        className="text-left hover:underline underline-offset-4 decoration-[#0284C7] cursor-pointer"
                      >
                        {article.title}
                      </button>
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {article.excerpt}
                    </p>

                    {/* Preview Specialist Tips inside each Zig-Zag Row */}
                    <ul className="mt-4 space-y-1.5 rounded-xl bg-slate-50/90 border border-slate-200/70 p-3.5 text-xs text-slate-700">
                      {article.tips.slice(0, 2).map((tip) => (
                        <li key={tip} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#0284C7] shrink-0"
                          />
                          <span className="leading-snug">{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="min-w-0 space-y-1">
                      <p className="text-[11px] text-slate-600 flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-[#0284C7]" />
                        <span className="truncate">{article.localDiscoveryTag}</span>
                      </p>
                      <p className="text-[11px] text-slate-400 truncate" title={article.imageName}>
                        Image: {article.imageName}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveArticle(article)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0A0A0A] text-white text-xs font-semibold hover:bg-[#18181B] transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-auto"
                    >
                      Read Full Guide
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#38BDF8] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Local Salon Discovery Block */}
        <div className="mt-10 sm:mt-12 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h3 className="font-display font-semibold text-lg text-[#0A0A0A]">
              Local Salon Discovery across Electronic City &amp; Doddathoguru
            </h3>
            <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
              Searching for a trusted beauty parlour, men&apos;s grooming studio, bridal mehandi
              artist, or spa near you? Eclipz Family Salon &amp; Spa welcomes guests from
              neighboring Electronic City communities.
            </p>
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-700">
            {LOCAL_DISCOVERY_AREAS.map((area, idx) => (
              <span key={area} className="inline-flex items-center gap-1.5">
                <span className="text-[#0284C7] font-semibold tabular-nums">
                  0{idx + 1}.
                </span>
                {area}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Article Reader Modal */}
      <AnimatePresence>
        {activeArticle && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="blog-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveArticle(null)}
              className="fixed inset-0 bg-[#0A0A0A]/65 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl bg-white border border-slate-200 shadow-2xl"
            >
              <div className="sticky top-0 z-10 flex items-center justify-between bg-white/95 backdrop-blur-md border-b border-slate-200 px-5 sm:px-6 py-4">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="font-medium text-[#0A0A0A]">{activeArticle.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeArticle.readTime}</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous article"
                    onClick={() => {
                      const prevIdx =
                        (activeArticleIndex - 1 + BLOG_ARTICLES.length) % BLOG_ARTICLES.length;
                      setActiveArticle(BLOG_ARTICLES[prevIdx]);
                    }}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 hover:border-[#0A0A0A] cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next article"
                    onClick={() => {
                      const nextIdx = (activeArticleIndex + 1) % BLOG_ARTICLES.length;
                      setActiveArticle(BLOG_ARTICLES[nextIdx]);
                    }}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 hover:border-[#0A0A0A] cursor-pointer"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveArticle(null)}
                    aria-label="Close article"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg hover:bg-slate-100 cursor-pointer ml-1"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <div className="relative aspect-[16/9] w-full bg-slate-100">
                <Image
                  src={activeArticle.image}
                  alt={activeArticle.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 672px"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
                <div aria-hidden="true" className="film-grain-overlay absolute inset-0" />
              </div>

              <div className="p-6 sm:p-8 space-y-5">
                <div className="text-xs text-slate-500">
                  <span>{activeArticle.author}</span>
                  <span className="mx-2" aria-hidden="true">
                    ·
                  </span>
                  <span>{activeArticle.localDiscoveryTag}</span>
                  <span className="mx-2" aria-hidden="true">
                    ·
                  </span>
                  <span>Asset: {activeArticle.imageName}</span>
                </div>

                <h3
                  id="blog-modal-title"
                  className="font-display font-bold text-2xl sm:text-3xl text-[#0A0A0A] leading-tight"
                >
                  {activeArticle.title}
                </h3>

                <div className="space-y-4 text-sm sm:text-[15px] leading-relaxed text-slate-700">
                  {activeArticle.body.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>

                <div className="rounded-xl bg-slate-50 border border-slate-200 p-5">
                  <h4 className="font-display font-semibold text-sm text-[#0A0A0A] mb-3">
                    Interactive Specialist Checklist (Tap to Check Off)
                  </h4>
                  <ul className="space-y-2.5 text-sm text-slate-700">
                    {activeArticle.tips.map((tip, tipIdx) => {
                      const tipKey = `${activeArticle.id}-${tipIdx}`;
                      const done = Boolean(checkedTips[tipKey]);
                      return (
                        <li key={tip}>
                          <button
                            type="button"
                            onClick={() => toggleTip(tipKey)}
                            className="flex w-full items-start gap-2.5 text-left cursor-pointer group"
                          >
                            <span
                              className={`mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-xs border transition-colors ${
                                done
                                  ? 'bg-[#0284C7] border-[#0284C7] text-white'
                                  : 'border-slate-300 group-hover:border-[#0A0A0A]'
                              }`}
                            >
                              {done && <Check className="h-3 w-3" />}
                            </span>
                            <span className={done ? 'line-through text-slate-400' : ''}>
                              {tip}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div className="pt-3 border-t border-slate-200">
                  <p className="text-xs font-medium text-slate-500 mb-3">
                    Related Treatments (Select to Include in Your Appointment)
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {activeArticle.relatedServiceIds.map((serviceId) => {
                      const service = SALON_SERVICES.find((s) => s.id === serviceId);
                      if (!service) return null;
                      const isSelected = selectedServiceIds.includes(service.id);
                      return (
                        <button
                          key={service.id}
                          type="button"
                          onClick={() => onToggleService(service)}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                            isSelected
                              ? 'bg-[#0A0A0A] text-white'
                              : 'bg-white text-[#0A0A0A] border border-slate-200 hover:border-[#0A0A0A]'
                          }`}
                        >
                          {isSelected ? (
                            <Check className="h-3.5 w-3.5 text-[#38BDF8]" />
                          ) : (
                            <Plus className="h-3.5 w-3.5" />
                          )}
                          <span>{service.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
