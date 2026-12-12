'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  BookOpen,
  Flower2,
  Scissors,
  Sparkles,
} from 'lucide-react';
import {
  SALON_SERVICES,
  SERVICE_PILLARS,
  type ClientAudience,
  type SalonService,
  type ServiceCategory,
} from '@/lib/salon-data';
import { useIsMobile } from '@/hooks/use-mobile';
import {
  DesktopBook3D,
  MobileFullPageBook3D,
  type BookIndexKey,
  type ChapterMeta,
} from '@/components/SalonBook3D';
import { EclipzLogo } from '@/components/EclipzLogo';

interface ServicesSectionProps {
  onToggleServiceForBooking: (service: SalonService) => void;
  selectedServiceIds: string[];
}

const PILLAR_ICONS = {
  'skin-care': Sparkles,
  'body-rituals': Flower2,
  'hair-treatments': Scissors,
} as const;

const INDEX_FILTER_IDS: Record<Exclude<BookIndexKey, 'all' | 'skin-care' | 'hair-treatments'>, string[]> = {
  women: [
    'eyebrow-beautification',
    'eyelashes',
    'eyelash-extensions',
    'hair-extensions',
    'brazilian-waxing',
    'acrylic-nails',
    'make-up',
    'haircut',
    'hairstyling',
    'facials',
    'manicure',
    'pedicure',
  ],
  men: [
    'shaving',
    'haircut',
    'blow-dry',
    'shampoo-conditioning',
    'facials',
    'acne-treatments',
    'tanning',
    'massage',
    'pedicure',
  ],
  'spa-massage': [
    'spa-services',
    'massage',
    'shampoo-conditioning',
    'pedicure',
    'manicure',
    'tanning',
  ],
  'nails-waxing': [
    'acrylic-nails',
    'manicure',
    'pedicure',
    'waxing',
    'body-waxing',
    'brazilian-waxing',
  ],
  'bridal-mehandi': [
    'bridal-services',
    'mehandi',
    'wedding-event-preparation',
    'make-up',
    'make-up-services',
    'eyelash-extensions',
  ],
};

const INDEX_CHAPTER_META: Partial<Record<BookIndexKey, ChapterMeta>> = {
  women: {
    chapterNo: 'Women',
    title: 'Women’s Hair, Skin, Nails & Make-Up',
    subtitle: 'Tailored styling, facials, lashes, acrylic nails, and beauty care.',
    coverImage: '/images/eclipz-skincare-facial-treatment.jpg',
    coverAlt: 'Women hair, skin, nails, and make-up at Eclipz Family Salon & Spa',
  },
  men: {
    chapterNo: 'Men',
    title: 'Men’s Haircuts, Shaving & Grooming',
    subtitle: 'Precision cuts, beard sculpting, hot-towel shaves, de-tan facials, and massage.',
    coverImage: '/images/eclipz-salon-styling-chairs-electronic-city.webp',
    coverAlt: 'Men haircuts, shaving, and grooming stations at Eclipz Electronic City',
  },
  'spa-massage': {
    chapterNo: 'Spa & Massage',
    title: 'Spa Suites & Deep-Tissue Massage',
    subtitle: 'Relaxing aromatherapy, Abhyanga head/body massage, and botanical foot rituals.',
    coverImage: '/images/eclipz-spa-bridal-suite-doddathoguru.webp',
    coverAlt: 'Private spa massage and bridal therapy suite at Eclipz Doddathoguru',
  },
  'nails-waxing': {
    chapterNo: 'Nails & Waxing',
    title: 'Acrylic Nails, Mani-Pedi & Rica Waxing',
    subtitle: 'Sculpted nail extensions, gel manicures, pedicures, and hygienic waxing.',
    coverImage: '/images/eclipz-pedicure-spa-wash-station.webp',
    coverAlt: 'Pedicure spa stations, acrylic nails, and Rica waxing at Eclipz Salon',
  },
  'bridal-mehandi': {
    chapterNo: 'Bridal & Mehandi',
    title: 'Bridal Studio, HD Make-Up & Mehandi',
    subtitle: 'Organic Sojat mehandi, bridal makeovers, saree draping, and event packages.',
    coverImage: '/images/eclipz-bridal-mehandi-makeup.jpg',
    coverAlt: 'Bridal HD make-up and organic mehandi studio at Eclipz',
  },
};

const CHAPTER_META: Record<ServiceCategory | 'all', ChapterMeta> = {
  all: {
    chapterNo: 'Complete Lookbook',
    title: 'Eclipz Salon & Spa Treatment Book',
    subtitle:
      'Browse 30 curated treatments across facials, precision haircuts, Nanoplasty, spa massage, acrylic nails, and organic Sojat mehandi.',
    coverImage: '/images/eclipz-salon-interior-reception-doddathoguru.webp',
    coverAlt: 'Eclipz Family Salon and Spa studio interior and treatment menu book',
  },
  'skin-care': {
    chapterNo: 'Skin Care',
    title: 'Skin Care, Brows & Lashes',
    subtitle:
      'Barrier-safe facials, acne care, sun de-tanning, organic cotton threading, and feather-light silk lash extensions.',
    coverImage: '/images/eclipz-skincare-facial-treatment.jpg',
    coverAlt: 'Skin care facial and eyebrow beautification at Eclipz Electronic City',
  },
  'hair-treatments': {
    chapterNo: 'Hair & Grooming',
    title: 'Haircuts, Nanoplasty & Grooming',
    subtitle:
      'Tailored unisex haircuts, Nanoplasty & hair botox, blow drys, extensions, and hot-towel straight-razor shaving.',
    coverImage: '/images/eclipz-hair-treatments-comb.jpg',
    coverAlt: 'Precision hair treatments, Nanoplasty, and conditioning at Eclipz',
  },
  'body-rituals': {
    chapterNo: 'Spa & Bridal',
    title: 'Spa, Nails, Waxing & Bridal',
    subtitle:
      'Deep-tissue massages, hygienic Rica waxing, sculpted acrylic nails, HD bridal make-up, and Sojat mehandi.',
    coverImage: '/images/eclipz-bridal-mehandi-makeup.jpg',
    coverAlt: 'Spa massage, acrylic nails, bridal make-up, and organic mehandi at Eclipz',
  },
  'bridal-nails': {
    chapterNo: 'Bridal & Nails',
    title: 'Bridal & Nail Artistry',
    subtitle: 'Complete wedding timelines, mehandi stains, and sculpted nail artistry.',
    coverImage: '/images/eclipz-bridal-mehandi-makeup.jpg',
    coverAlt: 'Bridal artistry and acrylic nails at Eclipz Doddathoguru',
  },
};

export function ServicesSection({
  onToggleServiceForBooking,
  selectedServiceIds,
}: ServicesSectionProps) {
  const isMobile = useIsMobile();
  const [activeCategory, setActiveCategory] = useState<ServiceCategory | 'all'>('all');
  const [audienceFilter, setAudienceFilter] = useState<ClientAudience | 'All'>('All');
  const [mobileIndexKey, setMobileIndexKey] = useState<BookIndexKey>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [desktopFlipped, setDesktopFlipped] = useState(0);
  const [mobileFlipped, setMobileFlipped] = useState(0);
  const [fullPageOpen, setFullPageOpen] = useState(false);

  const headingRef = useRef<HTMLHeadingElement>(null);

  const { scrollYProgress } = useScroll({
    target: headingRef,
    offset: ['start 95%', 'center 42%'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 22,
    mass: 0.35,
  });
  const headingY = useTransform(smoothProgress, [0, 1], [22, 0]);
  const headingScale = useTransform(smoothProgress, [0, 1], [0.95, 1]);
  const headingOpacity = useTransform(smoothProgress, [0, 1], [0.6, 1]);

  const filteredServices = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return SALON_SERVICES.filter((service) => {
      const categoryMatch =
        activeCategory === 'all' || service.category === activeCategory;
      const audienceMatch =
        audienceFilter === 'All' || service.audience === audienceFilter;
      const queryMatch =
        !query ||
        service.name.toLowerCase().includes(query) ||
        service.description.toLowerCase().includes(query);
      return categoryMatch && audienceMatch && queryMatch;
    });
  }, [activeCategory, audienceFilter, searchQuery]);

  const mobileFilteredServices = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return SALON_SERVICES.filter((service) => {
      let indexMatch = true;
      if (mobileIndexKey === 'skin-care' || mobileIndexKey === 'hair-treatments') {
        indexMatch = service.category === mobileIndexKey;
      } else if (mobileIndexKey !== 'all') {
        const allowIds = INDEX_FILTER_IDS[mobileIndexKey];
        indexMatch = allowIds ? allowIds.includes(service.id) : true;
      }

      const queryMatch =
        !query ||
        service.name.toLowerCase().includes(query) ||
        service.description.toLowerCase().includes(query);
      return indexMatch && queryMatch;
    });
  }, [mobileIndexKey, searchQuery]);

  const activeChapter = CHAPTER_META[activeCategory] || CHAPTER_META.all;
  const mobileChapter =
    INDEX_CHAPTER_META[mobileIndexKey] ||
    CHAPTER_META[mobileIndexKey === 'skin-care' || mobileIndexKey === 'hair-treatments' ? mobileIndexKey : 'all'] ||
    CHAPTER_META.all;

  const handlePillarClick = (pillarId: ServiceCategory | 'all') => {
    setActiveCategory(pillarId);
    setDesktopFlipped(1);
    if (isMobile) {
      if (pillarId === 'skin-care' || pillarId === 'hair-treatments') {
        setMobileIndexKey(pillarId);
      } else if (pillarId === 'body-rituals') {
        setMobileIndexKey('spa-massage');
      } else {
        setMobileIndexKey('all');
      }
      setMobileFlipped(2);
      setFullPageOpen(true);
    } else {
      const el = document.getElementById('service-book');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  useEffect(() => {
    if (!fullPageOpen) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setFullPageOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [fullPageOpen]);

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-slate-50/80 py-16 sm:py-24 px-4 sm:px-8 lg:px-12 border-t border-slate-200/80"
    >
      <div className="mx-auto max-w-[1440px]">
        <motion.h2
          ref={headingRef}
          id="services-heading"
          style={{ y: headingY, scale: headingScale, opacity: headingOpacity }}
          className="text-center font-display font-bold uppercase text-[#0A0A0A] tracking-[-0.03em] text-[clamp(2rem,4.5vw,3.75rem)] mb-10 sm:mb-14 will-change-transform"
        >
          OUR SERVICES
        </motion.h2>

        {/* 3 Reference Editorial Pillar Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          {SERVICE_PILLARS.map((pillar) => {
            const IconComponent =
              PILLAR_ICONS[pillar.id as keyof typeof PILLAR_ICONS] || Sparkles;
            const isActive = activeCategory === pillar.id;

            return (
              <motion.button
                key={pillar.id}
                type="button"
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.99 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => handlePillarClick(pillar.id)}
                className={`group relative aspect-[4/3] sm:aspect-square w-full overflow-hidden rounded-2xl bg-slate-200 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                  isActive ? 'ring-2 ring-[#0284C7]' : ''
                }`}
              >
                <Image
                  src={pillar.image}
                  alt={pillar.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  referrerPolicy="no-referrer"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
                <div aria-hidden="true" className="film-grain-overlay absolute inset-0" />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/85 via-[#0A0A0A]/20 to-transparent"
                />

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4 sm:p-6">
                  <div>
                    <h3 className="font-display font-bold uppercase text-white tracking-tight text-base sm:text-xl leading-tight">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-white/85 tabular-nums">
                      {pillar.countLabel}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 backdrop-blur-xs text-[#38BDF8] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  >
                    <IconComponent className="h-5 w-5" />
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* MOBILE INTERACTIVE 3D HARDCOVER LAUNCHER (Opens Full-Page 3D Flipbook for Clear Mobile View) */}
        <div
          id="service-book-mobile"
          style={{ perspective: '1200px' }}
          className="mt-10 md:hidden px-1"
        >
          <motion.div
            whileTap={{ scale: 0.98, rotateY: -6 }}
            onClick={() => {
              setSearchQuery('');
              setMobileFlipped(0);
              setFullPageOpen(true);
            }}
            style={{
              transformStyle: 'preserve-3d',
              transform: 'rotateY(-6deg) rotateX(2deg)',
            }}
            className="relative mx-auto max-w-sm rounded-r-2xl rounded-l-md bg-[#0A0A0A] text-white p-6 shadow-[8px_12px_28px_rgba(10,10,10,0.28),6px_6px_0_#e2e8f0,10px_8px_0_#cbd5e1] border border-slate-800 cursor-pointer"
          >
            {/* Left Bound Hardcover Spine Seam */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-5 rounded-l-md bg-gradient-to-r from-black via-slate-900 to-transparent border-r border-white/10"
            />

            <div className="pl-3 space-y-4">
              <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.18em] text-[#38BDF8]">
                <span>3D Lookbook</span>
                <span className="tabular-nums text-white/70">30 Treatments</span>
              </div>

              <EclipzLogo variant="light" showSubtitle={false} className="h-6 w-auto" />

              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/15">
                <Image
                  src={activeChapter.coverImage}
                  alt={activeChapter.coverAlt}
                  fill
                  sizes="88vw"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
                <div aria-hidden="true" className="film-grain-overlay absolute inset-0" />
              </div>

              <div>
                <h3 className="font-display font-bold text-xl leading-tight">
                  Salon &amp; Spa 3D Menu Book
                </h3>
                <p className="mt-1 text-xs text-white/75 leading-relaxed">
                  Tap to open our 3D hardcover treatment book full-page with swipeable pages.
                </p>
              </div>

              <div className="pt-2 border-t border-white/15 flex items-center justify-between">
                <span className="text-[11px] text-white/65 tabular-nums">
                  {selectedServiceIds.length} selected
                </span>
                <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#0A0A0A] text-xs font-semibold">
                  <BookOpen className="h-3.5 w-3.5 text-[#0284C7]" />
                  Open 3D Book
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* DESKTOP TRUE 3D HARDCOVER FLIPPING BOOK */}
        <DesktopBook3D
          services={filteredServices}
          chapter={activeChapter}
          activeCategory={activeCategory}
          audienceFilter={audienceFilter}
          searchQuery={searchQuery}
          selectedServiceIds={selectedServiceIds}
          flippedCount={desktopFlipped}
          onFlippedCountChange={setDesktopFlipped}
          onSelectCategory={setActiveCategory}
          onSelectAudience={setAudienceFilter}
          onSearchChange={setSearchQuery}
          onToggleService={onToggleServiceForBooking}
          onOpenFullPage={() => {
            setMobileFlipped(0);
            setFullPageOpen(true);
          }}
        />
      </div>

      {/* FULL-PAGE 3D FLIPPABLE BOOK MODAL (1st Page Interactive Index + Full-Screen 3D Book Pages) */}
      <MobileFullPageBook3D
        isOpen={fullPageOpen}
        services={mobileFilteredServices}
        chapter={mobileChapter}
        activeIndexKey={mobileIndexKey}
        searchQuery={searchQuery}
        selectedServiceIds={selectedServiceIds}
        flippedCount={mobileFlipped}
        onFlippedCountChange={setMobileFlipped}
        onClose={() => setFullPageOpen(false)}
        onSelectIndexKey={setMobileIndexKey}
        onSearchChange={setSearchQuery}
        onToggleService={onToggleServiceForBooking}
      />
    </section>
  );
}
