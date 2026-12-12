'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, Scissors, X } from 'lucide-react';
import { EclipzLogo } from '@/components/EclipzLogo';

interface HeaderNavProps {
  onBookClick: () => void;
  selectedCount?: number;
}

const NAV_LINKS = [
  { id: 'about', label: 'ABOUT US', href: '#about' },
  { id: 'services', label: 'SERVICES', href: '#services' },
  { id: 'reviews', label: 'REVIEWS', href: '#reviews' },
  { id: 'story', label: 'OUR STORY', href: '#story' },
  { id: 'blog', label: 'BLOG', href: '#blog' },
  { id: 'contact', label: 'CONTACT', href: '#contact' },
];

export function HeaderNav({ onBookClick, selectedCount = 0 }: HeaderNavProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [isSnipping, setIsSnipping] = useState(false);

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
    const sections = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(
      Boolean
    ) as HTMLElement[];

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
  }, []);

  const handleBookButtonClick = () => {
    if (isSnipping) return;
    setIsSnipping(true);
    setTimeout(() => {
      setIsSnipping(false);
      onBookClick();
    }, 360);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-200 text-[#0A0A0A]'
          : 'bg-gradient-to-b from-[#071E30]/55 via-[#071E30]/18 to-transparent text-white'
      }`}
    >
      <div className="mx-auto flex h-14 sm:h-16 md:h-[72px] max-w-[1440px] items-center justify-between gap-2 sm:gap-8 px-3.5 sm:px-8 lg:px-12">
        {/* Zone 1: Slightly smaller crisp Brand Logo with clean header hierarchy */}
        <a
          href="#"
          aria-label="Eclipz Family Salon and Spa Home"
          className="shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded-md"
        >
          <EclipzLogo
            variant={scrolled ? 'dark' : 'light'}
            showSubtitle={false}
            className="h-5 sm:h-[24px] md:h-[26px] w-auto transition-transform duration-150 hover:scale-[1.02]"
          />
        </a>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 text-[11px] font-medium tracking-[0.14em]"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative whitespace-nowrap shrink-0 py-1.5 transition-colors duration-150 ${
                  scrolled
                    ? isActive
                      ? 'text-[#0A0A0A]'
                      : 'text-[#0A0A0A]/70 hover:text-[#0A0A0A]'
                    : isActive
                    ? 'text-white'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] rounded-full ${
                      scrolled ? 'bg-[#0284C7]' : 'bg-[#38BDF8]'
                    }`}
                  />
                )}
              </a>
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
              scrolled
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
                      scrolled ? 'text-[#38BDF8]' : 'text-[#0284C7]'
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
              scrolled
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
            className="lg:hidden bg-white text-[#0A0A0A] border-b border-slate-200 px-5 py-4"
          >
            <nav className="flex flex-col" aria-label="Mobile Navigation">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-3 text-sm font-medium tracking-[0.08em] border-b border-slate-200/80 last:border-b-0"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
