import { AskPanel } from '@/components/ask-panel';
import { PinnedPhoto, Shade } from '@/components/backdrop';
import { Reveal } from '@/components/reveal';
import { StatFigure } from '@/components/stat';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { IssueVisual } from '@/components/visuals';
import { dropdownLabels, type Issue } from '@/lib/content';
import { cn } from '@/lib/utils';

type SectionProps = { issue: Issue; index: number };

export function IssueSection(props: SectionProps) {
  return 'backdrop' in props.issue.visual ? (
    <PhotoIssue {...props} backdrop={props.issue.visual.backdrop} />
  ) : (
    <GraphicIssue {...props} graphic={props.issue.visual.graphic} />
  );
}

/**
 * Headline and paragraph pinned on the left while a drawn graphic, the three
 * figures and the two dropdowns scroll past on the right, then the ask.
 */
function GraphicIssue({
  issue,
  index,
  graphic,
}: SectionProps & { graphic: 'wage' | 'path' | 'access' }) {
  const soft = index % 2 === 0;
  // The longest headline on the page gets the wider side. The path beside it
  // has no frame, so it still draws at full size in the narrower one.
  const roomy = graphic === 'access';

  return (
    <section
      id={issue.id}
      aria-labelledby={`${issue.id}-title`}
      className={cn(soft ? 'bg-surface-soft' : 'bg-surface')}
    >
      <div className="container-page py-16 md:py-24">
        <div
          className={cn(
            'grid gap-12',
            roomy
              ? 'lg:grid-cols-[1.1fr_1fr] xl:gap-16'
              : 'lg:grid-cols-12 lg:gap-16',
          )}
        >
          <div className={cn(!roomy && 'lg:col-span-5')}>
            <Reveal className="lg:sticky lg:top-32">
              <IssueHeading issue={issue} index={index} />
            </Reveal>
          </div>

          <div className={cn(!roomy && 'lg:col-span-7')}>
            <Reveal>
              <IssueVisual kind={graphic} />
            </Reveal>
            <ul className={cn(roomy ? 'mt-6' : 'mt-10 md:mt-12')}>
              {issue.stats.map((stat) => (
                <li key={stat.label}>
                  <StatFigure stat={stat} />
                </li>
              ))}
            </ul>
            <IssueDropdowns issue={issue} />
          </div>
        </div>

        <AskPanel ask={issue.ask} id={issue.id} className="mt-16 md:mt-24" />
      </div>
    </section>
  );
}

/**
 * The photo is the section's background. On desktop it stays pinned while the
 * navy rises over it, carrying the three figures and the dropdowns. On phones
 * it opens the section and melts down into the navy.
 */
function PhotoIssue({
  issue,
  index,
  backdrop,
}: SectionProps & { backdrop: string }) {
  return (
    <section
      id={issue.id}
      aria-labelledby={`${issue.id}-title`}
      className="bg-surface"
    >
      <div
        data-theme="night"
        className="relative isolate bg-navy-deep text-ink-body [--shade:var(--navy-deep)]"
      >
        <PinnedPhoto src={backdrop} />

        <div className="container-page relative z-10 pt-[44svh] pb-6 lg:flex lg:min-h-[66svh] lg:flex-col lg:justify-center lg:pt-28 lg:pb-10">
          <Reveal className="lg:max-w-[460px] xl:max-w-[540px]">
            <IssueHeading issue={issue} index={index} />
          </Reveal>
        </div>

        <div className="relative bg-navy-deep">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-full hidden h-[26svh] lg:block"
          >
            <Shade side="bottom" solid="0%" clear="100%" />
          </div>
          <div className="container-page relative pb-16 lg:pt-8 lg:pb-24">
            <ul className="grid lg:grid-cols-3 lg:gap-x-12">
              {issue.stats.map((stat) => (
                <li key={stat.label}>
                  <StatFigure stat={stat} size="md" />
                </li>
              ))}
            </ul>
            <IssueDropdowns
              issue={issue}
              className="lg:mt-6 lg:grid lg:grid-cols-2 lg:items-start lg:gap-x-12"
              itemClassName="lg:border-b"
            />
          </div>
        </div>
      </div>

      <div className="container-page py-16 md:py-24">
        <AskPanel ask={issue.ask} id={issue.id} />
      </div>
    </section>
  );
}

function IssueHeading({ issue, index }: SectionProps) {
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

function IssueDropdowns({
  issue,
  className,
  itemClassName,
}: {
  issue: Issue;
  className?: string;
  itemClassName?: string;
}) {
  return (
    <Accordion multiple className={className}>
      <AccordionItem value="impact" className={itemClassName}>
        <AccordionTrigger hint={dropdownLabels.hint}>
          {dropdownLabels.impact}
        </AccordionTrigger>
        <AccordionContent>
          <p className="text-body">{issue.impact}</p>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="why" className={itemClassName}>
        <AccordionTrigger hint={dropdownLabels.hint}>
          {dropdownLabels.why}
        </AccordionTrigger>
        <AccordionContent>
          <p className="text-body">{issue.why}</p>
          {issue.whyFor?.map((group) => (
            <div
              key={group.title}
              className="mt-7 border-l-[3px] border-green pl-5"
            >
              <h4 className="text-body font-bold text-ink">{group.title}</h4>
              {group.paragraphs.map((text) => (
                <p key={text} className="mt-2 text-body">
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
