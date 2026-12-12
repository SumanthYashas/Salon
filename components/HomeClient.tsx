'use client';

import React, { useState } from 'react';
import { HeaderNav } from '@/components/HeaderNav';
import { HeroSection } from '@/components/HeroSection';
import { SalonMarquee } from '@/components/SalonMarquee';
import { AboutSection } from '@/components/AboutSection';
import { ServicesSection } from '@/components/ServicesSection';
import { ReviewsSection } from '@/components/ReviewsSection';
import { StorySection } from '@/components/StorySection';
import { BlogSection } from '@/components/BlogSection';
import { ContactLocationSection } from '@/components/ContactLocationSection';
import { FooterSection } from '@/components/FooterSection';
import { BookingDrawer } from '@/components/BookingDrawer';
import type { SalonService } from '@/lib/salon-data';

export function HomeClient() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>(['facials', 'haircut']);

  const handleOpenBooking = () => {
    setBookingOpen(true);
  };

  const handleToggleServiceForBooking = (service: SalonService) => {
    setSelectedServiceIds((prev) =>
      prev.includes(service.id)
        ? prev.filter((id) => id !== service.id)
        : [...prev, service.id]
    );
  };

  const handleToggleServiceId = (id: string) => {
    setSelectedServiceIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <>
      <HeaderNav
        onBookClick={handleOpenBooking}
        selectedCount={selectedServiceIds.length}
      />

      <main>
        <HeroSection />
        <SalonMarquee />
        <AboutSection />
        <ServicesSection
          onToggleServiceForBooking={handleToggleServiceForBooking}
          selectedServiceIds={selectedServiceIds}
        />
        <ReviewsSection />
        <StorySection />
        <BlogSection
          onToggleService={handleToggleServiceForBooking}
          selectedServiceIds={selectedServiceIds}
        />
        <ContactLocationSection />
      </main>

      <FooterSection />

      <BookingDrawer
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        selectedServiceIds={selectedServiceIds}
        onToggleServiceId={handleToggleServiceId}
        onClearServices={() => setSelectedServiceIds([])}
      />
    </>
  );
}
