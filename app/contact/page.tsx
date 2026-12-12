import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { SiteShell } from '@/components/SiteShell';
import { ContactLocationSection } from '@/components/ContactLocationSection';
import { FaqSection } from '@/components/FaqSection';
import { SALON_INFO } from '@/lib/salon-data';

export const metadata: Metadata = {
  title: 'Contact & Studio Location | Eclipz Family Salon & Spa',
  description:
    'Visit Eclipz Family Salon & Spa at MSRK Complex, above Four Points Super Market, Doddathoguru, Electronic City Phase I. Call 096866 66677 or request a quick callback.',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: 'Contact & Studio Location | Eclipz Family Salon & Spa',
    description:
      'Directions from Infosys Gate, Wipro Gate, Neeladri Road & Konappana Agrahara Metro, daily hours (9:30 AM – 9:00 PM), parking info, and callback requests.',
    url: '/contact',
    type: 'website',
  },
};

export default function ContactPage() {
  const baseUrl = (process.env.APP_URL || 'https://eclipzsalon.in').replace(/\/+$/, '');
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact Eclipz Family Salon & Spa',
    url: `${baseUrl}/contact`,
    mainEntity: {
      '@type': 'BeautySalon',
      name: SALON_INFO.brandName,
      telephone: '+91-96866-66677',
      address: {
        '@type': 'PostalAddress',
        streetAddress:
          'MSRK Complex, 96/3, Post, above Four Points Super Market, Doddathoguru, Electronic City Phase I',
        addressLocality: 'Electronic City, Doddathoguru',
        addressRegion: 'Karnataka',
        postalCode: '560100',
        addressCountry: 'IN',
      },
    },
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
        { '@type': 'ListItem', position: 2, name: 'Contact', item: `${baseUrl}/contact` },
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
            <span className="font-medium text-[#0A0A0A]">Contact</span>
          </nav>
        </div>

        <h1 className="sr-only">
          Contact Eclipz Family Salon and Spa — Doddathoguru, Electronic City Phase I, Bengaluru
        </h1>

        <ContactLocationSection />
        <FaqSection />
      </SiteShell>
    </>
  );
}
