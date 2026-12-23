'use client';

import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

/**
 * A divider made from the logo's green bar and its two round ends.
 * Draws left to right, once. Use once per page.
 */
export function HornLine({ className }: { className?: string }) {
  return (
    <motion.div
      aria-hidden="true"
      className={cn('relative h-16 motion-reduce:[clip-path:none]!', className)}
      initial={{ clipPath: 'inset(-20% 100% -20% 0%)' }}
      whileInView={{ clipPath: 'inset(-20% 0% -20% 0%)' }}
      viewport={{ once: true, margin: '0px 0px -15% 0px' }}
      transition={{ duration: 1.2, ease: [0.3, 0.7, 0.2, 1] }}
    >
      <svg
        viewBox="141.153 400 717.694 200"
        preserveAspectRatio="none"
        className="absolute inset-y-0 right-[9px] left-[9px] h-full w-[calc(100%-18px)] overflow-visible"
      >
        <g
          fill="none"
          stroke="var(--green)"
          strokeWidth="6"
          strokeLinecap="round"
        >
          <path
            vectorEffect="non-scaling-stroke"
            d="M141.153 484.532C162.63 526.398 210.574 553.102 257.473 549.316C348.676 541.965 390.957 451.281 501.309 449.93"
          />
          <path
            vectorEffect="non-scaling-stroke"
            d="M858.847 484.532C837.37 526.398 789.426 553.102 742.527 549.316C651.324 541.965 609.043 451.281 498.691 449.93"
          />
        </g>
      </svg>
      <i className="absolute top-[42.3%] left-0 size-[18px] -translate-y-1/2 rounded-full bg-green" />
      <i className="absolute top-[42.3%] right-0 size-[18px] -translate-y-1/2 rounded-full bg-green" />
    </motion.div>
  );
}
