'use client';

import React, { useState } from 'react';
import { HeaderNav } from '@/components/HeaderNav';
import { FooterSection } from '@/components/FooterSection';
import { BookingDrawer } from '@/components/BookingDrawer';
import { useSelectedServices } from '@/hooks/use-selected-services';

interface SiteShellProps {
  children: React.ReactNode;
}

export function SiteShell({ children }: SiteShellProps) {
  const [bookingOpen, setBookingOpen] = useState(false);
  const { selectedServiceIds, toggleServiceId, clearServices } = useSelectedServices();

  return (
    <>
      <HeaderNav
        onBookClick={() => setBookingOpen(true)}
        selectedCount={selectedServiceIds.length}
        forceSolid={true}
      />

      <main className="pt-14 sm:pt-16 md:pt-[72px] min-h-[70vh]">{children}</main>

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
