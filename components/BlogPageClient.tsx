'use client';

import React from 'react';
import { BlogSection } from '@/components/BlogSection';
import { useSelectedServices } from '@/hooks/use-selected-services';

export function BlogPageClient() {
  const { selectedServiceIds, toggleService } = useSelectedServices();

  return (
    <BlogSection
      onToggleService={toggleService}
      selectedServiceIds={selectedServiceIds}
    />
  );
}
