'use client';

import React, { useEffect, useState } from 'react';
import { HeaderNav } from '@/components/HeaderNav';
import { HeroSection } from '@/components/HeroSection';
import { SalonMarquee } from '@/components/SalonMarquee';
import { AboutSection } from '@/components/AboutSection';
import { ServicesSection } from '@/components/ServicesSection';
import { ReviewsSection } from '@/components/ReviewsSection';
import { StorySection } from '@/components/StorySection';
import { BlogSection } from '@/components/BlogSection';
import { FaqSection } from '@/components/FaqSection';
import { ContactLocationSection } from '@/components/ContactLocationSection';
import { FooterSection } from '@/components/FooterSection';
import { BookingDrawer } from '@/components/BookingDrawer';
import { useSelectedServices } from '@/hooks/use-selected-services';

export function HomeClient() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const {
    selectedServiceIds,
    toggleServiceId,
    toggleService,
    clearServices,
  } = useSelectedServices();

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    const navEntries = window.performance.getEntriesByType(
      'navigation'
    ) as PerformanceNavigationTiming[];
    const isReload = navEntries[0]?.type === 'reload';
    const hash = window.location.hash;

    if (!isReload && (hash === '#reviews' || hash === '#faq')) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        const timer = window.setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
        return () => window.clearTimeout(timer);
      }
    }

    if (hash) {
      window.history.replaceState(
        null,
        '',
        window.location.pathname + window.location.search
      );
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    const rafId = window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    });
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  return (
    <>
      <HeaderNav
        onBookClick={() => setBookingOpen(true)}
        selectedCount={selectedServiceIds.length}
      />

      <main>
        <HeroSection />
        <SalonMarquee />
        <AboutSection />
        <ServicesSection
          onToggleServiceForBooking={toggleService}
          selectedServiceIds={selectedServiceIds}
        />
        <ReviewsSection />
        <StorySection />
        <BlogSection
          onToggleService={toggleService}
          selectedServiceIds={selectedServiceIds}
        />
        <FaqSection />
        <ContactLocationSection />
      </main>

      <FooterSection />

      <BookingDrawer
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        selectedServiceIds={selectedServiceIds}
        onToggleServiceId={toggleServiceId}
        onClearServices={clearServices}
      />
    </>
  );
}
