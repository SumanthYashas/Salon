'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Star } from 'lucide-react';

interface StarRatingShimmerBadgeProps {
  rating?: string;
  reviewCount?: string;
  label?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  showStars?: boolean;
  clickable?: boolean;
  onClick?: () => void;
  className?: string;
}

export function StarRatingShimmerBadge({
  rating = '4.9',
  reviewCount = '1,200+',
  label = 'AVERAGE RATING',
  size = 'md',
  showStars = true,
  clickable = true,
  onClick,
  className = '',
}: StarRatingShimmerBadgeProps) {
  const handleClick = (e: React.MouseEvent) => {
    if (onClick) {
      onClick();
      return;
    }
    if (clickable) {
      const target = document.getElementById('reviews');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const sizeStyles = {
    xs: 'px-2 py-0.5 text-[10px] gap-1',
    sm: 'px-2.5 py-1 text-[11px] gap-1.5',
    md: 'px-3.5 py-1.5 text-xs gap-2',
    lg: 'px-4 py-2 text-sm gap-2.5',
  }[size];

  const starSize = {
    xs: 'h-2.5 w-2.5',
    sm: 'h-3 w-3',
    md: 'h-3.5 w-3.5',
    lg: 'h-4 w-4',
  }[size];

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      aria-label={`4.9 star rating from ${reviewCount} reviews. Click to auto scroll to client reviews.`}
      className={`group relative inline-flex items-center justify-center align-middle rounded-full border border-[#38BDF8]/65 bg-gradient-to-r from-[#F0F9FF] via-white to-[#E0F2FE] shadow-[0_0_18px_rgba(56,189,248,0.24)] overflow-hidden font-sans-body text-[#0A0A0A] select-none cursor-pointer transition-shadow hover:shadow-[0_0_24px_rgba(56,189,248,0.38)] hover:border-[#0284C7] ${sizeStyles} ${className}`}
    >
      {/* Subtle Glowing Shimmer Light Sweep (glides diagonally) */}
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -skew-x-12 bg-gradient-to-r from-transparent via-white/85 to-transparent will-change-transform"
        animate={{ x: ['-140%', '240%'] }}
        transition={{
          duration: 2.8,
          repeat: Infinity,
          repeatDelay: 1.4,
          ease: 'easeInOut',
        }}
      />

      {/* Ambient Breathing Sky-Blue Aura */}
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full bg-[#38BDF8]/10"
        animate={{ opacity: [0.35, 0.8, 0.35] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Star Icon Cluster */}
      {showStars && (
        <span className="relative z-10 flex items-center gap-0.5 text-amber-500">
          <Star
            className={`${starSize} fill-amber-400 text-amber-500 drop-shadow-[0_0_4px_rgba(251,191,36,0.6)]`}
            aria-hidden="true"
          />
        </span>
      )}

      {/* Numerical Rating */}
      <span className="relative z-10 font-bold font-display tracking-tight text-[#0A0A0A] tabular-nums">
        {rating}
      </span>

      {/* Subtle Separator */}
      <span aria-hidden="true" className="relative z-10 text-slate-300">
        ·
      </span>

      {/* Badge Label */}
      <span className="relative z-10 font-semibold uppercase tracking-[0.12em] text-[#0284C7] text-[10px] sm:text-[11px] whitespace-nowrap">
        {label}
      </span>

      {/* Review Count Sub-tag */}
      {reviewCount && (
        <span className="relative z-10 text-slate-500 font-medium text-[10px] sm:text-[11px] whitespace-nowrap hidden sm:inline">
          ({reviewCount})
        </span>
      )}
    </motion.button>
  );
}
