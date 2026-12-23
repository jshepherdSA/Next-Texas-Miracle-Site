import { AskBox } from '@/components/ask-box';
import { PinnedPhoto, Shade, type Framing } from '@/components/backdrop';
import { Reveal } from '@/components/reveal';
import { StatFigure } from '@/components/stat';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { IssueGraphic } from '@/components/visuals';
import { dropdownLabels, type Ground, type Issue } from '@/lib/content';
import { cn } from '@/lib/utils';

/** The section colour, and the same colour for photos to dissolve into. */
const GROUND: Record<Ground, string> = {
  grey: 'bg-surface-soft [--shade:var(--surface-soft)]',
  navy: 'bg-navy-deep [--shade:var(--navy-deep)]',
  white: 'bg-surface [--shade:var(--surface)]',
};

const PHOTOS: Record<NonNullable<Issue['photo']>, Framing> = {
  student: {
    src: '/images/student-with-books.jpg',
    from: '28%',
    lift: '8%',
    focus: { phone: '66% 50%', desktop: '60% 45%' },
    solid: 'calc(var(--edge) + 490px)',
    clear: 'calc(var(--edge) + 850px)',
    tight: {
      solid: 'calc(var(--edge) + 440px)',
      clear: 'calc(var(--edge) + 680px)',
    },
  },
  // Mirrored, so the pipette and dish sit clear of the words.
  lab: {
    src: '/images/scientists-in-lab.jpg',
    focus: { phone: '12% 30%', desktop: '50% 40%' },
    solid: 'calc(var(--edge) + 340px)',
    clear: 'calc(var(--edge) + 900px)',
    mirror: true,
  },
  team: {
    src: '/images/team-in-discussion.jpg',
    from: '43%',
    focus: { phone: '30% 12%', desktop: '0% 8%' },
    solid: 'calc(var(--edge) + 510px)',
    clear: 'calc(var(--edge) + 720px)',
    tight: {
      solid: 'calc(var(--edge) + 430px)',
      clear: 'calc(var(--edge) + 580px)',
    },
  },
};

/**
 * Every issue runs the same way: the words on the left with a photo dissolving
 * into the section beside them, then the green animation, the three figures in a
 * row, two dropdowns, and the ask. The colour never changes inside a section.
 *
 * On desktop the photo stays pinned while the rest of the section rises over it.
 * A section without a photo shows its animation there instead, with no gradient.
 */
export function IssueSection({
  issue,
  index,
}: {
  issue: Issue;
  index: number;
}) {
  const photo = issue.photo && PHOTOS[issue.photo];

  return (
    <section
      id={issue.id}
      aria-labelledby={`${issue.id}-title`}
      data-theme={issue.ground === 'navy' ? 'night' : 'day'}
      className={cn('relative isolate text-ink-body', GROUND[issue.ground])}
    >
      {photo ? <PinnedPhoto {...photo} /> : null}

      {photo ? (
        <div className="container-page relative z-10 pt-[44svh] pb-8 lg:flex lg:min-h-[66svh] lg:flex-col lg:justify-center lg:pt-28 lg:pb-12">
          <Reveal className="lg:max-w-[440px] xl:max-w-[500px]">
            <IssueHeading issue={issue} index={index} />
          </Reveal>
        </div>
      ) : (
        <div className="container-page grid items-center gap-10 pt-16 pb-8 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:pt-28 lg:pb-12">
          <Reveal>
            <IssueHeading issue={issue} index={index} />
          </Reveal>
          {issue.graphic ? <IssueGraphic kind={issue.graphic} /> : null}
        </div>
      )}

      <div className={cn('relative', photo && 'bg-(--shade)')}>
        {photo ? (
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-full hidden h-[24svh] lg:block"
          >
            <Shade side="bottom" solid="0%" clear="100%" />
          </div>
        ) : null}

        <div className="container-page relative pb-20 lg:pb-28">
          {photo && issue.graphic ? (
            <div className="pt-4 pb-10 lg:pt-2 lg:pb-14">
              <IssueGraphic kind={issue.graphic} wide />
            </div>
          ) : null}

          <ul className="grid lg:grid-cols-3 lg:gap-x-12">
            {issue.stats.map((stat) => (
              <li key={stat.label}>
                <StatFigure stat={stat} />
              </li>
            ))}
          </ul>

          <IssueDropdowns issue={issue} />
          <AskBox ask={issue.ask} id={issue.id} />
        </div>
      </div>
    </section>
  );
}

function IssueHeading({ issue, index }: { issue: Issue; index: number }) {
  return (
    <>
      <p className="flex items-center gap-3 text-label font-bold text-ink">
        <span className="font-display text-ink-muted">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span
          aria-hidden="true"
          className="h-[6px] w-10 rounded-full bg-green"
        />
        {issue.tag}
      </p>
      <h2 id={`${issue.id}-title`} className="mt-6 text-display-lg">
        {issue.title}
      </h2>
      <p className="mt-6 max-w-[32em] text-body lg:text-lead">{issue.body}</p>
    </>
  );
}

function IssueDropdowns({ issue }: { issue: Issue }) {
  return (
    <Accordion multiple className="mt-4 lg:grid-cols-2 lg:gap-6">
      <AccordionItem value="impact">
        <AccordionTrigger>{dropdownLabels.impact}</AccordionTrigger>
        <AccordionContent>
          <p>{issue.impact}</p>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="why">
        <AccordionTrigger>{dropdownLabels.why}</AccordionTrigger>
        <AccordionContent>
          <p>{issue.why}</p>
          {issue.whyFor?.map((group) => (
            <div
              key={group.title}
              className="mt-7 border-l-[3px] border-green pl-5"
            >
              <h4 className="font-bold text-ink">{group.title}</h4>
              {group.paragraphs.map((text) => (
                <p key={text} className="mt-2">
                  {text}
                </p>
              ))}
            </div>
          ))}
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
