import { Button as ButtonPrimitive } from '@base-ui/react/button';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

/**
 * shadcn/ui Button, restyled for this site: an elongated oval after the ring in
 * the logo, 56px tall, label type. Use one `primary` per view — green means
 * "do this".
 */
const buttonVariants = cva(
  'group/button inline-flex min-h-14 shrink-0 cursor-pointer items-center justify-center gap-2 px-9 py-3 text-label font-bold whitespace-nowrap no-underline transition-colors duration-150 select-none disabled:cursor-not-allowed disabled:text-[#5b6285] disabled:[--oval-fill:var(--navy-mist)] [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:transition-transform [&_svg]:duration-200 hover:[&_svg]:translate-x-[3px]',
  {
    variants: {
      variant: {
        primary:
          'oval text-on-action [--oval-fill:var(--action)] hover:[--oval-fill:var(--action-hover)]',
        secondary:
          'oval text-ink [--oval-fill:var(--ink)] not-hover:oval-line hover:text-surface',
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
