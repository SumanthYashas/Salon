import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight, Phone, ShieldCheck } from 'lucide-react';
import { SiteShell } from '@/components/SiteShell';
import { SALON_INFO } from '@/lib/salon-data';

export const metadata: Metadata = {
  title: 'Privacy Policy | Eclipz Family Salon & Spa',
  description:
    'Read the Privacy Policy for Eclipz Family Salon & Spa in Doddathoguru, Electronic City Phase I, covering appointment requests, callback details, and client data privacy.',
  alternates: {
    canonical: '/privacy-policy',
  },
  openGraph: {
    title: 'Privacy Policy | Eclipz Family Salon & Spa',
    description:
      'Learn how Eclipz Family Salon & Spa handles appointment inquiries, WhatsApp messages, and website usage securely.',
    url: '/privacy-policy',
    type: 'website',
  },
};

export default function PrivacyPolicyPage() {
  const baseUrl = (process.env.APP_URL || 'https://eclipzsalon.in').replace(/\/+$/, '');
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Privacy Policy — Eclipz Family Salon & Spa',
    url: `${baseUrl}/privacy-policy`,
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Privacy Policy',
          item: `${baseUrl}/privacy-policy`,
        },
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
          <nav aria-label="Breadcrumb" className="mx-auto max-w-4xl flex items-center gap-2 text-xs text-slate-500">
            <Link href="/" className="hover:text-[#0A0A0A] transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            <span className="font-medium text-[#0A0A0A]">Privacy Policy</span>
          </nav>
        </div>

        <section className="bg-white py-14 sm:py-20 px-4 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-4xl space-y-8">
            <div className="space-y-3 border-b border-slate-200 pb-6">
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0284C7]">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                Client Privacy &amp; Transparency
              </div>
              <h1 className="font-display font-bold uppercase text-[#0A0A0A] tracking-[-0.03em] text-[clamp(2rem,4vw,3.1rem)] leading-tight">
                PRIVACY POLICY
              </h1>
              <p className="text-xs text-slate-500">
                Effective December 2026 · {SALON_INFO.brandName}, Doddathoguru, Electronic City
                Phase I, Bengaluru 560100
              </p>
            </div>

            <div className="space-y-6 text-sm sm:text-[15px] leading-relaxed text-slate-700">
              <section className="space-y-2">
                <h2 className="font-display font-bold text-lg text-[#0A0A0A]">
                  1. Information You Share With Us
                </h2>
                <p>
                  When you submit an appointment request, request a studio callback, or message our
                  front desk via phone or WhatsApp, you may provide your name, 10-digit mobile
                  number, preferred date and time slot, selected treatments, and stylist
                  preferences.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-display font-bold text-lg text-[#0A0A0A]">
                  2. How We Use Your Details
                </h2>
                <p>
                  Your contact information is used strictly to confirm salon and spa reservations,
                  coordinate bridal consultations or mehandi timings, share pre-visit care notes,
                  and answer questions about our services. We never sell, rent, or trade guest
                  phone numbers or personal details with third-party marketers.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-display font-bold text-lg text-[#0A0A0A]">
                  3. Browser Session Storage &amp; Essential Functionality
                </h2>
                <p>
                  This website uses lightweight browser session storage solely to remember the
                  services you select while browsing our menu book and guides before opening your
                  booking summary. No advertising trackers or third-party profiling cookies are
                  placed by this site.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-display font-bold text-lg text-[#0A0A0A]">
                  4. Client Reviews &amp; Studio Photography
                </h2>
                <p>
                  Verified client testimonials displayed on our website reflect public Google
                  reviews shared by Eclipz guests. Studio photographs highlight our salon interior,
                  pedicure lounge, shampoo stations, and private spa suites at MSRK Complex.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-display font-bold text-lg text-[#0A0A0A]">
                  5. Questions or Data Removal Requests
                </h2>
                <p>
                  If you would like to update or remove an inquiry detail, contact our reception
                  desk directly at{' '}
                  <a
                    href={SALON_INFO.phoneHref}
                    className="inline-flex items-center gap-1 font-semibold text-[#0284C7] underline tabular-nums"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    {SALON_INFO.phoneDisplay}
                  </a>{' '}
                  or visit {SALON_INFO.addressShort}.
                </p>
              </section>
            </div>
          </div>
        </section>
      </SiteShell>
    </>
  );
}
