'use client';

import { MotionConfig } from 'motion/react';

/** Shared easing for every reveal on the site. */
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/**
 * reducedMotion="user" turns off every transform animation for visitors who
 * ask their device to reduce motion. Scroll-linked effects check
 * useReducedMotion() themselves.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ duration: 0.7, ease: EASE_OUT }}
    >
      {children}
    </MotionConfig>
  );
}
