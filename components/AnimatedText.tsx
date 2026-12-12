'use client';

import React from 'react';
import { motion } from 'motion/react';

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

interface AnimatedLineProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export function AnimatedLineReveal({
  children,
  delay = 0,
  className = '',
}: AnimatedLineProps) {
  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block"
        initial={{ y: '100%', opacity: 0 }}
        animate={{ y: '0%', opacity: 1 }}
        transition={{ duration: 0.6, delay, ease: EASE_OUT_EXPO }}
      >
        {children}
      </motion.span>
    </span>
  );
}

interface HeroDisplayTextProps {
  text: string;
  className?: string;
}

export function HeroDisplayText({ text, className = '' }: HeroDisplayTextProps) {
  const words = text.split(' ');

  return (
    <span className={`inline-flex flex-wrap items-baseline gap-x-[0.22em] ${className}`}>
      {words.map((word, wordIdx) => (
        <span key={`${word}-${wordIdx}`} className="inline-flex overflow-hidden">
          {word.split('').map((char, charIdx) => {
            const index = wordIdx * 8 + charIdx;
            return (
              <motion.span
                key={`${char}-${charIdx}`}
                className="inline-block will-change-transform"
                initial={{ y: '105%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{
                  duration: 0.65,
                  delay: 0.08 + index * 0.024,
                  ease: EASE_OUT_EXPO,
                }}
              >
                {char}
              </motion.span>
            );
          })}
        </span>
      ))}
    </span>
  );
}

interface FadeSlideUpProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export function FadeSlideUp({
  children,
  delay = 0,
  className = '',
}: FadeSlideUpProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay, ease: EASE_OUT_EXPO }}
    >
      {children}
    </motion.div>
  );
}
