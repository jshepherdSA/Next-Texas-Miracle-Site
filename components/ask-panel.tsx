'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useReducedMotion } from '@/hooks/use-reduced-motion';
import { CheckIcon } from '@phosphor-icons/react/dist/ssr';
import { EASE_OUT } from '@/components/motion-provider';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { askLabel, dropdownLabels, type Issue } from '@/lib/content';
import { cn } from '@/lib/utils';

/**
 * The legislative ask: the most prominent block in each section. A navy panel
 * that settles into place as it scrolls in, with the ask set in slab type.
 */
export function AskPanel({
  ask,
  id,
  className,
}: {
  ask: Issue['ask'];
  id: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress: enter } = useScroll({
    target: ref,
    offset: ['start end', 'start 0.55'],
  });
  const { scrollYProgress: pass } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const scale = useTransform(enter, [0, 1], [0.94, 1]);
  const ringsY = useTransform(pass, [0, 1], [-60, 60]);

  const words = ask.text.split(' ');

  return (
    <motion.div
      ref={ref}
      data-theme="night"
      className={cn(
        'relative overflow-hidden rounded-md bg-navy px-6 py-12 text-ink-body md:px-12 md:py-16 lg:px-24 lg:py-24',
        className,
      )}
      style={reduce ? undefined : { scale }}
    >
      {/* The logo's ring, drifting slowly behind the words. */}
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 600 600"
        className="pointer-events-none absolute top-1/2 -right-[18%] aspect-square w-[70%] -translate-y-1/2 md:w-[52%]"
        style={reduce ? undefined : { y: ringsY }}
      >
        <g fill="none" stroke="var(--line)" strokeWidth="2">
          <ellipse cx="300" cy="300" rx="180" ry="154" />
          <ellipse cx="300" cy="300" rx="298" ry="255" opacity="0.6" />
        </g>
      </motion.svg>

      <div className="relative">
        <h3 id={`${id}-ask`} className="max-w-[24em] text-ask">
          <span className="oval mb-6 block w-fit px-7 py-2.5 font-sans text-label font-bold tracking-normal text-navy-deep [--oval-fill:var(--green)]">
            {askLabel}
          </span>
          <motion.span
            initial="hidden"
            whileInView="shown"
            viewport={{ once: true, margin: '0px 0px -20% 0px' }}
            transition={{ staggerChildren: 0.025 }}
          >
            {words.map((word, i) => (
              <motion.span
                key={i}
                className="inline-block"
                variants={{
                  hidden: { opacity: 0, y: 14 },
                  shown: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.6, ease: EASE_OUT }}
              >
                {word}
                {i < words.length - 1 ? '\u00a0' : ''}
              </motion.span>
            ))}
          </motion.span>
        </h3>

        {ask.detail ? (
          <p className="mt-8 max-w-[38em] text-lead">{ask.detail}</p>
        ) : null}

        {ask.benefits ? (
          <Accordion className="mt-10 md:mt-14">
            <AccordionItem value="benefits">
              <AccordionTrigger hint={dropdownLabels.hint}>
                {dropdownLabels.benefits}
              </AccordionTrigger>
              <AccordionContent>
                {ask.benefits.intro ? (
                  <p className="mb-5 text-body font-bold text-ink">
                    {ask.benefits.intro}
                  </p>
                ) : null}
                <ul className="grid gap-x-12 gap-y-5 md:grid-cols-2">
                  {ask.benefits.items.map((item) => (
                    <li key={item.text} className="flex items-start gap-4">
                      <span
                        aria-hidden="true"
                        className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-green text-navy-deep"
                      >
                        <CheckIcon weight="bold" className="size-4" />
                      </span>
                      <span className="text-body">
                        {item.lead ? (
                          <strong className="font-bold text-ink">
                            {item.lead}
                          </strong>
                        ) : null}
                        {item.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        ) : null}
      </div>
    </motion.div>
  );
}
