'use client';

import { useRef } from 'react';
import {
  motion,
  useInView,
  useScroll,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { useReducedMotion } from '@/hooks/use-reduced-motion';
import {
  FlaskIcon,
  HandHeartIcon,
  PillIcon,
  StorefrontIcon,
} from '@phosphor-icons/react/dist/ssr';
import type { Icon } from '@phosphor-icons/react';
import { EASE_OUT } from '@/components/motion-provider';
import type { Graphic } from '@/lib/content';
import { cn } from '@/lib/utils';

/**
 * Flat, decorative visuals built from the mark's vocabulary: bars, nodes and
 * the horn line. Each restates a figure that is already on the page in text,
 * so they are hidden from screen readers. The two discovery paths sit straight
 * on the page; only the chart has a ground of its own.
 */
export function IssueVisual({ kind }: { kind: Graphic }) {
  if (kind === 'path') {
    return <PathVisual from={FlaskIcon} to={StorefrontIcon} />;
  }
  if (kind === 'access') {
    return <PathVisual from={PillIcon} to={HandHeartIcon} barriers />;
  }
  return (
    <div
      aria-hidden="true"
      className="relative aspect-[16/10] overflow-hidden rounded-md bg-surface"
    >
      <WageVisual />
    </div>
  );
}

/* 61% above the private-sector average, drawn to scale. */
function WageVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -20% 0px' });
  const grow = (delay: number) => ({
    initial: { scaleY: 0 },
    animate: inView ? { scaleY: 1 } : undefined,
    transition: { duration: 1.1, ease: EASE_OUT, delay },
  });

  return (
    <div
      ref={ref}
      className="absolute inset-0 grid grid-cols-2 gap-[6%] px-[12%] pt-[6%] pb-[5%]"
    >
      <div className="flex min-h-0 flex-col">
        <div className="relative flex-1">
          <motion.div
            className="absolute inset-x-0 bottom-0 h-[50%] origin-bottom rounded-t-sm bg-navy"
            {...grow(0)}
          />
        </div>
        <p className="mt-3 min-h-10 text-caption font-bold text-ink md:min-h-0 md:text-body-sm">
          Private sector average
        </p>
      </div>
      <div className="flex min-h-0 flex-col">
        <div className="relative flex-1">
          {/* 50% × 1.61 = 80.5% */}
          <motion.div
            className="absolute inset-x-0 bottom-0 h-[80.5%] origin-bottom rounded-t-sm bg-green"
            {...grow(0.15)}
          />
          <motion.p
            className="absolute inset-x-0 bottom-[80.5%] pb-1 font-display text-heading font-bold text-ink md:text-display-lg"
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.9 }}
          >
            +61%
          </motion.p>
        </div>
        <p className="mt-3 min-h-10 text-caption font-bold text-ink md:min-h-0 md:text-body-sm">
          Life sciences
        </p>
      </div>
    </div>
  );
}

/*
 * The discovery path: two round ends joined by the green bar, which draws
 * left to right as the visitor scrolls. With `barriers`, three navy bars
 * lift out of its way.
 */
function PathVisual({
  from: From,
  to: To,
  barriers = false,
}: {
  from: Icon;
  to: Icon;
  barriers?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.85', 'start 0.25'],
  });
  const clipPath = useTransform(
    scrollYProgress,
    (v) => `inset(-60% ${(1 - v) * 100}% -60% 0%)`,
  );
  const endOpacity = useTransform(scrollYProgress, [0.82, 1], [0.3, 1]);
  const endScale = useTransform(scrollYProgress, [0.82, 1], [0.82, 1]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn('@container', barriers && 'py-[7%]')}
    >
      <div className="relative aspect-[3/1]">
        <motion.svg
          viewBox="0 0 800 160"
          preserveAspectRatio="none"
          className="absolute inset-y-0 left-[11%] h-full w-[78%] overflow-visible"
          style={reduce ? undefined : { clipPath }}
        >
          <path
            d="M0 90 C 140 152, 260 152, 400 80 S 660 8, 800 70"
            fill="none"
            stroke="var(--green)"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            style={{ strokeWidth: '6.3cqw' }}
          />
        </motion.svg>

        {barriers && !reduce
          ? [0.34, 0.5, 0.66].map((x, i) => (
              <Barrier
                key={x}
                left={x}
                progress={scrollYProgress}
                range={[x - 0.2, x - 0.06]}
                up={i % 2 === 0}
              />
            ))
          : null}

        <div className="absolute top-[56.25%] left-0 grid aspect-square w-[22%] -translate-y-1/2 place-items-center rounded-full bg-green text-navy-deep">
          <From weight="bold" className="size-[46%]" />
        </div>
        <motion.div
          className="absolute top-[43.75%] right-0 grid aspect-square w-[22%] place-items-center rounded-full bg-green text-navy-deep"
          style={
            reduce
              ? { y: '-50%' }
              : { y: '-50%', opacity: endOpacity, scale: endScale }
          }
        >
          <To weight="bold" className="size-[46%]" />
        </motion.div>
      </div>
    </div>
  );
}

function Barrier({
  left,
  progress,
  range,
  up,
}: {
  left: number;
  progress: MotionValue<number>;
  range: [number, number];
  up: boolean;
}) {
  const scaleY = useTransform(progress, range, [1, 0]);
  return (
    <motion.span
      className={cn(
        'absolute -top-[20%] h-[140%] w-[3.2%] -translate-x-1/2 rounded-full bg-navy',
        up ? 'origin-top' : 'origin-bottom',
      )}
      style={{ left: `${left * 100}%`, scaleY }}
    />
  );
}
