import { Button as ButtonPrimitive } from '@base-ui/react/button';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

/**
 * shadcn/ui Button, restyled to the TNTM design system: pill shape, 48px tall,
 * label type. Use one `primary` per view — green means "do this".
 */
const buttonVariants = cva(
  'group/button inline-flex min-h-12 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border-2 border-transparent px-6 py-3 text-label font-bold whitespace-nowrap no-underline transition-colors duration-150 select-none disabled:cursor-not-allowed disabled:bg-navy-mist disabled:text-[#5b6285] [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:transition-transform [&_svg]:duration-200 hover:[&_svg]:translate-x-[3px]',
  {
    variants: {
      variant: {
        primary: 'bg-action text-on-action hover:bg-action-hover',
        secondary:
          'border-ink bg-transparent text-ink hover:bg-ink hover:text-surface',
        text: 'min-h-11 rounded-none px-0 text-ink underline decoration-green decoration-[3px] underline-offset-[6px] hover:decoration-[5px]',
      },
    },
    defaultVariants: {
      variant: 'primary',
    },
  },
);

function Button({
  className,
  variant = 'primary',
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
