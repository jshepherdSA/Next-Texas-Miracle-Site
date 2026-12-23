'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { useReducedMotion } from '@/hooks/use-reduced-motion';
import { AnimatedMark } from '@/components/mark';
import {
  ArrowRightIcon,
  ListIcon,
  XIcon,
} from '@phosphor-icons/react/dist/ssr';
import { buttonVariants } from '@/components/ui/button';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { nav, site, takeAction } from '@/lib/content';
import { cn } from '@/lib/utils';

/** Scroll distance at which the header turns from clear to a full white bar. */
const COMPACT_AT = 48;

/** Breaks a nav label at the space nearest its middle, as in the content guide. */
function twoLines(label: string): string[] {
  const words = label.split(' ');
  if (words.length < 2) return [label];
  let best = 1;
  let bestDiff = Infinity;
  for (let i = 1; i < words.length; i++) {
    const diff = Math.abs(
      words.slice(0, i).join(' ').length - words.slice(i).join(' ').length,
    );
    if (diff < bestDiff) {
      bestDiff = diff;
      best = i;
    }
  }
  return [words.slice(0, best).join(' '), words.slice(best).join(' ')];
}

/**
 * True once the hero's wordmark has slid at least halfway under the header, or
 * on any page that has no hero wordmark. Mark it with `data-hero-wordmark`.
 */
function useWordmarkGone() {
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const wordmark = document.querySelector('[data-hero-wordmark]');
    const observer = new IntersectionObserver(
      ([entry]) => {
        setGone(
          !wordmark ||
            (entry.intersectionRatio < 0.5 &&
              entry.boundingClientRect.top < 80),
        );
      },
      { rootMargin: '-80px 0px 0px 0px', threshold: [0, 0.5, 1] },
    );
    observer.observe(wordmark ?? document.body);
    return () => observer.disconnect();
  }, []);

  return gone;
}

export function SiteHeader() {
  const wordmarkGone = useWordmarkGone();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (y) => {
    setSolid(y > COMPACT_AT);
  });

  return (
    <header
      data-theme={solid ? 'day' : 'night'}
      className={cn(
        'fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300',
        solid ? 'border-line bg-surface' : 'border-white/40 bg-transparent',
      )}
    >
      {/*
       * Three parts: the brand on the left, links dead centre, the button on the
       * right. The name and the button join as the hero's own scroll away.
       */}
      <div className="mx-auto flex w-full max-w-[1520px] items-center justify-between gap-6 px-4 py-3 md:px-12 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-6 xl:px-10">
        <HeaderLogo full={wordmarkGone} />

        <nav
          aria-label="Main"
          className="hidden items-center gap-5 lg:flex xl:gap-7"
        >
          {nav.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="border-b-[3px] border-transparent py-1 text-center text-[14px] leading-[18px] min-[1536px]:text-[15px] font-semibold text-ink no-underline transition-colors duration-200 hover:border-green"
            >
              {/* Two lines on small desktops, one line where there is room. */}
              {twoLines(item.label).map((line, i) => (
                <span
                  key={line}
                  className="block whitespace-nowrap min-[1400px]:inline"
                >
                  {i > 0 ? ' ' : ''}
                  {line}
                </span>
              ))}
            </a>
          ))}
        </nav>

        <a
          href="#take-action"
          className={cn(
            buttonVariants({ variant: 'primary' }),
            'hidden min-h-[52px] justify-self-end px-8 transition-[opacity,visibility] duration-300 lg:inline-flex',
            wordmarkGone ? 'visible opacity-100' : 'invisible opacity-0',
          )}
        >
          {takeAction.title}
        </a>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger className="flex min-h-12 cursor-pointer items-center gap-2 text-label font-bold text-ink lg:hidden">
            <ListIcon weight="bold" className="size-6" aria-hidden="true" />
            Menu
          </SheetTrigger>
          <SheetContent
            side="right"
            data-theme="night"
            className="w-full max-w-none gap-0 border-0 bg-navy p-0 text-ink-body sm:max-w-md data-[side=right]:w-full"
          >
            <div className="flex items-center justify-between px-4 py-3 md:px-12">
              <SheetTitle className="font-display text-heading-sm font-bold text-ink">
                Menu
              </SheetTitle>
              <SheetDescription className="sr-only">
                Site navigation
              </SheetDescription>
              <SheetClose className="flex min-h-12 cursor-pointer items-center gap-2 text-label font-bold text-ink">
                <XIcon weight="bold" className="size-6" aria-hidden="true" />
                Close
              </SheetClose>
            </div>
            <nav
              aria-label="Main"
              className="flex flex-1 flex-col overflow-y-auto px-4 pt-4 pb-8 md:px-12"
            >
              {nav.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-line py-4 font-display text-heading font-bold text-ink no-underline"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#take-action"
                onClick={() => setOpen(false)}
                className={cn(
                  buttonVariants({ variant: 'primary' }),
                  'mt-8 self-start',
                )}
              >
                {takeAction.title}
                <ArrowRightIcon
                  weight="bold"
                  className="size-5"
                  aria-hidden="true"
                />
              </a>
            </nav>
          </SheetContent>
        </Sheet>
      </div>

      <ScrollProgress visible={solid} />
    </header>
  );
}

/**
 * The brand in the header. Over the hero it is the icon alone, because the hero
 * shows the wordmark. Once the hero scrolls away the name slides out from
 * behind the icon and the two become the full logo, so both are always on
 * screen. The icon is placed to match the logo file exactly.
 */
function HeaderLogo({ full }: { full: boolean }) {
  return (
    <a
      href="#top"
      className={cn(
        'relative block h-12 shrink-0 justify-self-start rounded-sm md:h-14',
        // The link is only ever as wide as what can be seen.
        full ? 'w-[146px] md:w-[170px]' : 'w-[57px] md:w-[66px]',
      )}
    >
      <span className="absolute inset-y-0 left-0 block aspect-[2426/799]">
        <span className="absolute top-[1.45%] left-[-0.66%] z-10 block w-[40.07%]">
          <AnimatedMark />
        </span>
        <Image
          src="/brand/the-next-texas-miracle-name-only-navy.png"
          alt={`${site.name} home`}
          width={2426}
          height={799}
          sizes="170px"
          className={cn(
            'absolute inset-0 size-full max-w-none transition-[clip-path,translate] ease-out-brand',
            full
              ? 'translate-x-0 duration-700 [clip-path:inset(0_0_0_39.7%)]'
              : '-translate-x-2 duration-300 [clip-path:inset(0_60.3%_0_39.7%)]',
          )}
        />
      </span>
    </a>
  );
}

/**
 * Reading progress drawn as the horn line: a green bar that grows left to
 * right along the bottom of the header, with its round end leading.
 */
function ScrollProgress({ visible }: { visible: boolean }) {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });
  const nodeX = useTransform(smooth, (v) => `calc(${v * 100}vw - 50%)`);

  if (reduce) return null;

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-x-0 -bottom-[2px] h-[3px] transition-opacity duration-300',
        visible ? 'opacity-100' : 'opacity-0',
      )}
    >
      <motion.div
        className="h-full origin-left bg-green"
        style={{ scaleX: smooth }}
      />
      <motion.div
        className="absolute top-1/2 left-0 size-[9px] -translate-y-1/2 rounded-full bg-green"
        style={{ x: nodeX }}
      />
    </div>
  );
}
