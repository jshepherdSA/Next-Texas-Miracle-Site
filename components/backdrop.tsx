'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'motion/react';
import { useReducedMotion } from '@/hooks/use-reduced-motion';
import { cn } from '@/lib/utils';

/*
 * Photos on this site are never cards. They bleed off the page edges and
 * dissolve into the section's own colour. Build one from two parts inside a
 * positioned, overflow-hidden box:
 *
 *   <BackdropPhoto src="…" />         fills the box and drifts on scroll
 *   <Shade side="left" … />           the section colour, melting into it
 *
 * Set the colour once on the section with `[--shade:var(--navy)]`.
 */

/** Opacity along the fade. Follows an ease curve so no edge shows. */
const FADE: [position: number, opacity: number][] = [
  [0, 1],
  [0.12, 0.96],
  [0.24, 0.86],
  [0.36, 0.71],
  [0.5, 0.5],
  [0.64, 0.29],
  [0.76, 0.14],
  [0.88, 0.04],
  [1, 0],
];

const TOWARD = {
  left: 'right',
  right: 'left',
  top: 'bottom',
  bottom: 'top',
} as const;

export function Shade({
  side,
  solid,
  clear,
  strength = 1,
  className,
}: {
  /** The edge the colour comes from. */
  side: keyof typeof TOWARD;
  /** Distance from that edge where the colour starts to thin out. */
  solid: string;
  /** Distance from that edge where the photo is fully clear. */
  clear: string;
  /** Opacity at the edge itself, 0 to 1. */
  strength?: number;
  className?: string;
}) {
  const stops = FADE.map(
    ([at, opacity]) =>
      `color-mix(in srgb, var(--shade) ${(opacity * strength * 100).toFixed(1)}%, transparent) calc(${solid} + (${clear} - ${solid}) * ${at})`,
  );
  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-0', className)}
      style={{
        backgroundImage: `linear-gradient(to ${TOWARD[side]}, ${stops.join(', ')})`,
      }}
    />
  );
}

/** A decorative photo that fills its box and drifts slower than the page. */
export function BackdropPhoto({
  src,
  sizes,
  className,
  drift = 5,
}: {
  src: string;
  sizes: string;
  /** Use object-position here to keep the subject in the crop. */
  className?: string;
  /** How far the photo travels each way, in percent of its height. */
  drift?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [`${-drift}%`, `${drift}%`]);

  return (
    <div ref={ref} aria-hidden="true" className="absolute inset-0">
      <motion.div
        className="absolute inset-x-0"
        style={{
          top: `${-drift}%`,
          bottom: `${-drift}%`,
          y: reduce ? undefined : y,
        }}
      >
        <Image
          src={src}
          alt=""
          fill
          sizes={sizes}
          className={cn('object-cover', className)}
        />
      </motion.div>
    </div>
  );
}

/** How a photo sits behind a section. */
export type Framing = {
  src: string;
  /** Left edge of the photo on desktop. Keep it under the solid colour. */
  from?: string;
  /**
   * Moves the photo up to bring a lower part into view, as a share of its height.
   * The gap this leaves at the foot is always under the solid colour.
   */
  lift?: string;
  /** Which part of the photo to keep in view, on phones and on desktop. */
  focus: { phone: string; desktop: string };
  /** On desktop: how far the solid colour reaches, and where the photo is clear. */
  solid: string;
  clear: string;
  /** The same two distances on small laptops, where there is less room. */
  tight?: { solid: string; clear: string };
  mirror?: boolean;
};

/**
 * A photo pinned behind a section on desktop, with the section colour melting in
 * from the left. Its parent must not clip overflow, or it can't stick. On phones
 * it is simply the top of the section.
 */
export function PinnedPhoto({
  src,
  from = '0%',
  lift = '0%',
  focus,
  solid,
  clear,
  tight = { solid, clear },
  mirror,
}: Framing) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  const place = {
    '--from': from,
    '--lift': lift,
    '--phone': focus.phone,
    '--desktop': focus.desktop,
  } as React.CSSProperties;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="absolute inset-x-0 top-0 h-[58svh] lg:bottom-0 lg:h-auto"
      style={place}
    >
      <div className="relative h-full overflow-hidden lg:sticky lg:top-20 lg:h-[calc(100svh-80px)] lg:motion-reduce:static">
        <motion.div
          className="absolute inset-x-0 -top-(--lift) bottom-(--lift) lg:left-(--from)"
          style={reduce ? undefined : { scale }}
        >
          <Image
            src={src}
            alt=""
            fill
            sizes="(min-width: 1024px) 100vw, 180vw"
            className={cn(
              'object-cover object-(--phone) lg:object-(--desktop)',
              mirror && '-scale-x-100',
            )}
          />
        </motion.div>
        <Shade side="left" {...tight} className="hidden lg:block xl:hidden" />
        <Shade
          side="left"
          solid={solid}
          clear={clear}
          className="hidden xl:block"
        />
        <Shade side="bottom" solid="14%" clear="70%" className="lg:hidden" />
      </div>
    </div>
  );
}
