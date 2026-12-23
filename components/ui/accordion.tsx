import { Accordion as AccordionPrimitive } from '@base-ui/react/accordion';
import { PlusIcon } from '@phosphor-icons/react/dist/ssr';
import { cn } from '@/lib/utils';

/**
 * shadcn/ui Accordion, restyled to the TNTM design system: flat rows between
 * 1px rules, slab-lettered trigger, and a round node whose plus turns to a
 * close mark when open.
 */
function Accordion({ className, ...props }: AccordionPrimitive.Root.Props) {
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      className={cn('flex w-full flex-col', className)}
      {...props}
    />
  );
}

function AccordionItem({ className, ...props }: AccordionPrimitive.Item.Props) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn('border-t border-line last:border-b', className)}
      {...props}
    />
  );
}

function AccordionTrigger({
  className,
  children,
  hint,
  ...props
}: AccordionPrimitive.Trigger.Props & { hint?: string }) {
  return (
    <AccordionPrimitive.Header className="m-0 flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          'group/accordion-trigger flex min-h-11 flex-1 cursor-pointer items-center justify-between gap-6 py-5 text-left',
          className,
        )}
        {...props}
      >
        <span className="flex flex-col gap-1">
          <span className="font-display text-heading-sm font-bold text-ink">
            {children}
          </span>
          {hint ? (
            <span className="font-sans text-caption font-normal text-ink-muted group-aria-expanded/accordion-trigger:hidden">
              {hint}
            </span>
          ) : null}
        </span>
        <span
          aria-hidden="true"
          className="grid size-11 shrink-0 place-items-center rounded-full border-2 border-ink text-ink transition-colors duration-200 group-hover/accordion-trigger:border-green group-hover/accordion-trigger:bg-green group-hover/accordion-trigger:text-navy-deep group-aria-expanded/accordion-trigger:border-green group-aria-expanded/accordion-trigger:bg-green group-aria-expanded/accordion-trigger:text-navy-deep"
        >
          <PlusIcon
            weight="bold"
            className="size-5 transition-transform duration-300 ease-out-brand group-aria-expanded/accordion-trigger:rotate-45"
          />
        </span>
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

function AccordionContent({
  className,
  children,
  ...props
}: AccordionPrimitive.Panel.Props) {
  return (
    <AccordionPrimitive.Panel
      data-slot="accordion-content"
      className="h-(--accordion-panel-height) overflow-hidden transition-[height] duration-250 ease-out data-ending-style:h-0 data-starting-style:h-0"
      {...props}
    >
      <div className={cn('pr-0 pb-6 md:pr-16', className)}>{children}</div>
    </AccordionPrimitive.Panel>
  );
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
