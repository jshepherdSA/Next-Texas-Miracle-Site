'use client';

import { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { useReducedMotion } from '@/hooks/use-reduced-motion';
import { BackdropPhoto, Shade } from '@/components/backdrop';
import { HornLine } from '@/components/horn-line';
import { Reveal } from '@/components/reveal';
import { intro } from '@/lib/content';

/**
 * The light counterpart to the hero: the photo bleeds off the left edge and
 * dissolves into the white page, with the words on the right.
 */
export function Intro() {
  const ref = useRef<HTMLHeadingElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.9', 'start 0.4'],
  });
  const words = intro.title.split(' ');

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative isolate overflow-hidden bg-surface [--shade:var(--surface)]"
    >
      {/*
       * On desktop the box ends just past the middle, where the words begin.
       * The photo is placed from there too, so the doctor's face stays clear of
       * the fade and her colleague stays hidden behind it at every width.
       */}
      <div className="relative aspect-[1/1] overflow-hidden sm:aspect-[16/10] lg:absolute lg:inset-y-0 lg:left-0 lg:aspect-auto lg:w-[calc(50vw+60px)]">
        <BackdropPhoto
          src="/images/doctor-with-tablet.jpg"
          sizes="(min-width: 1024px) 105vw, 190vw"
          drift={2.5}
          className="object-[36%_50%] lg:object-[min(0px,calc(50vw-990px))_50%]"
        />
        <Shade side="bottom" solid="0%" clear="42%" className="lg:hidden" />
        <Shade
          side="right"
          solid="24px"
          clear="180px"
          className="hidden lg:block"
        />
      </div>

      <div className="container-page relative pt-2 pb-16 lg:grid lg:grid-cols-2 lg:py-24">
        <div className="lg:col-start-2 lg:pl-12">
          <h2 id="about-title" ref={ref} className="text-display-lg">
            {reduce
              ? intro.title
              : words.map((word, i) => (
                  <Word
                    key={i}
                    progress={scrollYProgress}
                    range={[i / words.length, (i + 1) / words.length]}
                  >
                    {word}
                    {i < words.length - 1 ? ' ' : ''}
                  </Word>
                ))}
          </h2>

          <Reveal className="mt-8">
            <p className="font-display text-heading-sm font-bold text-ink">
              {intro.subtitle}
            </p>
          </Reveal>
          <Reveal className="mt-5" delay={0.08}>
            <p className="text-body">{intro.body}</p>
          </Reveal>

          <HornLine className="mt-10 lg:mt-12" />
        </div>
      </div>
    </section>
  );
}

/** One headline word that sharpens from faint to full ink as the page scrolls. */
function Word({
  children,
  progress,
  range,
}: {
  children: React.ReactNode;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return <motion.span style={{ opacity }}>{children}</motion.span>;
}
