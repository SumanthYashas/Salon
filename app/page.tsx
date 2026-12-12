import React from 'react';
import { HomeClient } from '@/components/HomeClient';
import { SeoStructuredData } from '@/components/SeoStructuredData';

export default function HomePage() {
  return (
    <>
      <SeoStructuredData />
      <HomeClient />
    </>
  );
}
