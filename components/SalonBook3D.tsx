'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Flower2,
  Gem,
  Heart,
  List,
  Maximize2,
  Plus,
  RotateCcw,
  Scissors,
  Search,
  Sparkles,
  User,
  Users,
  X,
} from 'lucide-react';
import type { ClientAudience, SalonService, ServiceCategory } from '@/lib/salon-data';
import { useIsMobile } from '@/hooks/use-mobile';
import { EclipzLogo } from '@/components/EclipzLogo';

export type BookIndexKey =
  | 'women'
  | 'men'
  | 'skin-care'
  | 'hair-treatments'
  | 'spa-massage'
  | 'nails-waxing'
  | 'bridal-mehandi'
  | 'all';

export interface ChapterMeta {
  chapterNo: string;
  title: string;
  subtitle: string;
  coverImage: string;
  coverAlt: string;
}

interface SheetFaceData {
  kind: 'hardcover' | 'intro' | 'services' | 'back-intro';
  title?: string;
  subtitle?: string;
  services?: SalonService[];
  pageNumber?: number;
}

interface BookSheet {
  id: string;
  front: SheetFaceData;
  back: SheetFaceData;
}

export function ServiceCardCompact({
  service,
  isSelected,
  onToggle,
  compact = false,
}: {
  service: SalonService;
  isSelected: boolean;
  onToggle: (service: SalonService) => void;
  compact?: boolean;
}) {
  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className={`group flex flex-col justify-between rounded-xl border border-slate-200/90 bg-white shadow-[0_1px_2px_rgba(10,10,10,0.03)] transition-colors hover:border-[#0284C7]/60 ${
        compact ? 'p-2.5' : 'p-3 sm:p-3.5'
      }`}
    >
      <div className="flex items-start gap-2.5 sm:gap-3">
        <div
          className={`relative shrink-0 overflow-hidden rounded-lg bg-slate-100 ${
            compact ? 'h-12 w-12' : 'h-14 w-14 sm:h-16 sm:w-16'
          }`}
        >
          <Image
            src={service.image}
            alt={service.imageAlt}
            fill
            sizes="64px"
            referrerPolicy="no-referrer"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <div aria-hidden="true" className="film-grain-overlay absolute inset-0" />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <h4
              className={`font-display font-semibold text-[#0A0A0A] leading-snug ${
                compact ? 'text-[13px] line-clamp-1' : 'text-[13px] sm:text-sm'
              }`}
            >
              {service.name}
            </h4>
            <span className="text-xs font-bold text-[#0A0A0A] tabular-nums whitespace-nowrap shrink-0">
              {service.startingPrice}
            </span>
          </div>

          <div className="mt-0.5 flex flex-wrap items-center gap-x-1.5 text-[10px] sm:text-[11px] text-slate-500">
            <span>{service.audience}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{service.duration}</span>
            {service.popular && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#0284C7] font-semibold">Popular</span>
              </>
            )}
          </div>

          <p className="mt-1 text-[11px] leading-snug text-slate-600 line-clamp-2">
            {service.description}
          </p>
        </div>
      </div>

      <div
        className={`border-t border-slate-100 flex items-center justify-between gap-2 ${
          compact ? 'mt-2 pt-1.5' : 'mt-2.5 pt-2'
        }`}
      >
        <span className="text-[10px] text-slate-400">
          {isSelected ? 'Added to visit' : 'Tap to include'}
        </span>
        <motion.button
          type="button"
          whileTap={{ scale: 0.95 }}
          onClick={(e) => {
            e.stopPropagation();
            onToggle(service);
          }}
          className={`inline-flex items-center gap-1 text-[11px] font-medium py-1 px-2.5 rounded-full transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
            isSelected
              ? 'bg-[#0A0A0A] text-white'
              : 'bg-slate-50 text-[#0A0A0A] border border-slate-200 hover:bg-[#0A0A0A] hover:text-white hover:border-[#0A0A0A]'
          }`}
        >
          {isSelected ? (
            <>
              <Check className="h-3 w-3 text-[#38BDF8]" />
              Selected
            </>
          ) : (
            <>
              <Plus className="h-3 w-3" />
              Select
            </>
          )}
        </motion.button>
      </div>
    </div>
  );
}

export function DesktopBook3D({
  services,
  chapter,
  activeCategory,
  audienceFilter,
  searchQuery,
  selectedServiceIds,
  flippedCount,
  onFlippedCountChange,
  onSelectCategory,
  onSelectAudience,
  onSearchChange,
  onToggleService,
  onOpenFullPage,
}: {
  services: SalonService[];
  chapter: ChapterMeta;
  activeCategory: ServiceCategory | 'all';
  audienceFilter: ClientAudience | 'All';
  searchQuery: string;
  selectedServiceIds: string[];
  flippedCount: number;
  onFlippedCountChange: (count: number) => void;
  onSelectCategory: (cat: ServiceCategory | 'all') => void;
  onSelectAudience: (aud: ClientAudience | 'All') => void;
  onSearchChange: (q: string) => void;
  onToggleService: (service: SalonService) => void;
  onOpenFullPage: () => void;
}) {
  // Build physical double-sided sheets from filtered services (2 services per side = 4 per open spread)
  const sheets = useMemo<BookSheet[]>(() => {
    const pageGroups: SalonService[][] = [];
    for (let i = 0; i < services.length; i += 2) {
      pageGroups.push(services.slice(i, i + 2));
    }

    const built: BookSheet[] = [];

    // Sheet 0: Front = Hardcover Title Cover, Back = Editorial Chapter Intro + first 1 service if present
    built.push({
      id: 'sheet-cover',
      front: {
        kind: 'hardcover',
        title: 'ECLIPZ MENU BOOK',
        subtitle: chapter.title,
      },
      back: {
        kind: 'intro',
        title: chapter.title,
        subtitle: chapter.subtitle,
        pageNumber: 1,
      },
    });

    // Subsequent sheets pair right-page face (front) & next-spread left-page face (back)
    for (let g = 0; g < pageGroups.length; g += 2) {
      const frontServices = pageGroups[g] || [];
      const backServices = pageGroups[g + 1] || [];
      built.push({
        id: `sheet-${g}`,
        front: {
          kind: 'services',
          services: frontServices,
          pageNumber: g + 2,
        },
        back:
          backServices.length > 0
            ? {
                kind: 'services',
                services: backServices,
                pageNumber: g + 3,
              }
            : {
                kind: 'back-intro',
                title: 'Ready to Book?',
                subtitle:
                  'Review your selected treatments in the top header and click Book Appointment to pick your preferred date and time.',
                pageNumber: g + 3,
              },
      });
    }

    return built;
  }, [services, chapter.title, chapter.subtitle]);

  const [activeFlipIdx, setActiveFlipIdx] = useState<number | null>(null);
  const [hoveredCorner, setHoveredCorner] = useState<'left' | 'right' | null>(null);
  const flipTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const safeFlipped = Math.min(flippedCount, sheets.length);

  // Mouse 3D tilt parallax on the hardcover pedestal
  const stageRef = useRef<HTMLDivElement>(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothTiltY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-4.5, 4.5]), {
    stiffness: 160,
    damping: 24,
  });
  const smoothTiltX = useSpring(useTransform(pointerY, [-0.5, 0.5], [3.5, -3.5]), {
    stiffness: 160,
    damping: 24,
  });

  useEffect(() => {
    return () => {
      if (flipTimerRef.current) clearTimeout(flipTimerRef.current);
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
    setHoveredCorner(null);
  };

  const turnSheet = (targetFlippedCount: number, sheetBeingTurned: number) => {
    const clamped = Math.max(0, Math.min(sheets.length, targetFlippedCount));
    if (flipTimerRef.current) clearTimeout(flipTimerRef.current);
    setActiveFlipIdx(sheetBeingTurned);
    onFlippedCountChange(clamped);
    flipTimerRef.current = setTimeout(() => {
      setActiveFlipIdx((prev) => (prev === sheetBeingTurned ? null : prev));
    }, 760);
  };

  const handleFlipNext = () => {
    if (safeFlipped >= sheets.length) return;
    turnSheet(safeFlipped + 1, safeFlipped);
  };

  const handleFlipPrev = () => {
    if (safeFlipped <= 0) return;
    turnSheet(safeFlipped - 1, safeFlipped - 1);
  };

  const handleResetFilters = () => {
    onSearchChange('');
    onSelectCategory('all');
    onSelectAudience('All');
    onFlippedCountChange(1);
  };

  const isClosedCover = safeFlipped === 0;
  const isBackCover = safeFlipped === sheets.length;

  return (
    <div id="service-book" className="hidden md:block mt-12">
      {/* Book Chapter Ribbon & Controls */}
      <div className="mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-6 py-4 shadow-xs">
        <div
          role="tablist"
          aria-label="Filter lookbook by chapter"
          className="flex items-center gap-1.5 overflow-x-auto"
        >
          {[
            { id: 'all', label: 'All Chapters (30)' },
            { id: 'skin-care', label: 'Ch. I · Skin & Brows' },
            { id: 'hair-treatments', label: 'Ch. II · Hair & Grooming' },
            { id: 'body-rituals', label: 'Ch. III · Spa, Nails & Bridal' },
          ].map((tab) => {
            const active = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  onSelectCategory(tab.id as ServiceCategory | 'all');
                  onFlippedCountChange(1);
                }}
                className={`relative px-3.5 py-2 text-xs font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'text-white'
                    : 'bg-slate-50 text-slate-700 border border-slate-200 hover:border-[#0A0A0A]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="book-chapter-tab"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-[#0A0A0A]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <div className="relative w-52">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                onSearchChange(e.target.value);
                onFlippedCountChange(1);
              }}
              placeholder="Search in 3D book..."
              aria-label="Search salon services in 3D book"
              className="w-full h-9 pl-8 pr-3 rounded-lg bg-slate-50 border border-slate-200 text-xs text-[#0A0A0A] placeholder:text-slate-400 focus:outline-none focus:border-[#0284C7]"
            />
          </div>

          <button
            type="button"
            onClick={() => turnSheet(isClosedCover ? 1 : 0, 0)}
            className="inline-flex h-9 items-center gap-1.5 px-3 rounded-lg border border-slate-200 bg-slate-50 text-xs font-medium text-[#0A0A0A] hover:border-[#0A0A0A] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <BookOpen className="h-3.5 w-3.5 text-[#0284C7]" />
            {isClosedCover ? 'Open Book' : 'Close Cover'}
          </button>

          <button
            type="button"
            onClick={onOpenFullPage}
            className="inline-flex h-9 items-center gap-1.5 px-3 rounded-lg border border-slate-200 bg-white text-xs font-medium text-[#0A0A0A] hover:border-[#0284C7] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Maximize2 className="h-3.5 w-3.5 text-[#0284C7]" />
            Full-Screen
          </button>
        </div>
      </div>

      {/* Audience Strip Above Book */}
      <div className="mb-4 flex items-center justify-between px-2 text-xs text-slate-500">
        <div className="flex items-center gap-1.5">
          <span className="mr-1 font-medium text-[#0A0A0A]">Audience:</span>
          {(['All', 'Unisex', 'Women', 'Men', 'Bridal'] as const).map((aud) => (
            <button
              key={aud}
              type="button"
              onClick={() => {
                onSelectAudience(aud);
                onFlippedCountChange(1);
              }}
              className={`px-3 py-1 rounded-full text-[11px] font-medium transition-colors cursor-pointer ${
                audienceFilter === aud
                  ? 'bg-[#0284C7] text-white'
                  : 'bg-white border border-slate-200 text-slate-600 hover:border-[#0A0A0A]'
              }`}
            >
              {aud}
            </button>
          ))}
        </div>

        <p className="text-xs text-slate-500">
          Click cover or page corner to turn smoothly in 3D ·{' '}
          <span className="font-semibold text-[#0A0A0A] tabular-nums">
            {selectedServiceIds.length} selected
          </span>
        </p>
      </div>

      {/* TRUE 3D PERSPECTIVE BOOK STAGE */}
      <div
        ref={stageRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{ perspective: '2400px' }}
        className="relative mx-auto py-4 select-none"
      >
        <motion.div
          style={{
            rotateX: smoothTiltX,
            rotateY: smoothTiltY,
            transformStyle: 'preserve-3d',
          }}
          animate={{
            x: isClosedCover ? '-25%' : '0%',
          }}
          transition={{
            type: 'spring',
            stiffness: 78,
            damping: 19,
            mass: 0.95,
          }}
          className="relative mx-auto w-full max-w-[1060px] h-[590px] will-change-transform"
        >
          {/* Ambient 3D Book Drop Shadow on Table */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute -bottom-5 left-1/2 -translate-x-1/2 h-8 rounded-full bg-slate-900/20 blur-xl transition-all duration-700 ${
              isClosedCover ? 'w-[46%] translate-x-[25%]' : 'w-[92%]'
            }`}
          />

          {/* LEFT HARDCOVER BOARD BASE & STACKED PAGE EDGES */}
          <div
            aria-hidden="true"
            className={`absolute top-0 bottom-0 left-0 w-1/2 rounded-l-2xl bg-[#0A0A0A] border border-slate-800 shadow-[inset_-8px_0_18px_rgba(0,0,0,0.45)] transition-opacity duration-500 ${
              isClosedCover ? 'opacity-0 pointer-events-none' : 'opacity-100'
            }`}
            style={{ transform: 'translateZ(-16px)' }}
          >
            {/* Layered Ivory Paper Block Thickness on Left */}
            <div className="absolute top-3 bottom-3 left-2.5 right-0 rounded-l-xl bg-gradient-to-r from-slate-200 via-slate-100 to-white border-y border-l border-slate-300 shadow-[-3px_0_0_#e2e8f0,-6px_0_0_#cbd5e1]" />
          </div>

          {/* RIGHT HARDCOVER BOARD BASE & STACKED PAGE EDGES */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 right-0 w-1/2 rounded-r-2xl bg-[#0A0A0A] border border-slate-800 shadow-[inset_8px_0_18px_rgba(0,0,0,0.45)]"
            style={{ transform: 'translateZ(-16px)' }}
          >
            {/* Layered Ivory Paper Block Thickness on Right */}
            <div className="absolute top-3 bottom-3 left-0 right-2.5 rounded-r-xl bg-gradient-to-l from-slate-200 via-slate-100 to-white border-y border-r border-slate-300 shadow-[3px_0_0_#e2e8f0,6px_0_0_#cbd5e1]" />

            {/* Under-all Back Cover End-Sheet */}
            <div className="absolute top-3.5 bottom-3.5 left-0 right-3.5 rounded-r-xl bg-slate-50 border-y border-r border-slate-200 flex flex-col items-center justify-center p-10 text-center">
              <EclipzLogo variant="dark" showSubtitle={true} className="h-12 w-auto mb-5" />
              <p className="font-display font-bold text-lg text-[#0A0A0A]">
                End of Lookbook
              </p>
              <p className="mt-2 text-xs text-slate-500 max-w-xs leading-relaxed">
                {services.length === 0
                  ? 'No matching treatments for your current filter.'
                  : 'Use Flip Back or click Reset to browse earlier spreads.'}
              </p>
              <button
                type="button"
                onClick={() =>
                  services.length === 0 ? handleResetFilters() : turnSheet(1, safeFlipped - 1)
                }
                className="mt-5 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0A0A0A] text-white text-xs font-medium hover:bg-[#18181B] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5 text-[#38BDF8]" />
                {services.length === 0 ? 'Reset Filters' : 'Return to Chapter Start'}
              </button>
            </div>
          </div>

          {/* CENTER VERTICAL 3D BINDING SPINE */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-7 z-40 transition-opacity duration-500 ${
              isClosedCover ? 'opacity-0' : 'opacity-100'
            }`}
            style={{
              background:
                'linear-gradient(90deg, rgba(15,23,42,0) 0%, rgba(15,23,42,0.16) 42%, rgba(15,23,42,0.32) 50%, rgba(15,23,42,0.16) 58%, rgba(15,23,42,0) 100%)',
            }}
          />

          {/* SKY BLUE SATIN RIBBON BOOKMARK AT BOTTOM SPINE */}
          {!isClosedCover && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 w-5 h-10 bg-gradient-to-b from-[#0284C7] to-[#38BDF8] shadow-md z-30"
              style={{
                clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 72%, 0 100%)',
              }}
            />
          )}

          {/* FLIPPABLE 3D DOUBLE-SIDED SHEETS STACK */}
          {sheets.map((sheet, i) => {
            const isFlipped = i < safeFlipped;
            const isFrontTop = i === safeFlipped;
            const isBackTop = i === safeFlipped - 1;

            // Prevent Z-fighting using clean per-sheet Z depth offset + top turning lift
            const stackDepthZ =
              activeFlipIdx === i
                ? 8
                : isFlipped
                ? i * 0.5
                : (sheets.length - i) * 0.5;

            let zIndex = isFlipped ? 10 + i : 10 + (sheets.length - i);
            if (activeFlipIdx === i) {
              zIndex = 60;
            }

            // Slight micro-tilt on hover corner preview
            const restAngle = isFlipped ? -180 : 0;
            const peekAngle =
              isFrontTop && hoveredCorner === 'right'
                ? -11
                : isBackTop && hoveredCorner === 'left'
                ? -169
                : restAngle;

            return (
              <motion.div
                key={sheet.id}
                initial={false}
                animate={{
                  rotateY: peekAngle,
                  z: stackDepthZ,
                }}
                transition={
                  hoveredCorner && (isFrontTop || isBackTop)
                    ? { duration: 0.22, ease: [0.22, 1, 0.36, 1] }
                    : { duration: 0.72, ease: [0.32, 0.08, 0.24, 1] }
                }
                style={{
                  position: 'absolute',
                  top: '14px',
                  bottom: '14px',
                  left: '50%',
                  right: '14px',
                  transformOrigin: 'left center',
                  transformStyle: 'preserve-3d',
                  zIndex,
                }}
                className="will-change-transform"
              >
                {/* ================= FRONT FACE (VISIBLE ON RIGHT BEFORE FLIPPING) ================= */}
                <div
                  onClick={() => {
                    if (isFrontTop) handleFlipNext();
                  }}
                  onMouseEnter={() => {
                    if (isFrontTop) setHoveredCorner('right');
                  }}
                  onMouseLeave={() => {
                    if (isFrontTop) setHoveredCorner(null);
                  }}
                  style={{
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    pointerEvents: isFrontTop ? 'auto' : 'none',
                  }}
                  className={`absolute inset-0 overflow-hidden flex flex-col justify-between ${
                    sheet.front.kind === 'hardcover'
                      ? 'rounded-r-2xl bg-[#0A0A0A] text-white border border-slate-800 shadow-[12px_18px_36px_rgba(10,10,10,0.32)] cursor-pointer'
                      : 'rounded-r-xl bg-white text-[#0A0A0A] border border-slate-200 shadow-[inset_16px_0_24px_-14px_rgba(15,23,42,0.14)] cursor-pointer'
                  }`}
                >
                  {sheet.front.kind === 'hardcover' ? (
                    <div className="relative flex h-full flex-col justify-between p-9 lg:p-10">
                      {/* Hardcover Embossed Spine Rib & Subtle Book Cloth Border */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-y-0 left-0 w-7 bg-gradient-to-r from-black via-slate-900 to-transparent border-r border-white/15"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-4 left-9 rounded-r-xl border border-white/10"
                      />

                      <div className="pl-5 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#38BDF8]">
                        <span>Eclipz Studio · Edition 2026</span>
                        <span>30 Treatments</span>
                      </div>

                      <div className="pl-5 space-y-5">
                        <EclipzLogo variant="light" showSubtitle={true} className="h-12 w-auto" />
                        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/15 shadow-lg">
                          <Image
                            src={chapter.coverImage}
                            alt={chapter.coverAlt}
                            fill
                            sizes="460px"
                            referrerPolicy="no-referrer"
                            className="object-cover"
                          />
                          <div aria-hidden="true" className="film-grain-overlay absolute inset-0" />
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/65 via-transparent to-transparent"
                          />
                          <span className="absolute bottom-2.5 left-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#38BDF8]">
                            Men · Women · Bridal · Spa
                          </span>
                        </div>
                        <div>
                          <h3 className="font-display font-bold uppercase text-2xl tracking-tight">
                            Salon &amp; Spa Menu Book
                          </h3>
                          <p className="mt-1 text-xs text-white/65">
                            Skin care, precision haircuts, Nanoplasty, waxing, nails, and organic Sojat mehandi.
                          </p>
                        </div>
                      </div>

                      <div className="pl-5 flex items-center justify-between border-t border-white/15 pt-4 text-xs text-white/75">
                        <span>Doddathoguru · Electronic City</span>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white text-[#0A0A0A] px-3.5 py-1.5 font-semibold">
                          Open Cover <ArrowRight className="h-3.5 w-3.5 text-[#0284C7]" />
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="relative flex h-full flex-col justify-between p-6 lg:p-8">
                      <div className="flex items-center justify-between border-b border-slate-100 pb-2.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                        <span>{chapter.chapterNo}</span>
                        <span className="text-[#0284C7]">Click Page to Flip →</span>
                      </div>

                      <div className="my-auto space-y-3.5 py-2">
                        {(sheet.front.services || []).map((svc) => (
                          <ServiceCardCompact
                            key={svc.id}
                            service={svc}
                            isSelected={selectedServiceIds.includes(svc.id)}
                            onToggle={onToggleService}
                          />
                        ))}
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-[11px] text-slate-400">
                        <span>Doddathoguru Studio</span>
                        <span className="tabular-nums font-medium text-slate-500">
                          Page {sheet.front.pageNumber}
                        </span>
                      </div>

                      {/* Tactile 3D Bottom-Right Corner Dog-Ear Peel */}
                      {isFrontTop && (
                        <div
                          aria-hidden="true"
                          className={`pointer-events-none absolute bottom-0 right-0 transition-all duration-300 ${
                            hoveredCorner === 'right' ? 'w-14 h-14' : 'w-9 h-9'
                          }`}
                          style={{
                            background:
                              'linear-gradient(135deg, transparent 48%, rgba(148,163,184,0.35) 50%, #f1f5f9 55%, #e2e8f0 100%)',
                            boxShadow: '-3px -3px 8px rgba(15,23,42,0.08)',
                            borderTopLeftRadius: '6px',
                          }}
                        />
                      )}
                    </div>
                  )}
                </div>

                {/* ================= BACK FACE (VISIBLE ON LEFT AFTER FLIPPING -180 DEG) ================= */}
                <div
                  onClick={() => {
                    if (isBackTop) handleFlipPrev();
                  }}
                  onMouseEnter={() => {
                    if (isBackTop) setHoveredCorner('left');
                  }}
                  onMouseLeave={() => {
                    if (isBackTop) setHoveredCorner(null);
                  }}
                  style={{
                    transform: 'rotateY(180deg)',
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    pointerEvents: isBackTop ? 'auto' : 'none',
                  }}
                  className="absolute inset-0 overflow-hidden rounded-l-xl bg-white text-[#0A0A0A] border border-slate-200 shadow-[inset_-16px_0_24px_-14px_rgba(15,23,42,0.14)] flex flex-col justify-between p-6 lg:p-8 cursor-pointer"
                >
                  {sheet.back.kind === 'intro' ? (
                    <>
                      <div className="flex items-center justify-between border-b border-slate-100 pb-2.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                        <span className="text-[#0284C7]">← Close Cover</span>
                        <span>{chapter.chapterNo}</span>
                      </div>

                      <div className="my-auto space-y-4">
                        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-slate-100 border border-slate-200">
                          <Image
                            src={chapter.coverImage}
                            alt={chapter.coverAlt}
                            fill
                            sizes="460px"
                            referrerPolicy="no-referrer"
                            className="object-cover"
                          />
                          <div aria-hidden="true" className="film-grain-overlay absolute inset-0" />
                        </div>

                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0284C7]">
                            {chapter.chapterNo}
                          </p>
                          <h3 className="mt-1 font-display font-bold text-2xl text-[#0A0A0A] leading-tight">
                            {sheet.back.title}
                          </h3>
                          <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                            {sheet.back.subtitle}
                          </p>
                        </div>

                        <div className="flex items-center gap-4 pt-2 text-[11px] text-slate-500">
                          <span className="inline-flex items-center gap-1">
                            <Scissors className="h-3.5 w-3.5 text-[#0284C7]" />
                            Men &amp; Women
                          </span>
                          <span>·</span>
                          <span className="tabular-nums">{services.length} Treatments Shown</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-[11px] text-slate-400">
                        <span className="tabular-nums font-medium text-slate-500">
                          Page {sheet.back.pageNumber}
                        </span>
                        <span>Eclipz Lookbook</span>
                      </div>
                    </>
                  ) : sheet.back.kind === 'back-intro' ? (
                    <>
                      <div className="flex items-center justify-between border-b border-slate-100 pb-2.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                        <span className="text-[#0284C7]">← Turn Back</span>
                        <span>Closing Note</span>
                      </div>
                      <div className="my-auto text-center space-y-3 px-6">
                        <Sparkles className="mx-auto h-7 w-7 text-[#0284C7]" />
                        <h3 className="font-display font-bold text-xl text-[#0A0A0A]">
                          {sheet.back.title}
                        </h3>
                        <p className="text-xs leading-relaxed text-slate-600">
                          {sheet.back.subtitle}
                        </p>
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-[11px] text-slate-400">
                        <span className="tabular-nums">Page {sheet.back.pageNumber}</span>
                        <span>Eclipz Salon</span>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex items-center justify-between border-b border-slate-100 pb-2.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                        <span className="text-[#0284C7]">← Turn Back</span>
                        <span>{chapter.chapterNo}</span>
                      </div>

                      <div className="my-auto space-y-3.5 py-2">
                        {(sheet.back.services || []).map((svc) => (
                          <ServiceCardCompact
                            key={svc.id}
                            service={svc}
                            isSelected={selectedServiceIds.includes(svc.id)}
                            onToggle={onToggleService}
                          />
                        ))}
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-[11px] text-slate-400">
                        <span className="tabular-nums font-medium text-slate-500">
                          Page {sheet.back.pageNumber}
                        </span>
                        <span>Eclipz Family Salon &amp; Spa</span>
                      </div>
                    </>
                  )}

                  {/* Tactile 3D Bottom-Left Corner Peel */}
                  {isBackTop && (
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute bottom-0 left-0 transition-all duration-300 ${
                        hoveredCorner === 'left' ? 'w-14 h-14' : 'w-9 h-9'
                      }`}
                      style={{
                        background:
                          'linear-gradient(225deg, transparent 48%, rgba(148,163,184,0.35) 50%, #f1f5f9 55%, #e2e8f0 100%)',
                        boxShadow: '3px -3px 8px rgba(15,23,42,0.08)',
                        borderTopRightRadius: '6px',
                      }}
                    />
                  )}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Bottom Interactive Book Spread Controls */}
      <div className="mt-7 flex items-center justify-center gap-4">
        <motion.button
          type="button"
          whileTap={{ scale: 0.96 }}
          disabled={isClosedCover}
          onClick={handleFlipPrev}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-slate-200 bg-white text-xs font-medium text-[#0A0A0A] hover:border-[#0A0A0A] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Turn Back
        </motion.button>

        <div className="flex items-center gap-1.5">
          {sheets.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              aria-label={`Flip to sheet ${idx + 1}`}
              onClick={() => turnSheet(idx, Math.min(idx, sheets.length - 1))}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                safeFlipped === idx
                  ? 'w-7 bg-[#0A0A0A]'
                  : 'w-2 bg-slate-300 hover:bg-[#0284C7]'
              }`}
            />
          ))}
          <button
            type="button"
            aria-label="Open end sheet"
            onClick={() => turnSheet(sheets.length, sheets.length - 1)}
            className={`h-2 rounded-full transition-all cursor-pointer ${
              isBackCover ? 'w-7 bg-[#0A0A0A]' : 'w-2 bg-slate-300 hover:bg-[#0284C7]'
            }`}
          />
        </div>

        <motion.button
          type="button"
          whileTap={{ scale: 0.96 }}
          disabled={isBackCover}
          onClick={handleFlipNext}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0A0A0A] text-white text-xs font-medium hover:bg-[#18181B] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
        >
          Turn Page
          <ArrowRight className="h-3.5 w-3.5 text-[#38BDF8]" />
        </motion.button>
      </div>
    </div>
  );
}

const MOBILE_INDEX_ENTRIES: Array<{
  key: BookIndexKey;
  label: string;
  subtitle: string;
  countLabel: string;
  icon: 'women' | 'men' | 'skin' | 'hair' | 'spa' | 'nails' | 'bridal' | 'all';
}> = [
  {
    key: 'women',
    label: 'Women',
    subtitle: 'Hair, Brows, Lashes & Nails',
    countLabel: '12 services',
    icon: 'women',
  },
  {
    key: 'men',
    label: 'Men',
    subtitle: 'Haircuts, Beard & Grooming',
    countLabel: '9 services',
    icon: 'men',
  },
  {
    key: 'skin-care',
    label: 'Skin Care',
    subtitle: 'Facials, Acne, De-Tan & Brows',
    countLabel: '10 services',
    icon: 'skin',
  },
  {
    key: 'hair-treatments',
    label: 'Hair & Cuts',
    subtitle: 'Cut, Blow Dry & Extensions',
    countLabel: '6 services',
    icon: 'hair',
  },
  {
    key: 'spa-massage',
    label: 'Spa & Massage',
    subtitle: 'Deep Tissue & Aromatherapy',
    countLabel: '6 services',
    icon: 'spa',
  },
  {
    key: 'nails-waxing',
    label: 'Nails & Waxing',
    subtitle: 'Acrylics, Mani-Pedi & Rica',
    countLabel: '6 services',
    icon: 'nails',
  },
  {
    key: 'bridal-mehandi',
    label: 'Bridal & Mehandi',
    subtitle: 'HD Make-Up & Sojat Henna',
    countLabel: '6 services',
    icon: 'bridal',
  },
  {
    key: 'all',
    label: 'All Services',
    subtitle: 'Complete Eclipz Menu Book',
    countLabel: '30 services',
    icon: 'all',
  },
];

function IndexIcon({ type }: { type: (typeof MOBILE_INDEX_ENTRIES)[number]['icon'] }) {
  switch (type) {
    case 'women':
      return <Sparkles className="h-4 w-4 text-[#0284C7]" />;
    case 'men':
      return <User className="h-4 w-4 text-[#0284C7]" />;
    case 'skin':
      return <Sparkles className="h-4 w-4 text-[#0284C7]" />;
    case 'hair':
      return <Scissors className="h-4 w-4 text-[#0284C7]" />;
    case 'spa':
      return <Flower2 className="h-4 w-4 text-[#0284C7]" />;
    case 'nails':
      return <Gem className="h-4 w-4 text-[#0284C7]" />;
    case 'bridal':
      return <Heart className="h-4 w-4 text-[#0284C7]" />;
    default:
      return <Users className="h-4 w-4 text-[#0284C7]" />;
  }
}

export function MobileFullPageBook3D({
  isOpen,
  services,
  chapter,
  activeIndexKey,
  searchQuery,
  selectedServiceIds,
  flippedCount,
  onFlippedCountChange,
  onClose,
  onSelectIndexKey,
  onSearchChange,
  onToggleService,
}: {
  isOpen: boolean;
  services: SalonService[];
  chapter: ChapterMeta;
  activeIndexKey: BookIndexKey;
  searchQuery: string;
  selectedServiceIds: string[];
  flippedCount: number;
  onFlippedCountChange: (count: number) => void;
  onClose: () => void;
  onSelectIndexKey: (key: BookIndexKey) => void;
  onSearchChange: (q: string) => void;
  onToggleService: (service: SalonService) => void;
}) {
  const isMobile = useIsMobile();
  const [activeFlipIdx, setActiveFlipIdx] = useState<number | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const flipTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const swipeStartXRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (flipTimeoutRef.current) clearTimeout(flipTimeoutRef.current);
    };
  }, []);

  // Group filtered services 2 per page face (zero internal scrollbars on mobile & desktop spreads)
  const serviceGroups = useMemo(() => {
    const groups: SalonService[][] = [];
    for (let i = 0; i < services.length; i += 2) {
      groups.push(services.slice(i, i + 2));
    }
    return groups.length > 0 ? groups : [[]];
  }, [services]);

  // =================== DESKTOP / TABLET FULL-SCREEN 2-PAGE SPREAD SHEETS ===================
  const desktopSheets = useMemo(() => {
    const built: Array<{
      id: string;
      frontKind: 'cover' | 'services';
      frontServices?: SalonService[];
      frontPageNo?: number;
      backKind: 'index' | 'services' | 'closing';
      backServices?: SalonService[];
      backPageNo?: number;
    }> = [];

    // Sheet 0: Front = Hardcover Cover, Back = Interactive Book Index
    built.push({
      id: 'fs-cover-index',
      frontKind: 'cover',
      backKind: 'index',
      backPageNo: 1,
    });

    // Pair remaining service groups across right (front) & next left (back) spreads
    for (let g = 0; g < serviceGroups.length; g += 2) {
      const rightServices = serviceGroups[g] || [];
      const nextLeftServices = serviceGroups[g + 1];
      built.push({
        id: `fs-spread-${g}`,
        frontKind: 'services',
        frontServices: rightServices,
        frontPageNo: g + 2,
        backKind: nextLeftServices ? 'services' : 'closing',
        backServices: nextLeftServices,
        backPageNo: g + 3,
      });
    }

    return built;
  }, [serviceGroups]);

  // =================== PAGE COUNTS FOR MOBILE SINGLE-LEAF vs DESKTOP SPREAD ===================
  const mobileTotalPages = 2 + serviceGroups.length;
  const totalPages = isMobile ? mobileTotalPages : desktopSheets.length + 1;
  const safePage = Math.max(0, Math.min(flippedCount, totalPages - 1));

  const flipTo = (target: number, turningIdx: number) => {
    const clamped = Math.max(0, Math.min(totalPages - 1, target));
    if (flipTimeoutRef.current) clearTimeout(flipTimeoutRef.current);
    setActiveFlipIdx(turningIdx);
    onFlippedCountChange(clamped);
    flipTimeoutRef.current = setTimeout(() => {
      setActiveFlipIdx((prev) => (prev === turningIdx ? null : prev));
    }, 740);
  };

  const handleNext = () => {
    if (safePage < totalPages - 1) {
      flipTo(safePage + 1, safePage);
    }
  };

  const handlePrev = () => {
    if (safePage > 0) {
      flipTo(safePage - 1, safePage - 1);
    }
  };

  const handleOpenIndexCategory = (key: BookIndexKey) => {
    onSelectIndexKey(key);
    if (searchQuery) {
      onSearchChange('');
    }
    setSearchOpen(false);
    if (isMobile) {
      flipTo(2, 1);
    } else if (safePage === 0) {
      flipTo(1, 0);
    } else {
      // On Desktop Full-Screen Spread 1, Sheet 0 Back IS the Index and Sheet 1 Front ALREADY shows first services!
      flipTo(1, 1);
    }
  };

  const handleGoToIndex = () => {
    flipTo(1, 1);
  };

  const handleGoToCover = () => {
    flipTo(0, 0);
  };

  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    swipeStartXRef.current = e.clientX;
  };

  const handleStagePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (swipeStartXRef.current === null) return;
    const dx = e.clientX - swipeStartXRef.current;
    swipeStartXRef.current = null;
    if (Math.abs(dx) < 42) return;
    if (dx < 0) {
      handleNext();
    } else {
      handlePrev();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          role="dialog"
          aria-modal="true"
          aria-label="Eclipz Interactive 3D Full-Page Menu Book"
          className="fixed inset-0 z-50 h-[100dvh] w-full overflow-hidden flex flex-col bg-[#0A0A0A] text-white"
        >
          {/* Single-Row Top Hardcover Spine Bar (Zero horizontal scrollbars) */}
          <div className="flex items-center justify-between gap-2 border-b border-white/10 px-3 sm:px-6 py-2.5 bg-[#0A0A0A] shrink-0">
            <div className="flex items-center gap-2 min-w-0">
              {safePage >= 2 || (!isMobile && safePage >= 1) ? (
                <button
                  type="button"
                  onClick={handleGoToIndex}
                  className="inline-flex h-8 items-center gap-1 px-2.5 rounded-full border border-white/20 bg-white/10 text-[11px] font-semibold text-white hover:bg-white/15 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <List className="h-3.5 w-3.5 text-[#38BDF8]" />
                  Index
                </button>
              ) : null}

              {safePage === 0 ? (
                <span className="inline-flex h-8 items-center gap-1.5 px-2.5 rounded-full bg-[#0284C7]/20 border border-[#38BDF8]/30 text-[11px] font-semibold text-[#38BDF8] whitespace-nowrap shrink-0">
                  <BookOpen className="h-3.5 w-3.5" />
                  Cover
                </span>
              ) : (
                <button
                  type="button"
                  onClick={handleGoToCover}
                  className="inline-flex h-8 items-center gap-1 px-2.5 rounded-full border border-white/15 bg-white/5 text-[11px] font-semibold text-white/85 hover:bg-white/15 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <BookOpen className="h-3.5 w-3.5 text-[#38BDF8]" />
                  Cover
                </button>
              )}

              <div className="min-w-0 pl-1">
                <p className="text-xs font-bold uppercase tracking-[0.08em] text-white truncate">
                  {safePage === 0
                    ? 'Eclipz Menu Book'
                    : isMobile && safePage === 1
                    ? 'Book Index'
                    : chapter.chapterNo}
                </p>
                <p className="text-[11px] text-white/60 tabular-nums truncate">
                  {safePage === 0
                    ? 'Hardcover · Tap Cover or Swipe to Open'
                    : isMobile && safePage === 1
                    ? `Index · ${mobileTotalPages - 2} Service Pages`
                    : isMobile
                    ? `Page ${safePage - 1} of ${mobileTotalPages - 2} · ${selectedServiceIds.length} picked`
                    : `Spread ${safePage} of ${desktopSheets.length} · ${selectedServiceIds.length} picked`}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                aria-label="Search treatments in book"
                onClick={() => setSearchOpen((prev) => !prev)}
                className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors cursor-pointer ${
                  searchOpen
                    ? 'border-[#38BDF8] bg-[#38BDF8] text-[#0A0A0A]'
                    : 'border-white/15 bg-white/5 text-white'
                }`}
              >
                <Search className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Close 3D menu book"
                onClick={onClose}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#0A0A0A] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Expandable Search Input */}
          {searchOpen && (
            <div className="border-b border-white/10 bg-[#111827] px-4 py-2 flex items-center gap-2 shrink-0">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  const val = e.target.value;
                  onSearchChange(val);
                  if (isMobile) {
                    if (val.trim().length > 0 && safePage < 2) {
                      flipTo(2, safePage);
                    } else if (safePage > 2) {
                      onFlippedCountChange(2);
                    }
                  } else if (val.trim().length > 0 && safePage === 0) {
                    flipTo(1, 0);
                  }
                }}
                placeholder="Search haircut, Nanoplasty, facial, mehandi..."
                aria-label="Search salon services"
                className="w-full h-9 px-3 rounded-lg bg-white text-xs text-[#0A0A0A] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="text-xs font-medium text-[#38BDF8] whitespace-nowrap shrink-0 px-2 cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>
          )}

          {/* ================= TRUE UN-FLATTENED 3D FULL-SCREEN STAGE ================= */}
          {/* CRITICAL: Zero overflow-hidden on this container or children so CSS perspective & preserve-3d render genuine 3D rotation */}
          <div
            onPointerDown={handleStagePointerDown}
            onPointerUp={handleStagePointerUp}
            onPointerCancel={() => {
              swipeStartXRef.current = null;
            }}
            className="relative flex-1 min-h-0 flex items-center justify-center px-4 py-3 sm:px-8 sm:py-5 bg-[#0A0A0A] select-none touch-none"
          >
            {isMobile ? (
              /* ---------- MOBILE FULL-SCREEN 3D BOOK (Direct perspective parent -> true 3D sweep!) ---------- */
              <div
                style={{ perspective: '1350px', transformStyle: 'preserve-3d' }}
                className="relative h-full w-full max-w-md"
              >
                {/* Hardcover Charcoal Board Base & Layered Ivory Paper Thickness Behind Sheets */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-r-2xl rounded-l-md bg-[#111827] border border-white/10 shadow-[0_24px_48px_rgba(0,0,0,0.8)]"
                  style={{ transform: 'translateZ(-8px)' }}
                >
                  <div className="absolute top-1.5 bottom-1.5 left-1.5 right-1 rounded-r-xl bg-gradient-to-l from-slate-300 via-slate-100 to-white border border-slate-300 shadow-[3px_0_0_#e2e8f0,6px_0_0_#cbd5e1]" />
                </div>

                {/* Left Spine Shadow Track */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-1.5 left-1.5 w-4 rounded-l-md bg-gradient-to-r from-black/55 via-slate-900/20 to-transparent z-40"
                />

                {/* Sky Blue Satin Bookmark Ribbon at Bottom Spine */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-2.5 left-5 w-3.5 h-5 bg-gradient-to-b from-[#0284C7] to-[#38BDF8] z-40 shadow-sm"
                  style={{
                    clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 72%, 0 100%)',
                  }}
                />

                {/* 3D Turning Sheets Stack inside Direct 1350px Perspective */}
                {Array.from({ length: mobileTotalPages }).map((_, idx) => {
                  const isTurned = idx < safePage;
                  const isCurrent = idx === safePage;

                  // Keep current sheet, previous turned sheet (for smooth Turn Back), and next sheet mounted
                  if (Math.abs(idx - safePage) > 1 && activeFlipIdx !== idx) return null;

                  let zIndex = isTurned ? 15 + idx : 25 + (mobileTotalPages - idx);
                  if (activeFlipIdx === idx) zIndex = 60;

                  const pageServices = idx >= 2 ? serviceGroups[idx - 2] || [] : [];
                  const isCoverSheet = idx === 0;
                  const isIndexSheet = idx === 1;

                  return (
                    <motion.div
                      key={`mobile-sheet-${idx}`}
                      initial={false}
                      animate={{
                        rotateY: isTurned ? -105 : 0,
                        x: isTurned ? -18 : 0,
                        scale: isTurned ? 0.96 : isCurrent ? 1 : 0.99,
                        opacity: isTurned ? 0 : 1,
                      }}
                      transition={{
                        rotateY: { duration: 0.62, ease: [0.32, 0.08, 0.24, 1] },
                        x: { duration: 0.62, ease: [0.32, 0.08, 0.24, 1] },
                        scale: { duration: 0.62, ease: [0.32, 0.08, 0.24, 1] },
                        opacity: {
                          duration: 0.2,
                          delay: isTurned ? 0.4 : 0,
                          ease: 'easeOut',
                        },
                      }}
                      style={{
                        position: 'absolute',
                        inset: '6px 8px 8px 6px',
                        transformOrigin: 'left center',
                        transformStyle: 'preserve-3d',
                        zIndex,
                        pointerEvents: isCurrent ? 'auto' : 'none',
                      }}
                      className="will-change-transform"
                    >
                      {/* ================= FRONT FACE OF SHEET ================= */}
                      <div
                        style={{
                          backfaceVisibility: 'hidden',
                          WebkitBackfaceVisibility: 'hidden',
                        }}
                        onClick={isCoverSheet && isCurrent ? handleNext : undefined}
                        className={`relative h-full w-full overflow-hidden flex flex-col justify-between ${
                          isCoverSheet
                            ? 'rounded-r-2xl rounded-l-sm bg-[#0A0A0A] text-white border border-slate-800 shadow-[8px_12px_28px_rgba(0,0,0,0.65)] p-5 cursor-pointer'
                            : 'rounded-r-xl rounded-l-sm bg-white text-[#0A0A0A] border border-slate-200 shadow-[inset_14px_0_24px_-14px_rgba(15,23,42,0.22),2px_0_0_#f1f5f9,4px_0_0_#cbd5e1] p-3.5'
                        }`}
                      >
                        {/* Dynamic 3D Page-Fold Shading During Turn */}
                        <motion.div
                          aria-hidden="true"
                          initial={false}
                          animate={{ opacity: isTurned ? 0.42 : 0 }}
                          transition={{ duration: 0.45 }}
                          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/55 via-slate-900/20 to-transparent z-30"
                        />

                        {isCoverSheet ? (
                          /* ---------- SHEET 0: MOBILE HARDCOVER COVER PAGE ---------- */
                          <>
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-y-0 left-0 w-5 bg-gradient-to-r from-black via-slate-900 to-transparent border-r border-white/10"
                            />
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-3 left-6 rounded-r-xl border border-white/10"
                            />

                            <div className="pl-2 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.18em] text-[#38BDF8] shrink-0">
                              <span>Edition 2026</span>
                              <span className="text-white/65">30 Treatments</span>
                            </div>

                            <div className="pl-2 my-auto space-y-3.5">
                              <EclipzLogo
                                variant="light"
                                showSubtitle={true}
                                className="h-9 w-auto"
                              />

                              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/15 shadow-lg">
                                <Image
                                  src={chapter.coverImage}
                                  alt={chapter.coverAlt}
                                  fill
                                  sizes="90vw"
                                  referrerPolicy="no-referrer"
                                  className="object-cover"
                                />
                                <div
                                  aria-hidden="true"
                                  className="film-grain-overlay absolute inset-0"
                                />
                                <div
                                  aria-hidden="true"
                                  className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/75 via-transparent to-transparent"
                                />
                                <span className="absolute bottom-2.5 left-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#38BDF8]">
                                  Men · Women · Bridal · Spa
                                </span>
                              </div>

                              <div>
                                <h2 className="font-display font-bold uppercase text-xl tracking-tight leading-tight text-white">
                                  Salon &amp; Spa Menu Book
                                </h2>
                                <p className="mt-1 text-xs text-white/70 leading-relaxed">
                                  Tap cover or swipe left to flip into the interactive index and treatment sheets.
                                </p>
                              </div>
                            </div>

                            <div className="pl-2 pt-3 border-t border-white/15 flex items-center justify-between gap-2 shrink-0 pr-6">
                              <span className="text-[11px] text-white/60">
                                Electronic City Phase I
                              </span>
                              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-[#0A0A0A] text-xs font-semibold">
                                Open Book
                                <ArrowRight className="h-3.5 w-3.5 text-[#0284C7]" />
                              </span>
                            </div>
                          </>
                        ) : isIndexSheet ? (
                          /* ---------- SHEET 1: MOBILE BOOK INDEX PAGE ---------- */
                          <>
                            <div className="flex items-center justify-between border-b border-slate-100 pb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400 shrink-0">
                              <span>Table of Contents</span>
                              <span className="tabular-nums text-[#0284C7]">Index</span>
                            </div>

                            <div className="my-auto py-1 space-y-2">
                              <div className="flex items-center justify-between gap-2">
                                <div>
                                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#0284C7]">
                                    Eclipz Family Salon &amp; Spa
                                  </p>
                                  <h2 className="font-display font-bold text-lg text-[#0A0A0A] leading-tight">
                                    Choose a Chapter
                                  </h2>
                                </div>
                                <EclipzLogo
                                  variant="dark"
                                  showSubtitle={false}
                                  className="h-5 w-auto shrink-0"
                                />
                              </div>

                              <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
                                {MOBILE_INDEX_ENTRIES.map((entry) => {
                                  const isActiveEntry = activeIndexKey === entry.key;
                                  return (
                                    <motion.button
                                      key={entry.key}
                                      type="button"
                                      whileTap={{ scale: 0.97 }}
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        handleOpenIndexCategory(entry.key);
                                      }}
                                      className={`group flex flex-col justify-between rounded-xl border p-2 sm:p-2.5 text-left transition-colors cursor-pointer ${
                                        isActiveEntry
                                          ? 'border-[#0284C7] bg-sky-50/70'
                                          : 'border-slate-200 bg-slate-50/60 hover:border-[#0A0A0A] hover:bg-white'
                                      }`}
                                    >
                                      <div className="flex items-center justify-between gap-1">
                                        <span className="inline-flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded-lg bg-white border border-slate-200/80 shadow-2xs">
                                          <IndexIcon type={entry.icon} />
                                        </span>
                                        <span className="text-[10px] font-medium text-slate-400 tabular-nums">
                                          {entry.countLabel}
                                        </span>
                                      </div>
                                      <div className="mt-1 sm:mt-1.5">
                                        <p className="font-display font-bold text-xs text-[#0A0A0A] leading-tight">
                                          {entry.label}
                                        </p>
                                        <p className="mt-0.5 text-[10px] text-slate-500 line-clamp-1">
                                          {entry.subtitle}
                                        </p>
                                      </div>
                                    </motion.button>
                                  );
                                })}
                              </div>
                            </div>

                            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400 shrink-0 pr-8">
                              <span>Tap any category to flip book</span>
                              <button
                                type="button"
                                onClick={handleNext}
                                className="font-semibold text-[#0284C7] cursor-pointer whitespace-nowrap"
                              >
                                First Services →
                              </button>
                            </div>
                          </>
                        ) : (
                          /* ---------- SHEETS 2..N: MOBILE 2-CARD SERVICES PAGES ---------- */
                          <>
                            <div className="flex items-center justify-between border-b border-slate-100 pb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400 shrink-0">
                              <span className="truncate pr-2 text-[#0A0A0A]">
                                {chapter.chapterNo}
                              </span>
                              <span className="tabular-nums text-[#0284C7] whitespace-nowrap shrink-0">
                                Page {idx - 1} / {mobileTotalPages - 2}
                              </span>
                            </div>

                            <div className="my-auto flex flex-col gap-2.5 py-1">
                              {pageServices.length === 0 ? (
                                <div className="py-8 text-center space-y-3">
                                  <p className="text-sm font-medium text-[#0A0A0A]">
                                    No treatments matched &ldquo;{searchQuery}&rdquo;.
                                  </p>
                                  <button
                                    type="button"
                                    onClick={() => handleOpenIndexCategory('all')}
                                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0A0A0A] text-white text-xs font-semibold cursor-pointer"
                                  >
                                    <RotateCcw className="h-3.5 w-3.5 text-[#38BDF8]" />
                                    Show All 30 Services
                                  </button>
                                </div>
                              ) : (
                                pageServices.map((svc) => (
                                  <ServiceCardCompact
                                    key={svc.id}
                                    service={svc}
                                    isSelected={selectedServiceIds.includes(svc.id)}
                                    onToggle={onToggleService}
                                    compact={true}
                                  />
                                ))
                              )}
                            </div>

                            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400 shrink-0 pr-8">
                              <span>Swipe left or right to flip</span>
                              {safePage < mobileTotalPages - 1 ? (
                                <button
                                  type="button"
                                  onClick={handleNext}
                                  className="font-semibold text-[#0284C7] cursor-pointer whitespace-nowrap"
                                >
                                  Next Page →
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  onClick={handleGoToIndex}
                                  className="font-semibold text-[#0284C7] cursor-pointer whitespace-nowrap"
                                >
                                  Back to Index ↺
                                </button>
                              )}
                            </div>
                          </>
                        )}

                        {/* 3D Interactive Corner Curl Button */}
                        {safePage < mobileTotalPages - 1 && (
                          <button
                            type="button"
                            aria-label="Turn to next page"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleNext();
                            }}
                            className="absolute bottom-0 right-0 w-9 h-9 cursor-pointer z-20"
                            style={{
                              background: isCoverSheet
                                ? 'linear-gradient(135deg, transparent 48%, rgba(56,189,248,0.45) 50%, #1E293B 55%, #0F172A 100%)'
                                : 'linear-gradient(135deg, transparent 48%, rgba(148,163,184,0.38) 50%, #f1f5f9 55%, #cbd5e1 100%)',
                              boxShadow: '-2px -2px 6px rgba(15,23,42,0.12)',
                              borderTopLeftRadius: '6px',
                            }}
                          />
                        )}
                      </div>

                      {/* ================= BACK FACE (VISIBLE PAST -90 DEG DURING TURN) ================= */}
                      <div
                        aria-hidden="true"
                        style={{
                          transform: 'rotateY(180deg)',
                          backfaceVisibility: 'hidden',
                          WebkitBackfaceVisibility: 'hidden',
                        }}
                        className={`pointer-events-none absolute inset-0 rounded-l-xl ${
                          isCoverSheet
                            ? 'bg-gradient-to-l from-slate-900 to-[#0A0A0A] border border-slate-800'
                            : 'bg-gradient-to-l from-slate-200 via-white to-slate-50 border border-slate-200 shadow-[inset_-14px_0_24px_-12px_rgba(15,23,42,0.18)]'
                        }`}
                      />
                    </motion.div>
                  );
                })}
              </div>
            ) : (
              /* ---------- DESKTOP / TABLET FULL-SCREEN 2-PAGE OPEN 3D BOOK SPREAD ---------- */
              <div
                style={{ perspective: '2400px', transformStyle: 'preserve-3d' }}
                className="relative w-full max-w-[1140px] h-[min(78vh,620px)] flex items-center justify-center"
              >
                <motion.div
                  animate={{
                    x: safePage === 0 ? '-25%' : '0%',
                  }}
                  transition={{
                    duration: 0.68,
                    ease: [0.32, 0.08, 0.24, 1],
                  }}
                  style={{ transformStyle: 'preserve-3d' }}
                  className="relative w-full h-full will-change-transform"
                >
                  {/* Left Hardcover Base + Stacked Ivory Paper Edge */}
                  <div
                    aria-hidden="true"
                    className={`absolute top-0 bottom-0 left-0 w-1/2 rounded-l-2xl bg-[#111827] border border-white/15 shadow-[inset_-10px_0_22px_rgba(0,0,0,0.5)] transition-opacity duration-500 ${
                      safePage === 0 ? 'opacity-0 pointer-events-none' : 'opacity-100'
                    }`}
                    style={{ transform: 'translateZ(-14px)' }}
                  >
                    <div className="absolute top-3 bottom-3 left-2.5 right-0 rounded-l-xl bg-gradient-to-r from-slate-300 via-slate-100 to-white border-y border-l border-slate-300 shadow-[-3px_0_0_#e2e8f0,-6px_0_0_#cbd5e1]" />
                  </div>

                  {/* Right Hardcover Base + Back End-Sheet */}
                  <div
                    aria-hidden="true"
                    className="absolute top-0 bottom-0 right-0 w-1/2 rounded-r-2xl bg-[#111827] border border-white/15 shadow-[inset_10px_0_22px_rgba(0,0,0,0.5)]"
                    style={{ transform: 'translateZ(-14px)' }}
                  >
                    <div className="absolute top-3 bottom-3 left-0 right-2.5 rounded-r-xl bg-gradient-to-l from-slate-300 via-slate-100 to-white border-y border-r border-slate-300 shadow-[3px_0_0_#e2e8f0,6px_0_0_#cbd5e1]" />

                    <div className="absolute top-3.5 bottom-3.5 left-0 right-3.5 rounded-r-xl bg-slate-50 border-y border-r border-slate-200 flex flex-col items-center justify-center p-10 text-center text-[#0A0A0A]">
                      <EclipzLogo variant="dark" showSubtitle={true} className="h-11 w-auto mb-4" />
                      <p className="font-display font-bold text-lg">End of Chapter</p>
                      <p className="mt-1.5 text-xs text-slate-500 max-w-xs leading-relaxed">
                        Return to the Table of Contents on Page 1 to explore another treatment section.
                      </p>
                      <button
                        type="button"
                        onClick={handleGoToIndex}
                        className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0A0A0A] text-white text-xs font-semibold cursor-pointer pointer-events-auto"
                      >
                        <List className="h-3.5 w-3.5 text-[#38BDF8]" />
                        Return to Index
                      </button>
                    </div>
                  </div>

                  {/* Center Spine Crease */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-8 z-40 transition-opacity duration-500 ${
                      safePage === 0 ? 'opacity-0' : 'opacity-100'
                    }`}
                    style={{
                      background:
                        'linear-gradient(90deg, rgba(15,23,42,0) 0%, rgba(15,23,42,0.18) 42%, rgba(15,23,42,0.36) 50%, rgba(15,23,42,0.18) 58%, rgba(15,23,42,0) 100%)',
                    }}
                  />

                  {/* Double-Sided 3D Spread Sheets (-180deg across center spine) */}
                  {desktopSheets.map((sheet, i) => {
                    const isFlipped = i < safePage;
                    const isFrontTop = i === safePage;
                    const isBackTop = i === safePage - 1;

                    let zIndex = isFlipped ? 10 + i : 10 + (desktopSheets.length - i);
                    if (activeFlipIdx === i) zIndex = 60;

                    const stackZ =
                      activeFlipIdx === i
                        ? 8
                        : isFlipped
                        ? i * 0.5
                        : (desktopSheets.length - i) * 0.5;

                    return (
                      <motion.div
                        key={sheet.id}
                        initial={false}
                        animate={{
                          rotateY: isFlipped ? -180 : 0,
                          z: stackZ,
                        }}
                        transition={{
                          duration: 0.72,
                          ease: [0.32, 0.08, 0.24, 1],
                        }}
                        style={{
                          position: 'absolute',
                          top: '14px',
                          bottom: '14px',
                          left: '50%',
                          right: '14px',
                          transformOrigin: 'left center',
                          transformStyle: 'preserve-3d',
                          zIndex,
                        }}
                        className="will-change-transform"
                      >
                        {/* Front Face (Right Page) */}
                        <div
                          onClick={() => {
                            if (isFrontTop) handleNext();
                          }}
                          style={{
                            backfaceVisibility: 'hidden',
                            WebkitBackfaceVisibility: 'hidden',
                            pointerEvents: isFrontTop ? 'auto' : 'none',
                          }}
                          className={`absolute inset-0 overflow-hidden flex flex-col justify-between ${
                            sheet.frontKind === 'cover'
                              ? 'rounded-r-2xl bg-[#0A0A0A] text-white border border-slate-800 shadow-[12px_18px_36px_rgba(0,0,0,0.65)] p-10 cursor-pointer'
                              : 'rounded-r-xl bg-white text-[#0A0A0A] border border-slate-200 shadow-[inset_16px_0_24px_-14px_rgba(15,23,42,0.16)] p-7 cursor-pointer'
                          }`}
                        >
                          {sheet.frontKind === 'cover' ? (
                            <>
                              <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-y-0 left-0 w-7 bg-gradient-to-r from-black via-slate-900 to-transparent border-r border-white/15"
                              />
                              <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-4 left-9 rounded-r-xl border border-white/10"
                              />
                              <div className="pl-4 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#38BDF8]">
                                <span>Eclipz Studio · Edition 2026</span>
                                <span>30 Treatments</span>
                              </div>
                              <div className="pl-4 space-y-5">
                                <EclipzLogo variant="light" showSubtitle={true} className="h-12 w-auto" />
                                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/15 shadow-lg">
                                  <Image
                                    src={chapter.coverImage}
                                    alt={chapter.coverAlt}
                                    fill
                                    sizes="520px"
                                    referrerPolicy="no-referrer"
                                    className="object-cover"
                                  />
                                  <div aria-hidden="true" className="film-grain-overlay absolute inset-0" />
                                </div>
                                <div>
                                  <h3 className="font-display font-bold uppercase text-2xl tracking-tight">
                                    Salon &amp; Spa Menu Book
                                  </h3>
                                  <p className="mt-1 text-xs text-white/65">
                                    Click cover to open Table of Contents &amp; treatment spreads.
                                  </p>
                                </div>
                              </div>
                              <div className="pl-4 flex items-center justify-between border-t border-white/15 pt-4 text-xs text-white/75">
                                <span>Doddathoguru · Electronic City</span>
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-white text-[#0A0A0A] px-3.5 py-1.5 font-semibold">
                                  Open Book <ArrowRight className="h-3.5 w-3.5 text-[#0284C7]" />
                                </span>
                              </div>
                            </>
                          ) : (
                            <>
                              <div className="flex items-center justify-between border-b border-slate-100 pb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                                <span>{chapter.chapterNo}</span>
                                <span className="text-[#0284C7]">Click Page to Flip →</span>
                              </div>
                              <div className="my-auto space-y-3.5 py-2">
                                {(sheet.frontServices || []).map((svc) => (
                                  <ServiceCardCompact
                                    key={svc.id}
                                    service={svc}
                                    isSelected={selectedServiceIds.includes(svc.id)}
                                    onToggle={onToggleService}
                                  />
                                ))}
                              </div>
                              <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-[11px] text-slate-400">
                                <span>Doddathoguru Studio</span>
                                <span className="tabular-nums font-medium text-slate-500">
                                  Page {sheet.frontPageNo}
                                </span>
                              </div>
                            </>
                          )}
                        </div>

                        {/* Back Face (Left Page After Flip) */}
                        <div
                          onClick={() => {
                            if (isBackTop) handlePrev();
                          }}
                          style={{
                            transform: 'rotateY(180deg)',
                            backfaceVisibility: 'hidden',
                            WebkitBackfaceVisibility: 'hidden',
                            pointerEvents: isBackTop ? 'auto' : 'none',
                          }}
                          className="absolute inset-0 overflow-hidden rounded-l-xl bg-white text-[#0A0A0A] border border-slate-200 shadow-[inset_-16px_0_24px_-14px_rgba(15,23,42,0.16)] flex flex-col justify-between p-7 cursor-pointer"
                        >
                          {sheet.backKind === 'index' ? (
                            <>
                              <div className="flex items-center justify-between border-b border-slate-100 pb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                                <span className="text-[#0284C7]">← Close Cover</span>
                                <span>Book Index</span>
                              </div>

                              <div className="my-auto space-y-3 py-1">
                                <div>
                                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#0284C7]">
                                    Interactive Table of Contents
                                  </p>
                                  <h3 className="font-display font-bold text-xl text-[#0A0A0A]">
                                    Choose a Chapter
                                  </h3>
                                </div>

                                <div className="grid grid-cols-2 gap-2.5">
                                  {MOBILE_INDEX_ENTRIES.map((entry) => {
                                    const isActiveEntry = activeIndexKey === entry.key;
                                    return (
                                      <motion.button
                                        key={entry.key}
                                        type="button"
                                        whileTap={{ scale: 0.97 }}
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          handleOpenIndexCategory(entry.key);
                                        }}
                                        className={`flex flex-col justify-between rounded-xl border p-2.5 text-left transition-colors cursor-pointer ${
                                          isActiveEntry
                                            ? 'border-[#0284C7] bg-sky-50/75'
                                            : 'border-slate-200 bg-slate-50/70 hover:border-[#0A0A0A] hover:bg-white'
                                        }`}
                                      >
                                        <div className="flex items-center justify-between gap-1">
                                          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-white border border-slate-200/80 shadow-2xs">
                                            <IndexIcon type={entry.icon} />
                                          </span>
                                          <span className="text-[10px] font-medium text-slate-400 tabular-nums">
                                            {entry.countLabel}
                                          </span>
                                        </div>
                                        <div className="mt-1.5">
                                          <p className="font-display font-bold text-xs text-[#0A0A0A]">
                                            {entry.label}
                                          </p>
                                          <p className="text-[10px] text-slate-500 line-clamp-1">
                                            {entry.subtitle}
                                          </p>
                                        </div>
                                      </motion.button>
                                    );
                                  })}
                                </div>
                              </div>

                              <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-[11px] text-slate-400">
                                <span className="tabular-nums font-medium text-slate-500">Page 1</span>
                                <span>Eclipz Lookbook</span>
                              </div>
                            </>
                          ) : sheet.backKind === 'closing' ? (
                            <>
                              <div className="flex items-center justify-between border-b border-slate-100 pb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                                <span className="text-[#0284C7]">← Turn Back</span>
                                <span>Closing Note</span>
                              </div>
                              <div className="my-auto text-center space-y-3 px-6">
                                <Sparkles className="mx-auto h-7 w-7 text-[#0284C7]" />
                                <h3 className="font-display font-bold text-xl">Ready to Book?</h3>
                                <p className="text-xs leading-relaxed text-slate-600">
                                  Close the full-screen lookbook and click Book Appointment in the header to lock in your chosen treatments.
                                </p>
                              </div>
                              <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-[11px] text-slate-400">
                                <span className="tabular-nums">Page {sheet.backPageNo}</span>
                                <span>Eclipz Salon</span>
                              </div>
                            </>
                          ) : (
                            <>
                              <div className="flex items-center justify-between border-b border-slate-100 pb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                                <span className="text-[#0284C7]">← Turn Back</span>
                                <span>{chapter.chapterNo}</span>
                              </div>
                              <div className="my-auto space-y-3.5 py-2">
                                {(sheet.backServices || []).map((svc) => (
                                  <ServiceCardCompact
                                    key={svc.id}
                                    service={svc}
                                    isSelected={selectedServiceIds.includes(svc.id)}
                                    onToggle={onToggleService}
                                  />
                                ))}
                              </div>
                              <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-[11px] text-slate-400">
                                <span className="tabular-nums font-medium text-slate-500">
                                  Page {sheet.backPageNo}
                                </span>
                                <span>Eclipz Family Salon &amp; Spa</span>
                              </div>
                            </>
                          )}
                        </div>
                      </motion.div>
                    );
                  })}
                </motion.div>
              </div>
            )}
          </div>

          {/* Single-Line Bottom Navigation Controls (Zero wrapping) */}
          <div className="border-t border-white/10 bg-[#0A0A0A] px-3 sm:px-6 py-2.5 flex items-center justify-between gap-2 shrink-0">
            <button
              type="button"
              disabled={safePage === 0}
              onClick={handlePrev}
              className="inline-flex h-10 items-center gap-1 px-3.5 rounded-full border border-white/20 bg-white/5 text-xs font-semibold text-white disabled:opacity-35 cursor-pointer whitespace-nowrap shrink-0"
            >
              <ChevronLeft className="h-4 w-4 shrink-0" />
              Turn Back
            </button>

            <button
              type="button"
              onClick={onClose}
              className="text-xs font-medium text-[#38BDF8] underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0 px-2"
            >
              Done ({selectedServiceIds.length})
            </button>

            <button
              type="button"
              disabled={safePage >= totalPages - 1}
              onClick={handleNext}
              className="inline-flex h-10 items-center gap-1 px-4 rounded-full bg-white text-[#0A0A0A] text-xs font-semibold disabled:opacity-35 cursor-pointer whitespace-nowrap shrink-0"
            >
              {safePage === 0 ? 'Open Book' : 'Flip Page'}
              <ChevronRight className="h-4 w-4 shrink-0 text-[#0284C7]" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
