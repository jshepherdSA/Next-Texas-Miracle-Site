'use client';

import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { CheckIcon, MegaphoneIcon } from '@phosphor-icons/react/dist/ssr';
import { EASE_OUT } from '@/components/motion-provider';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { useReducedMotion } from '@/hooks/use-reduced-motion';
import { askLabel, dropdownLabels, type Issue } from '@/lib/content';

/**
 * The legislative ask, the loudest thing in every section. It sits on the
 * section's own colour inside a thick green outline, which draws itself around
 * the words as they arrive. The label breaks the outline so it is found first.
 */
export function AskBox({ ask, id }: { ask: Issue['ask']; id: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: '0px 0px -22% 0px' });
  const words = ask.text.split(' ');

  return (
    <div
      ref={ref}
      className="relative mt-20 rounded-[28px] px-6 pt-14 pb-8 md:px-12 md:pt-20 md:pb-12 lg:mt-24 lg:px-16 lg:pb-16"
    >
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 size-full overflow-visible"
      >
        <motion.rect
          x="2.5"
          y="2.5"
          rx="26"
          fill="none"
          stroke="var(--green)"
          strokeWidth="5"
          style={{ width: 'calc(100% - 5px)', height: 'calc(100% - 5px)' }}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: reduce || inView ? 1 : 0 }}
          transition={{
            duration: reduce ? 0 : 1.6,
            ease: [0.5, 0, 0.2, 1],
          }}
        />
      </svg>

      <h3 id={`${id}-ask`} className="text-ask">
        <span className="absolute top-0 left-6 inline-flex -translate-y-1/2 items-center gap-2.5 rounded-full bg-green px-6 py-3 font-sans text-[18px] leading-6 font-bold tracking-normal text-navy-deep md:left-12 md:px-7 md:py-3.5 md:text-[21px] md:leading-7 lg:left-16">
          <MegaphoneIcon
            weight="bold"
            aria-hidden="true"
            className="size-6 md:size-7"
          />
          {askLabel}
        </span>{' '}
        <motion.span
          initial="hidden"
          animate={inView ? 'shown' : 'hidden'}
          transition={{ staggerChildren: 0.022, delayChildren: 0.15 }}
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
        <p className="mt-7 max-w-[46em] text-lead">{ask.detail}</p>
      ) : null}

      {ask.benefits ? (
        <Accordion className="mt-9 md:mt-12">
          <AccordionItem value="benefits">
            <AccordionTrigger>{dropdownLabels.benefits}</AccordionTrigger>
            <AccordionContent>
              {ask.benefits.intro ? (
                <p className="mb-5 font-bold text-ink">{ask.benefits.intro}</p>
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
                    <span>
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
  );
}
