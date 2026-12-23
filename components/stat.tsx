'use client';

import { useEffect, useRef } from 'react';
import { animate, motion, useInView } from 'motion/react';
import { useReducedMotion } from '@/hooks/use-reduced-motion';
import { EASE_OUT } from '@/components/motion-provider';
import type { Stat } from '@/lib/content';

function format(stat: Stat, value: number) {
  const digits = stat.decimals ?? 0;
  return value.toLocaleString('en-US', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
    useGrouping: stat.group ?? false,
  });
}

/** One big number that counts up once when it scrolls into view. */
export function StatFigure({
  stat,
  size = 'lg',
}: {
  stat: Stat;
  /** `md` fits three across a full-width row. */
  size?: 'lg' | 'md';
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  const numberRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(rowRef, { once: true, margin: '0px 0px -12% 0px' });
  const reduce = useReducedMotion();

  const finalText = format(stat, stat.value);
  const spoken = `${stat.prefix ?? ''}${finalText}${stat.suffix ?? ''}${
    stat.unit ? ` ${stat.unit}` : ''
  }`;

  useEffect(() => {
    const node = numberRef.current;
    if (!inView || reduce || !node) return;
    const controls = animate(0, stat.value, {
      duration: 1.6,
      ease: EASE_OUT,
      onUpdate: (v) => {
        node.textContent = format(stat, v);
      },
    });
    return () => {
      controls.stop();
      node.textContent = format(stat, stat.value);
    };
  }, [inView, reduce, stat]);

  return (
    <div ref={rowRef} className="relative py-8 md:py-10">
      <motion.span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px origin-left bg-line"
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : undefined}
        transition={{ duration: 0.9, ease: EASE_OUT }}
      />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.7, ease: EASE_OUT }}
      >
        <p className="flex flex-wrap items-baseline gap-x-4 font-display font-bold text-ink">
          <span className="sr-only">{spoken}</span>
          <span
            aria-hidden="true"
            className={size === 'lg' ? 'text-figure' : 'text-figure-md'}
          >
            {stat.prefix}
            <span ref={numberRef}>{finalText}</span>
            {stat.suffix}
          </span>
          {stat.unit ? (
            <span
              aria-hidden="true"
              className={size === 'lg' ? 'text-display-lg' : 'text-heading'}
            >
              {stat.unit}
            </span>
          ) : null}
        </p>
        <p className="mt-3 max-w-[26em] text-body text-ink-body">
          {stat.label}
        </p>
      </motion.div>
    </div>
  );
}
