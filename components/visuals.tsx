'use client';

import { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { useReducedMotion } from '@/hooks/use-reduced-motion';
import {
  BriefcaseIcon,
  FlaskIcon,
  HandHeartIcon,
  PillIcon,
  StorefrontIcon,
} from '@phosphor-icons/react/dist/ssr';
import type { Icon } from '@phosphor-icons/react';
import type { Graphic } from '@/lib/content';
import { cn } from '@/lib/utils';

/**
 * The green animations, built from the logo's two round ends and the bar that
 * joins them. They sit straight on the page and are decorative: each restates
 * something the section already says, so screen readers skip them.
 *
 * `wide` runs across the whole section on desktop; otherwise it fits a column.
 */
export function IssueGraphic({
  kind,
  wide = false,
}: {
  kind: Graphic;
  wide?: boolean;
}) {
  if (kind === 'climb') return <Climb />;
  if (kind === 'path') {
    return <DiscoveryPath from={FlaskIcon} to={StorefrontIcon} wide={wide} />;
  }
  return (
    <DiscoveryPath from={PillIcon} to={HandHeartIcon} wide={wide} barriers />
  );
}

/**
 * One line, from the centre of the first circle to the centre of the last. The
 * box has the same proportions as the graphic, so nothing is stretched.
 */
type Line = {
  box: string;
  d: string;
  weight: number;
  /** How far along its length the line meets the last circle. */
  touch: number;
};

const PATH: { narrow: Line; wide: Line } = {
  narrow: {
    box: '0 0 300 100',
    d: 'M33 56.25 C 73.95 95, 109.05 95, 150 50 S 226.05 5, 267 43.75',
    weight: 18.9,
    touch: 0.88,
  },
  wide: {
    box: '0 0 700 100',
    d: 'M32.9 56.25 C 88.4 93.75, 151.8 93.75, 219.2 52.5 S 338.1 10, 405.5 48.75 S 524.4 91.25, 579.9 61.25 S 643.3 36.25, 667.1 43.75',
    weight: 18.9,
    touch: 0.95,
  },
};

const CLIMB: { narrow: Line; wide: Line } = {
  narrow: {
    box: '0 0 230 100',
    d: 'M20.7 76 C 45.7 80, 63.9 88.75, 88.8 70 S 134.3 16.25, 161.5 28.75 S 191 32.5, 203.7 26',
    weight: 12.9,
    touch: 0.87,
  },
  wide: {
    box: '0 0 600 100',
    d: 'M24 76 C 85.4 77.5, 133.1 87.5, 197.8 72.5 S 317.2 25, 385.3 33.75 S 501.2 36.25, 569.5 26',
    weight: 15,
    touch: 0.945,
  },
};

/** When, in that scroll, a line reaches its last circle. */
const TOUCH = 0.87;

/** 0 to 1 as the graphic comes up the screen. Simply 1 with Reduce Motion on. */
function useDraw() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.88', 'start 0.35'],
  });
  const progress = useTransform(scrollYProgress, (v) => (reduce ? 1 : v));
  return { ref, reduce, progress };
}

/**
 * Drawn along its own length, so the tip is always round and follows the curve.
 * It starts and stops at the centres of the circles, which cover both ends.
 */
function GreenLine({
  line,
  progress,
  className,
}: {
  line: Line;
  progress: MotionValue<number>;
  className?: string;
}) {
  // Every line meets its circle at the same moment, whatever its length.
  const length = useTransform(progress, [0, TOUCH, 1], [0, line.touch, 1]);
  return (
    <svg
      viewBox={line.box}
      className={cn('absolute inset-0 size-full overflow-visible', className)}
    >
      <motion.path
        d={line.d}
        fill="none"
        stroke="var(--green)"
        strokeWidth={line.weight}
        strokeLinecap="round"
        style={{ pathLength: length }}
      />
    </svg>
  );
}

const CIRCLE = 'absolute aspect-square rounded-full';
const FACE = 'grid place-items-center rounded-full bg-green text-navy-deep';

/**
 * The circle the line is heading for. It waits pale, then lights up as the line
 * reaches it. The section colour behind it keeps it solid the whole time, so the
 * line passes out of sight behind it instead of showing through.
 */
function EndCircle({
  progress,
  className,
  children,
}: {
  progress: MotionValue<number>;
  className: string;
  children: React.ReactNode;
}) {
  const lit = [TOUCH - 0.03, TOUCH + 0.07];
  const opacity = useTransform(progress, lit, [0.35, 1]);
  const scale = useTransform(progress, lit, [0.86, 1]);
  return (
    <motion.div className={cn(CIRCLE, className)} style={{ y: '-50%', scale }}>
      <span className="absolute inset-px rounded-full bg-(--shade)" />
      <motion.span className={cn(FACE, 'absolute inset-0')} style={{ opacity }}>
        {children}
      </motion.span>
    </motion.div>
  );
}

/*
 * Two circles joined by the green line, which draws from one to the other as the
 * visitor scrolls. With `barriers`, three navy bars lift out of its way.
 */
function DiscoveryPath({
  from: From,
  to: To,
  wide,
  barriers = false,
}: {
  from: Icon;
  to: Icon;
  wide: boolean;
  barriers?: boolean;
}) {
  const { ref, reduce, progress } = useDraw();
  const size = cn('w-[22%]', wide && 'lg:w-[9.4%]');

  return (
    <div ref={ref} aria-hidden="true" className={cn(barriers && 'py-[7%]')}>
      <div className={cn('relative aspect-[3/1]', wide && 'lg:aspect-[7/1]')}>
        <GreenLine
          line={PATH.narrow}
          progress={progress}
          className={cn(wide && 'lg:hidden')}
        />
        {wide ? (
          <GreenLine
            line={PATH.wide}
            progress={progress}
            className="hidden lg:block"
          />
        ) : null}

        {/* Each bar is out of the way just before the line's round tip. */}
        {barriers && !reduce
          ? [
              { left: '34%', range: [0.04, 0.21] },
              { left: '50%', range: [0.26, 0.43] },
              { left: '66%', range: [0.48, 0.65] },
            ].map((bar, i) => (
              <Barrier
                key={bar.left}
                left={bar.left}
                progress={progress}
                range={bar.range}
                up={i % 2 === 0}
              />
            ))
          : null}

        <div
          className={cn(
            CIRCLE,
            FACE,
            size,
            'top-[56.25%] left-0 -translate-y-1/2',
          )}
        >
          <From weight="bold" className="size-[46%]" />
        </div>
        <EndCircle
          progress={progress}
          className={cn(size, 'top-[43.75%] right-0')}
        >
          <To weight="bold" className="size-[46%]" />
        </EndCircle>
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
  left: string;
  progress: MotionValue<number>;
  range: number[];
  up: boolean;
}) {
  const scaleY = useTransform(progress, range, [1, 0]);
  return (
    <motion.span
      className={cn(
        'absolute -top-[20%] h-[140%] w-[3.2%] -translate-x-1/2 rounded-full bg-navy',
        up ? 'origin-top' : 'origin-bottom',
      )}
      style={{ left, scaleY }}
    />
  );
}

/*
 * 61% above average: the green line leaves the average and climbs away from it.
 * The two circles are drawn to scale, the second with 1.61 times the area of the
 * first (1.27 times as wide).
 */
function Climb() {
  const { ref, progress } = useDraw();
  const label = 'absolute text-caption font-bold text-ink lg:text-label';

  return (
    <div ref={ref} aria-hidden="true" className="@container">
      <div className="relative aspect-[2.3/1] lg:aspect-[6/1]">
        <span className="absolute top-[76%] right-0 left-[9%] border-t-2 border-dashed border-line-strong lg:left-[4%]" />
        <p className={cn(label, 'top-[79%] right-0 lg:top-[80%]')}>
          Private sector average
        </p>

        <GreenLine
          line={CLIMB.narrow}
          progress={progress}
          className="lg:hidden"
        />
        <GreenLine
          line={CLIMB.wide}
          progress={progress}
          className="hidden lg:block"
        />

        <div
          className={cn(
            CIRCLE,
            FACE,
            'top-[76%] left-0 w-[18%] -translate-y-1/2 lg:w-[8%]',
          )}
        >
          <BriefcaseIcon weight="bold" className="size-[46%]" />
        </div>
        <EndCircle
          progress={progress}
          className="top-[26%] right-0 w-[22.8%] lg:w-[10.15%]"
        >
          <span className="font-display text-[6.6cqw] font-bold lg:text-[2.9cqw]">
            +61%
          </span>
        </EndCircle>
        <p
          className={cn(
            label,
            'top-[2%] right-[26%] lg:top-[8%] lg:right-[11.6%]',
          )}
        >
          Life sciences
        </p>
      </div>
    </div>
  );
}
