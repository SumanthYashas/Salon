'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { SALON_INFO } from '@/lib/salon-data';

type NavigatorWithConnection = Navigator & {
  connection?: { saveData?: boolean };
};

export function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoReadyToLoad, setVideoReadyToLoad] = useState(false);
  const [videoVisible, setVideoVisible] = useState(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const saveData =
      typeof navigator !== 'undefined' &&
      Boolean((navigator as NavigatorWithConnection).connection?.saveData);

    if (prefersReducedMotion || saveData) return;

    // Defer video buffering slightly so the sky-blue LCP hero image paints immediately at t=0
    const preloadTimer = window.setTimeout(() => {
      setVideoReadyToLoad(true);
    }, 900);

    const playTimer = window.setTimeout(() => {
      const videoEl = videoRef.current;
      if (!videoEl) return;

      const startPlay = videoEl.play();
      if (startPlay && typeof startPlay.then === 'function') {
        startPlay
          .then(() => {
            setVideoVisible(true);
          })
          .catch(() => {
            setVideoVisible(false);
          });
      } else {
        setVideoVisible(true);
      }
    }, 2600);

    return () => {
      window.clearTimeout(preloadTimer);
      window.clearTimeout(playTimer);
    };
  }, []);

  return (
    <section
      aria-label="Eclipz Family Salon and Spa Hero"
      className="relative h-[74svh] sm:h-[86svh] md:h-screen min-h-[480px] w-full overflow-hidden bg-[#0EA5E9]"
    >
      {/* Semantic SEO H1 preserved strictly for search engines and screen readers with zero visible hero text */}
      <h1 className="sr-only">
        {SALON_INFO.brandName} — Unisex Haircuts, Nanoplasty, Facials, Nails, Bridal Makeup,
        Mehandi and Spa in Doddathoguru, Electronic City Phase I, Bengaluru
      </h1>

      {/* Initial sky-blue daylight beauty photograph (high-priority LCP element) */}
      <Image
        src="/images/eclipz-hero-sunlit-beauty.jpg"
        alt="Eclipz Family Salon and Spa — Sunlit radiant skin and hair care under clear sky blue in Electronic City, Bengaluru"
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        referrerPolicy="no-referrer"
        className="object-cover object-center sm:object-[55%_22%]"
      />

      {/* Delayed salon treatment showcase reel (fades in smoothly after initial paint with zero text overlay) */}
      <video
        ref={videoRef}
        src={
          videoReadyToLoad
            ? '/videos/eclipz-family-salon-spa-electronic-city-treatments.mp4'
            : undefined
        }
        poster="/images/eclipz-hero-sunlit-beauty.jpg"
        muted
        loop
        playsInline
        preload={videoReadyToLoad ? 'auto' : 'none'}
        aria-label="Eclipz Family Salon and Spa signature beauty, nail, hair color, and facial treatments video"
        className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 ease-out ${
          videoVisible ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Subtle sky-blue atmosphere tint before video enters */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-[#0EA5E9]/10 mix-blend-color transition-opacity duration-1000 ${
          videoVisible ? 'opacity-0' : 'opacity-100'
        }`}
      />

      {/* Subtle film grain texture */}
      <div aria-hidden="true" className="film-grain-overlay absolute inset-0" />

      {/* Minimal top-edge scrim strictly for header navigation & logo legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#0A0A0A]/50 via-[#0A0A0A]/15 to-transparent"
      />
    </section>
  );
}
