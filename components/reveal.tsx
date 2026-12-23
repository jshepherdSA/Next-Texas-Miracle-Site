'use client';

import { motion } from 'motion/react';
import { EASE_OUT } from '@/components/motion-provider';

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  /** Seconds to wait after entering view. */
  delay?: number;
  as?: 'div' | 'li' | 'p';
};

/** Rises 24px and fades in, once, when it scrolls into view. */
export function Reveal({
  children,
  className,
  delay = 0,
  as = 'div',
}: RevealProps) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.7, ease: EASE_OUT, delay }}
    >
      {children}
    </Tag>
  );
}
