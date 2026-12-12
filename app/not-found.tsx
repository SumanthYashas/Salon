import Link from 'next/link';
import { ArrowLeft, PhoneCall, Sparkles } from 'lucide-react';
import { SiteShell } from '@/components/SiteShell';
import { SALON_INFO } from '@/lib/salon-data';

export default function NotFoundPage() {
  return (
    <SiteShell>
      <section className="bg-white py-24 sm:py-32 px-4 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#0284C7]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Page Not Found · 404
          </p>
          <h1 className="mt-3 font-display font-bold text-[#0A0A0A] tracking-[-0.03em] text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.02]">
            Let&apos;s Guide You Back to the Salon
          </h1>
          <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
            The page you&apos;re looking for may have moved. Explore our interactive treatment
            lookbook, beauty guides, or contact our Doddathoguru studio directly.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full bg-[#0A0A0A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#18181B] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
              Back to Home
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-xs font-semibold text-[#0A0A0A] hover:border-[#0A0A0A] transition-colors"
            >
              Explore Services
            </Link>
            <a
              href={SALON_INFO.phoneHref}
              className="inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/60 bg-[#38BDF8]/10 px-5 py-2.5 text-xs font-semibold text-[#0284C7] hover:bg-[#38BDF8]/20 transition-colors"
            >
              <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
              Call {SALON_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
