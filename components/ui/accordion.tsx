import { Accordion as AccordionPrimitive } from '@base-ui/react/accordion';
import { PlusIcon } from '@phosphor-icons/react/dist/ssr';
import { cn } from '@/lib/utils';

/**
 * shadcn/ui Accordion, restyled for this site: a solid bar that looks like the
 * button it is, in the colour that stands out most from the section (navy on
 * light grounds, white on navy), with a large green plus that turns to a close
 * mark when open.
 */
function Accordion({ className, ...props }: AccordionPrimitive.Root.Props) {
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      className={cn('grid w-full items-start gap-4', className)}
      {...props}
    />
  );
}

function AccordionItem({ className, ...props }: AccordionPrimitive.Item.Props) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn(
        'rounded-[14px] bg-bar p-[2px] transition-colors duration-200 has-[[data-slot=accordion-trigger]:hover]:bg-bar-hover',
        className,
      )}
      {...props}
    />
  );
}

function AccordionTrigger({
  className,
  children,
  ...props
}: AccordionPrimitive.Trigger.Props) {
  return (
    <AccordionPrimitive.Header className="m-0 flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          'group/accordion-trigger flex min-h-[84px] flex-1 cursor-pointer items-center justify-between gap-4 rounded-[12px] py-4 pr-4 pl-5 text-left focus-visible:-outline-offset-[6px] focus-visible:outline-on-bar lg:min-h-24 lg:pr-6 lg:pl-8',
          className,
        )}
        {...props}
      >
        <span className="font-display text-[20px] leading-7 font-bold text-on-bar sm:text-[22px] xl:text-[26px] xl:leading-8">
          {children}
        </span>
        <span
          aria-hidden="true"
          className="grid size-12 shrink-0 place-items-center rounded-full bg-green text-navy-deep transition-transform duration-300 ease-out-brand group-hover/accordion-trigger:scale-110 lg:size-14"
        >
          <PlusIcon
            weight="bold"
            className="size-6 transition-transform duration-300 ease-out-brand group-aria-expanded/accordion-trigger:rotate-45 lg:size-7"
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
      className="h-(--accordion-panel-height) overflow-hidden rounded-b-[12px] bg-panel transition-[height] duration-250 ease-out data-ending-style:h-0 data-starting-style:h-0"
      {...props}
    >
      <div className={cn('px-5 py-6 text-body lg:px-8 lg:py-7', className)}>
        {children}
      </div>
    </AccordionPrimitive.Panel>
  );
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
