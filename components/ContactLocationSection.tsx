'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Clock, Copy, MapPin, Phone, Send } from 'lucide-react';
import { ELECTRONIC_CITY_LANDMARKS, SALON_INFO } from '@/lib/salon-data';
import { FadeSlideUp } from '@/components/AnimatedText';
import { StarRatingShimmerBadge } from '@/components/StarRatingShimmerBadge';

const LANDMARK_APPROACH_GUIDES: Record<
  string,
  { routeNote: string; travelWindow: string; parkingNote: string }
> = {
  'infosys-gate': {
    routeNote:
      'Head west from Infosys Gate toward Doddathoguru Main Road; continue straight past Neeladri Cross to MSRK Complex above Four Points Super Market.',
    travelWindow: '6–9 min drive · Doddathoguru Corridor',
    parkingNote: 'Two-wheeler & car parking right along Four Points Super Market frontage.',
  },
  'wipro-gate': {
    routeNote:
      'Exit Wipro Gate onto Doddathoguru Main Road and follow the main commercial stretch until MSRK Complex directly above Four Points Super Market.',
    travelWindow: '4–6 min drive · Direct Doddathoguru Access',
    parkingNote: 'Easy drop-off and street-level parking beside MSRK Complex.',
  },
  'konappana-metro': {
    routeNote:
      'Take the Electronic City Phase I service road toward Doddathoguru Cross, turn toward Neeladri / Four Points Super Market.',
    travelWindow: '8–12 min drive · Metro Feeder Route',
    parkingNote: 'Quick auto-rickshaw & cab drop-off at MSRK Complex entrance.',
  },
  'neeladri-road': {
    routeNote:
      'Move south along Neeladri Road toward Doddathoguru Main Road; MSRK Complex sits visibly above Four Points Super Market.',
    travelWindow: '5–8 min drive · Via Neeladri Main Road',
    parkingNote: 'Dedicated ground-floor bay adjacent to Four Points Super Market.',
  },
};

export function ContactLocationSection() {
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [activeLandmarkId, setActiveLandmarkId] = useState<string>(
    ELECTRONIC_CITY_LANDMARKS[0].id
  );
  const [callbackName, setCallbackName] = useState('');
  const [callbackPhone, setCallbackPhone] = useState('');
  const [callbackTopic, setCallbackTopic] = useState('Salon / Hair Appointment');
  const [callbackSent, setCallbackSent] = useState(false);
  const [callbackError, setCallbackError] = useState<string | null>(null);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(SALON_INFO.addressFull);
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2000);
    } catch {
      setCopiedAddress(false);
    }
  };

  const handleCallbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCallbackError(null);

    if (!callbackName.trim() || callbackName.trim().length < 2) {
      setCallbackError('Please enter your name.');
      return;
    }
    const digits = callbackPhone.replace(/\D/g, '');
    if (digits.length < 10) {
      setCallbackError('Please enter a valid 10-digit phone number.');
      return;
    }

    setCallbackSent(true);
  };

  const activeGuide =
    LANDMARK_APPROACH_GUIDES[activeLandmarkId] ||
    LANDMARK_APPROACH_GUIDES['infosys-gate'];

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-slate-50/80 py-20 sm:py-28 px-4 sm:px-8 lg:px-12 border-t border-slate-200"
    >
      <div className="mx-auto max-w-[1440px]">
        <FadeSlideUp>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <h2
                id="contact-heading"
                className="font-display font-bold uppercase text-[#0A0A0A] tracking-[-0.03em] text-[clamp(2rem,4vw,3.5rem)] leading-[0.95]"
              >
                FIND OUR STUDIO
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                {SALON_INFO.landmarkNote} · Electronic City Phase I, Bengaluru 560100
              </p>
            </div>
            <a
              href={SALON_INFO.phoneHref}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A0A0A] tabular-nums hover:text-[#0284C7] transition-colors"
            >
              <Phone className="h-4 w-4 text-[#0284C7]" />
              {SALON_INFO.phoneDisplay}
            </a>
          </div>
        </FadeSlideUp>

        <div className="grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-2xl border border-slate-200 bg-white">
          {/* Left Address & Interactive Landmark Arrival Guide */}
          <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-200">
            <div>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#0A0A0A] tracking-tight">
                Visit Eclipz in Electronic City
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Located right above Four Points Super Market on Doddathoguru Main Road with easy
                access for Phase I families, residents, and tech-park professionals.
              </p>

              <div className="mt-4">
                <StarRatingShimmerBadge
                  rating="4.9"
                  reviewCount="1,200+ Reviews"
                  label="GOOGLE RATING"
                  size="sm"
                />
              </div>

              <dl className="mt-6 space-y-4 text-sm border-t border-slate-200 pt-6">
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 shrink-0 text-[#0284C7] mt-1" />
                  <div className="flex-1">
                    <dt className="text-xs font-medium text-slate-500">Full Studio Address</dt>
                    <dd className="mt-0.5 text-[#0A0A0A] leading-relaxed">
                      {SALON_INFO.addressFull}
                    </dd>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      onClick={handleCopyAddress}
                      className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#0A0A0A] underline underline-offset-4 decoration-[#0284C7] cursor-pointer"
                    >
                      {copiedAddress ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#0284C7]" />
                          Address Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy Address
                        </>
                      )}
                    </motion.button>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-[#0284C7] mt-1" />
                  <div>
                    <dt className="text-xs font-medium text-slate-500">
                      Appointments &amp; Inquiries
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={SALON_INFO.phoneHref}
                        className="font-semibold text-base text-[#0A0A0A] tabular-nums hover:underline"
                      >
                        {SALON_INFO.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="h-4 w-4 shrink-0 text-[#0284C7] mt-1" />
                  <div>
                    <dt className="text-xs font-medium text-slate-500">Studio Hours</dt>
                    <dd className="mt-0.5 text-[#0A0A0A]">{SALON_INFO.hoursSummary}</dd>
                  </div>
                </div>
              </dl>

              {/* Interactive Landmark Arrival Selector */}
              <div className="mt-6 pt-6 border-t border-slate-200">
                <p className="text-xs font-medium text-[#0A0A0A] mb-3">
                  Interactive Arrival Guide From Nearby Landmarks
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {ELECTRONIC_CITY_LANDMARKS.map((lm) => {
                    const active = activeLandmarkId === lm.id;
                    return (
                      <button
                        key={lm.id}
                        type="button"
                        onClick={() => setActiveLandmarkId(lm.id)}
                        className={`relative px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                          active
                            ? 'text-white'
                            : 'bg-slate-50 text-slate-700 border border-slate-200 hover:border-[#0A0A0A]'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="landmark-guide-tab"
                            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                            className="absolute inset-0 rounded-lg bg-[#0A0A0A]"
                          />
                        )}
                        <span className="relative z-10">{lm.label}</span>
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeLandmarkId}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    className="mt-3 rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2 text-xs"
                  >
                    <p className="font-semibold text-[#0A0A0A] tabular-nums">
                      {activeGuide.travelWindow}
                    </p>
                    <p className="text-slate-600 leading-relaxed">{activeGuide.routeNote}</p>
                    <p className="text-slate-500">{activeGuide.parkingNote}</p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="mt-7 pt-5 border-t border-slate-200 flex flex-wrap gap-3">
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href={SALON_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0A0A0A] text-white text-xs font-medium hover:bg-[#18181B] transition-colors tabular-nums"
              >
                <Phone className="h-3.5 w-3.5 text-[#38BDF8]" />
                Call {SALON_INFO.phoneDisplay}
              </motion.a>
            </div>
          </div>

          {/* Right Editorial Studio Preview & Quick Callback Request */}
          <div className="lg:col-span-6 flex flex-col justify-between bg-slate-50/50">
            <div className="p-4 sm:p-6 pb-0">
              <div className="group relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-slate-200">
                <Image
                  src="/images/eclipz-salon-interior-reception-doddathoguru.webp"
                  alt="Panoramic interior reception, styling stations, and wash lounge inside Eclipz Family Salon and Spa above Four Points Super Market in Doddathoguru, Electronic City"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  referrerPolicy="no-referrer"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div aria-hidden="true" className="film-grain-overlay absolute inset-0" />
              </div>
            </div>

            <div className="p-6 sm:p-8 lg:p-10">
              <h3 className="font-display font-bold text-xl text-[#0A0A0A]">
                Request a Quick Studio Callback
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Planning Nanoplasty, bridal services, mehandi, or a family spa session? Leave your
                number and our front desk will call you right back.
              </p>

              <AnimatePresence mode="wait">
                {callbackSent ? (
                  <motion.div
                    key="sent"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="mt-5 rounded-xl border border-slate-200 bg-white p-5"
                  >
                    <p className="text-sm font-semibold text-[#0A0A0A]">
                      Callback request noted for {callbackName}
                    </p>
                    <p className="mt-1 text-xs text-slate-600">
                      Our team will reach out on{' '}
                      <span className="font-medium tabular-nums">{callbackPhone}</span> regarding{' '}
                      {callbackTopic}. You can also call us directly at{' '}
                      <a
                        href={SALON_INFO.phoneHref}
                        className="underline font-medium tabular-nums text-[#0284C7]"
                      >
                        {SALON_INFO.phoneDisplay}
                      </a>
                      .
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setCallbackSent(false);
                        setCallbackName('');
                        setCallbackPhone('');
                      }}
                      className="mt-3 text-xs font-medium underline cursor-pointer"
                    >
                      Send another inquiry
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleCallbackSubmit}
                    className="mt-5 space-y-3"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        value={callbackName}
                        onChange={(e) => setCallbackName(e.target.value)}
                        placeholder="Your Name"
                        aria-label="Your Name"
                        className="h-11 px-3.5 rounded-lg bg-white border border-slate-200 text-sm focus:outline-none focus:border-[#0284C7]"
                      />
                      <input
                        type="tel"
                        value={callbackPhone}
                        onChange={(e) => setCallbackPhone(e.target.value)}
                        placeholder="Mobile Number"
                        aria-label="Mobile Number"
                        className="h-11 px-3.5 rounded-lg bg-white border border-slate-200 text-sm tabular-nums focus:outline-none focus:border-[#0284C7]"
                      />
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <select
                        value={callbackTopic}
                        onChange={(e) => setCallbackTopic(e.target.value)}
                        aria-label="Inquiry Topic"
                        className="h-11 flex-1 px-3.5 rounded-lg bg-white border border-slate-200 text-sm focus:outline-none focus:border-[#0284C7]"
                      >
                        <option value="Salon / Hair Appointment">Salon / Hair Appointment</option>
                        <option value="Nanoplasty, Hair Botox & Smoothing">
                          Nanoplasty, Hair Botox &amp; Smoothing
                        </option>
                        <option value="Skin Care & Facials">Skin Care &amp; Facials</option>
                        <option value="Bridal Services & Mehandi">
                          Bridal Services &amp; Mehandi
                        </option>
                        <option value="Spa & Massage Packages">Spa &amp; Massage Packages</option>
                        <option value="Nails, Waxing & Eyelashes">
                          Nails, Waxing &amp; Eyelashes
                        </option>
                      </select>
                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="inline-flex h-11 items-center justify-center gap-2 px-5 rounded-lg bg-[#0A0A0A] text-white text-xs font-medium hover:bg-[#18181B] transition-colors cursor-pointer shrink-0"
                      >
                        <Send className="h-3.5 w-3.5 text-[#38BDF8]" />
                        Request Callback
                      </motion.button>
                    </div>
                    {callbackError && (
                      <p role="alert" className="text-xs text-red-700">
                        {callbackError}
                      </p>
                    )}
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
