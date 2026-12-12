import React from 'react';
import Link from 'next/link';
import { Phone, MapPin, Clock } from 'lucide-react';
import { EclipzLogo } from '@/components/EclipzLogo';
import { SALON_INFO } from '@/lib/salon-data';
import { StarRatingShimmerBadge } from '@/components/StarRatingShimmerBadge';

export function FooterSection() {
  return (
    <footer className="bg-[#0A0A0A] text-white py-14 sm:py-16 px-4 sm:px-8 lg:px-12 border-t border-white/10">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/15">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <Link href="/" aria-label="Eclipz Family Salon and Spa Home" className="inline-block">
              <EclipzLogo variant="light" showSubtitle={true} className="h-12 sm:h-14 w-auto" />
            </Link>
            <p className="text-sm text-white/75 leading-relaxed max-w-md pt-1">
              An established unisex beauty salon &amp; spa sanctuary for men and women in
              Doddathoguru, Electronic City Phase I—delivering precision hair styling, Nanoplasty,
              skin treatments, nail art, bridal makeovers, mehandi, and restorative massage.
            </p>
            <div className="pt-1">
              <StarRatingShimmerBadge
                rating="4.9"
                reviewCount="1,200+ Reviews"
                label="GOOGLE RATING"
                size="xs"
              />
            </div>
          </div>

          {/* Navigation Mirror aligned with Recommended SEO URL Structure */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-medium uppercase tracking-[0.14em] text-[#38BDF8]">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-white/85">
              <li>
                <Link href="/about" className="hover:text-[#7DD3FC] hover:underline underline-offset-4">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#7DD3FC] hover:underline underline-offset-4">
                  Salon &amp; Spa Services
                </Link>
              </li>
              <li>
                <Link href="/#reviews" className="hover:text-[#7DD3FC] hover:underline underline-offset-4">
                  Verified Client Reviews
                </Link>
              </li>
              <li>
                <Link href="/about#our-story" className="hover:text-[#7DD3FC] hover:underline underline-offset-4">
                  The Story of Eclipz
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-[#7DD3FC] hover:underline underline-offset-4">
                  Beauty Journal &amp; Tips
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="hover:text-[#7DD3FC] hover:underline underline-offset-4">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#7DD3FC] hover:underline underline-offset-4">
                  Contact &amp; Studio Location
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-medium uppercase tracking-[0.14em] text-[#38BDF8]">
              Electronic City Studio
            </h3>
            <div className="space-y-3 text-sm text-white/80">
              <p className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#38BDF8] mt-0.5" />
                <span>{SALON_INFO.addressFull}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#38BDF8]" />
                <a href={SALON_INFO.phoneHref} className="tabular-nums hover:text-[#7DD3FC] underline">
                  {SALON_INFO.phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#38BDF8]" />
                <span>{SALON_INFO.hoursSummary}</span>
              </p>
            </div>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-white/55">
          <p>© {new Date().getFullYear()} Eclipz Family Salon &amp; Spa. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/privacy-policy" className="hover:text-white underline underline-offset-4">
              Privacy Policy
            </Link>
            <span aria-hidden="true">·</span>
            <p>Doddathoguru · Electronic City Phase I · Bengaluru 560100</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
