import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { SiteShell } from '@/components/SiteShell';
import { ServicesPageClient } from '@/components/ServicesPageClient';
import { SALON_SERVICES } from '@/lib/salon-data';

export const metadata: Metadata = {
  title: 'Salon & Spa Services Menu | Eclipz Electronic City',
  description:
    'Explore 30 unisex salon and spa treatments at Eclipz Electronic City Phase I: haircuts, Nanoplasty, hair botox, facials, waxing, acrylic nails, bridal makeup & mehandi.',
  alternates: {
    canonical: '/services',
  },
  openGraph: {
    title: 'Salon & Spa Services Menu | Eclipz Electronic City',
    description:
      'Browse interactive 3D service pages, transparent pricing, and durations for haircuts, skin care, spa massage, nails, and bridal artistry.',
    url: '/services',
    type: 'website',
  },
};

export default function ServicesPage() {
  const baseUrl = (process.env.APP_URL || 'https://eclipzsalon.in').replace(/\/+$/, '');
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Eclipz Family Salon & Spa Treatment Menu',
    url: `${baseUrl}/services`,
    mainEntity: {
      '@type': 'OfferCatalog',
      name: 'Salon & Spa Treatments',
      itemListElement: SALON_SERVICES.map((service) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: service.name,
          description: service.description,
        },
      })),
    },
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
        { '@type': 'ListItem', position: 2, name: 'Services', item: `${baseUrl}/services` },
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
        <div className="bg-white border-b border-slate-200 px-4 sm:px-8 lg:px-12 py-4">
          <nav aria-label="Breadcrumb" className="mx-auto max-w-[1440px] flex items-center gap-2 text-xs text-slate-500">
            <Link href="/" className="hover:text-[#0A0A0A] transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            <span className="font-medium text-[#0A0A0A]">Services</span>
          </nav>
        </div>

        <h1 className="sr-only">
          Eclipz Family Salon and Spa Services Menu in Doddathoguru, Electronic City Phase I
        </h1>

        <ServicesPageClient />
      </SiteShell>
    </>
  );
}
