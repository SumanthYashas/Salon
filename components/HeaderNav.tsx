'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, Scissors, X } from 'lucide-react';
import { EclipzLogo } from '@/components/EclipzLogo';

interface HeaderNavProps {
  onBookClick: () => void;
  selectedCount?: number;
  forceSolid?: boolean;
}

const NAV_LINKS = [
  { id: 'about', label: 'ABOUT US', href: '/about', homeAnchor: null },
  { id: 'services', label: 'SERVICES', href: '/services', homeAnchor: null },
  { id: 'reviews', label: 'REVIEWS', href: '/#reviews', homeAnchor: 'reviews' },
  { id: 'story', label: 'OUR STORY', href: '/about#our-story', homeAnchor: null },
  { id: 'blog', label: 'BLOG', href: '/blog', homeAnchor: null },
  { id: 'faq', label: 'FAQ', href: '/#faq', homeAnchor: 'faq' },
  { id: 'contact', label: 'CONTACT', href: '/contact', homeAnchor: null },
] as const;

export function HeaderNav({
  onBookClick,
  selectedCount = 0,
  forceSolid = false,
}: HeaderNavProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [isSnipping, setIsSnipping] = useState(false);

  const isHome = pathname === '/';
  const useSolidTheme = forceSolid || !isHome || scrolled;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      if (window.scrollY < 260) {
        setActiveSection('');
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return;

    const observedIds = ['about', 'services', 'reviews', 'story', 'blog', 'faq', 'contact'];
    const sections = observedIds
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [isHome]);

  const handleBookButtonClick = () => {
    if (isSnipping) return;
    setIsSnipping(true);
    setTimeout(() => {
      setIsSnipping(false);
      onBookClick();
    }, 360);
  };

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    item: (typeof NAV_LINKS)[number]
  ) => {
    if (isHome && item.homeAnchor) {
      const target = document.getElementById(item.homeAnchor);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
    setMobileMenuOpen(false);
  };

  const isLinkActive = (item: (typeof NAV_LINKS)[number]) => {
    if (!isHome) {
      if (item.href === '/blog' && pathname.startsWith('/blog')) return true;
      return pathname === item.href;
    }
    return activeSection === item.id;
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        useSolidTheme
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-200 text-[#0A0A0A]'
          : 'bg-gradient-to-b from-[#071E30]/55 via-[#071E30]/18 to-transparent text-white'
      }`}
    >
      <div className="mx-auto flex h-14 sm:h-16 md:h-[72px] max-w-[1440px] items-center justify-between gap-2 sm:gap-6 px-3.5 sm:px-8 lg:px-12">
        {/* Zone 1: Crisp Brand Logo */}
        <Link
          href="/"
          onClick={(e) => {
            if (isHome) {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          aria-label="Eclipz Family Salon and Spa Home"
          className="shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded-md"
        >
          <EclipzLogo
            variant={useSolidTheme ? 'dark' : 'light'}
            showSubtitle={false}
            className="h-5 sm:h-[24px] md:h-[26px] w-auto transition-transform duration-150 hover:scale-[1.02]"
          />
        </Link>

        {/* Zone 2: Clean Single-Line Nav Links mapped to Recommended SEO Structure */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-6 text-[11px] font-medium tracking-[0.14em]"
        >
          {NAV_LINKS.map((item) => {
            const active = isLinkActive(item);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item)}
                className={`relative whitespace-nowrap shrink-0 py-1.5 transition-colors duration-150 ${
                  useSolidTheme
                    ? active
                      ? 'text-[#0A0A0A]'
                      : 'text-[#0A0A0A]/70 hover:text-[#0A0A0A]'
                    : active
                    ? 'text-white'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] rounded-full ${
                      useSolidTheme ? 'bg-[#0284C7]' : 'bg-[#38BDF8]'
                    }`}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: THE ONLY Book an Appointment button — small sleek oval pill with internal scissors animation */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <motion.button
            type="button"
            onClick={handleBookButtonClick}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className={`group relative overflow-hidden inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 px-3.5 py-1.5 sm:px-4 sm:py-1.5 text-[11px] font-semibold tracking-wide rounded-full transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
              useSolidTheme
                ? 'bg-[#0A0A0A] text-white border border-[#0A0A0A] hover:bg-[#18181B]'
                : 'bg-white text-[#0A0A0A] border border-white/95 hover:bg-[#F0F9FF]'
            }`}
          >
            <AnimatePresence mode="wait" initial={false}>
              {isSnipping ? (
                <motion.span
                  key="snipping"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.1 }}
                  className="inline-flex items-center gap-1.5"
                >
                  <motion.span
                    aria-hidden="true"
                    initial={{ x: -5, rotate: -25 }}
                    animate={{
                      x: [0, 8, 16],
                      rotate: [-28, 14, -26, 10, 0],
                      scale: [1, 1.15, 1],
                    }}
                    transition={{ duration: 0.34, ease: 'easeInOut' }}
                    className="inline-flex text-[#0284C7]"
                  >
                    <Scissors className="h-3.5 w-3.5" />
                  </motion.span>
                  <span>Booking...</span>
                </motion.span>
              ) : (
                <motion.span
                  key="idle"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.1 }}
                  className="inline-flex items-center gap-1.5"
                >
                  <Scissors
                    aria-hidden="true"
                    className={`h-3 w-3 transition-transform duration-200 group-hover:rotate-[-16deg] ${
                      useSolidTheme ? 'text-[#38BDF8]' : 'text-[#0284C7]'
                    }`}
                  />
                  <span>
                    {selectedCount > 0
                      ? `Book Appointment (${selectedCount})`
                      : 'Book Appointment'}
                  </span>
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className={`lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-full transition-colors cursor-pointer ${
              useSolidTheme
                ? 'text-[#0A0A0A] hover:bg-slate-100'
                : 'text-white hover:bg-white/15'
            }`}
          >
            {mobileMenuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden bg-white text-[#0A0A0A] border-b border-slate-200 px-5 py-4 shadow-lg"
          >
            <nav className="flex flex-col" aria-label="Mobile Navigation">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 text-sm font-medium tracking-[0.08em] border-b border-slate-200/80"
              >
                HOME
              </Link>
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item)}
                  className="py-3 text-sm font-medium tracking-[0.08em] border-b border-slate-200/80 last:border-b-0"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
