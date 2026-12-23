'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'motion/react';
import { useReducedMotion } from '@/hooks/use-reduced-motion';
import {
  ArrowDownIcon,
  ArrowRightIcon,
  LinkedinLogoIcon,
  XLogoIcon,
} from '@phosphor-icons/react/dist/ssr';
import { Shade } from '@/components/backdrop';
import { EASE_OUT } from '@/components/motion-provider';
import { buttonVariants } from '@/components/ui/button';
import { hero, site, takeAction } from '@/lib/content';
import { cn } from '@/lib/utils';

const socialIcons = {
  X: XLogoIcon,
  LinkedIn: LinkedinLogoIcon,
} as const;

/**
 * Full-bleed photo with dark navy melting in from the left, and the white
 * wordmark set straight on the navy. On phones the navy rises from below. It
 * grows to fill the first screen, less the title of the next section.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: EASE_OUT, delay },
  });

  return (
    <section
      id="top"
      ref={ref}
      data-theme="night"
      className="relative isolate flex flex-1 flex-col overflow-hidden bg-navy-deep text-ink-body [--shade:var(--navy-deep)]"
    >
      <div className="absolute inset-x-0 top-0 h-[72%] overflow-hidden lg:inset-y-0 lg:left-[38%] lg:h-auto">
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
              src="/images/family-checkup.jpg"
              alt=""
              fill
              preload
              fetchPriority="high"
              sizes="(min-width: 1024px) 80vw, 180vw"
              className="object-cover object-[50%_20%] lg:object-[45%_20%] xl:object-[14%_20%]"
            />
          </motion.div>
        </motion.div>
        <Shade side="bottom" solid="10%" clear="82%" className="lg:hidden" />
      </div>

      {/* The words need solid navy; the mother and daughter need none. */}
      <Shade
        side="left"
        solid="calc(var(--edge) + 420px)"
        clear="calc(var(--edge) + 650px)"
        className="hidden lg:block xl:hidden"
      />
      <Shade
        side="left"
        solid="calc(var(--edge) + 480px)"
        clear="calc(var(--edge) + 790px)"
        className="hidden xl:block"
      />
      {/* Grounds the photo, and carries the green link in the corner. */}
      <Shade
        side="bottom"
        solid="6%"
        clear="46%"
        strength={0.94}
        className="hidden lg:block"
      />
      {/* Keeps the white navigation readable over the pale wall. */}
      <Shade side="top" solid="48px" clear="230px" strength={0.92} />

      <div className="container-page relative flex flex-1 flex-col justify-end pt-[clamp(112px,23svh,176px)] pb-5 lg:justify-center lg:pt-[108px] lg:pb-9">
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
            sizes="(min-width: 1024px) 540px, 72vw"
            className="h-auto w-[min(70vw,300px)] lg:w-[clamp(320px,min(36vw,60svh),540px)]"
          />
        </motion.h1>

        <motion.p
          className="mt-4 max-w-[27em] text-[16px] leading-[25px] lg:mt-7 lg:max-w-[430px] lg:text-[19px] lg:leading-[31px] xl:max-w-[500px] xl:text-[20px]"
          {...rise(0.65)}
        >
          {hero.lead}
        </motion.p>

        <motion.div
          className="mt-5 flex items-center justify-between gap-2 lg:mt-8 lg:justify-start lg:gap-6"
          {...rise(0.8)}
        >
          <div className="flex items-center gap-1 lg:gap-6">
            <a
              href="#take-action"
              className={cn(
                buttonVariants({ variant: 'primary' }),
                'max-[389px]:px-4',
              )}
            >
              {takeAction.title}
              <ArrowRightIcon
                weight="bold"
                className="hidden size-5 sm:block"
                aria-hidden="true"
              />
            </a>
            <ul className="flex items-center lg:gap-1">
              {site.social.map((s) => {
                const Icon = socialIcons[s.name];
                return (
                  <li key={s.name}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${site.name} on ${s.name}`}
                      className="grid size-10 place-items-center rounded-full text-ink min-[390px]:size-11 transition-colors duration-200 hover:bg-green hover:text-navy-deep lg:size-12"
                    >
                      <Icon
                        weight="bold"
                        className="size-6"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
          <ContinueLink className="lg:hidden" />
        </motion.div>
      </div>

      {/* On desktop it sits in the corner, in line with the header's button. */}
      <motion.div
        className="absolute right-6 bottom-6 hidden lg:block xl:right-10"
        {...rise(1)}
      >
        <ContinueLink />
      </motion.div>
    </section>
  );
}

function ContinueLink({ className }: { className?: string }) {
  return (
    <a
      href="#about"
      className={cn(
        'inline-flex min-h-11 items-center gap-1.5 text-[16px] font-bold min-[390px]:gap-2 min-[390px]:text-[17px] text-green underline-offset-[6px] hover:underline lg:text-[19px]',
        className,
      )}
    >
      {hero.next}
      <ArrowDownIcon
        weight="bold"
        aria-hidden="true"
        className="size-5 animate-nudge lg:size-6"
      />
    </a>
  );
}
