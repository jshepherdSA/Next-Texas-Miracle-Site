'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'motion/react';
import { useReducedMotion } from '@/hooks/use-reduced-motion';
import {
  ArrowRightIcon,
  LinkedinLogoIcon,
  XLogoIcon,
} from '@phosphor-icons/react/dist/ssr';
import { Shade } from '@/components/backdrop';
import { EASE_OUT } from '@/components/motion-provider';
import { buttonVariants } from '@/components/ui/button';
import { hero, site, takeAction } from '@/lib/content';

const socialIcons = {
  X: XLogoIcon,
  LinkedIn: LinkedinLogoIcon,
} as const;

/**
 * Full-bleed photo with dark navy melting in from the left, and the white
 * wordmark set straight on the navy. On phones the navy rises from below.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);

  return (
    <section
      id="top"
      ref={ref}
      data-theme="night"
      className="relative isolate overflow-hidden bg-navy-deep text-ink-body [--shade:var(--navy-deep)] lg:flex lg:min-h-svh lg:items-center"
    >
      <div className="absolute inset-x-0 top-0 h-[64svh] overflow-hidden lg:inset-y-0 lg:left-[24%] lg:h-auto">
        <motion.div
          className="absolute inset-0"
          style={reduce ? undefined : { y: photoY }}
        >
          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1.08 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2.2, ease: EASE_OUT }}
          >
            <Image
              src="/images/hero-surgical-team.jpg"
              alt=""
              fill
              preload
              fetchPriority="high"
              sizes="(min-width: 1024px) 110vw, 150vw"
              className="object-cover object-[57%_50%] lg:object-[45%_40%]"
            />
          </motion.div>
        </motion.div>
        <Shade side="bottom" solid="16%" clear="76%" className="lg:hidden" />
      </div>

      <Shade
        side="left"
        solid="calc(var(--edge) + 400px)"
        clear="calc(var(--edge) + 1000px)"
        className="hidden lg:block"
      />
      {/* Sinks the busy foot of the photo so the faces hold the eye. */}
      <Shade
        side="bottom"
        solid="0%"
        clear="48%"
        strength={0.8}
        className="hidden lg:block"
      />
      {/* Keeps the white navigation readable over the bright top of the photo. */}
      <Shade side="top" solid="48px" clear="250px" strength={0.92} />

      <div className="container-page relative pt-[40svh] pb-14 lg:pt-32 lg:pb-20">
        <motion.h1
          data-hero-wordmark
          className="motion-reduce:[clip-path:none]!"
          initial={{ clipPath: 'inset(0% 100% 0% 0%)' }}
          animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          transition={{ duration: 1.1, ease: [0.3, 0.7, 0.2, 1], delay: 0.15 }}
        >
          <Image
            src="/brand/the-next-texas-miracle-wordmark-white.png"
            alt={hero.title}
            width={1449}
            height={785}
            preload
            sizes="(min-width: 1024px) 560px, 80vw"
            className="h-auto w-[min(80vw,340px)] lg:w-[clamp(440px,38vw,560px)]"
          />
        </motion.h1>

        <motion.p
          className="mt-6 max-w-[27em] text-body lg:mt-9 lg:text-lead"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.65 }}
        >
          {hero.lead}
        </motion.p>

        <motion.div
          className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-5 lg:mt-10"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.8 }}
        >
          <a
            href="#take-action"
            className={buttonVariants({ variant: 'primary' })}
          >
            {takeAction.title}
            <ArrowRightIcon
              weight="bold"
              className="size-5"
              aria-hidden="true"
            />
          </a>

          <ul className="flex items-center gap-1">
            {site.social.map((s) => {
              const Icon = socialIcons[s.name];
              return (
                <li key={s.name}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${site.name} on ${s.name}`}
                    className="grid size-12 place-items-center rounded-full text-ink transition-colors duration-200 hover:bg-green hover:text-navy-deep"
                  >
                    <Icon weight="bold" className="size-6" aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
