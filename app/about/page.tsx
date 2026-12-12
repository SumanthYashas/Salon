import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { SiteShell } from '@/components/SiteShell';
import { AboutSection } from '@/components/AboutSection';
import { StorySection } from '@/components/StorySection';

export const metadata: Metadata = {
  title: 'About Us & Our Story | Eclipz Family Salon & Spa',
  description:
    'Discover Eclipz Family Salon & Spa in Doddathoguru, Electronic City Phase I. Learn our story, hygiene protocols, and specialist team for men, women, and bridal care.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About Us & Our Story | Eclipz Family Salon & Spa',
    description:
      'Meet our Doddathoguru stylists and explore Eclipz Family Salon & Spa’s story, UV sanitization standards, and unisex hair, skin, and spa studios.',
    url: '/about',
    type: 'website',
  },
};

export default function AboutPage() {
  const baseUrl = (process.env.APP_URL || 'https://eclipzsalon.in').replace(/\/+$/, '');
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'About Eclipz Family Salon & Spa',
    url: `${baseUrl}/about`,
    mainEntity: {
      '@type': 'BeautySalon',
      name: 'Eclipz Family Salon & Spa',
      telephone: '+91-96866-66677',
    },
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
        { '@type': 'ListItem', position: 2, name: 'About Us', item: `${baseUrl}/about` },
      ],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteShell>
        <div className="bg-slate-50/70 border-b border-slate-200 px-4 sm:px-8 lg:px-12 py-4">
          <nav aria-label="Breadcrumb" className="mx-auto max-w-[1440px] flex items-center gap-2 text-xs text-slate-500">
            <Link href="/" className="hover:text-[#0A0A0A] transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            <span className="font-medium text-[#0A0A0A]">About Us</span>
            <span className="mx-1 text-slate-300" aria-hidden="true">·</span>
            <a href="#our-story" className="text-[#0284C7] hover:underline">
              Jump to Our Story
            </a>
          </nav>
        </div>

        <h1 className="sr-only">
          About Eclipz Family Salon &amp; Spa and Our Story in Electronic City Phase I, Bengaluru
        </h1>

        <AboutSection />
        <StorySection sectionId="our-story" />
      </SiteShell>
    </>
  );
}
