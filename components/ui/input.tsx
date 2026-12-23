import * as React from 'react';
import { Input as InputPrimitive } from '@base-ui/react/input';
import { cn } from '@/lib/utils';

/** shadcn/ui Input, restyled to the TNTM Field: 48px tall, 2px border. */
function Input({ className, type, ...props }: React.ComponentProps<'input'>) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        'h-12 w-full min-w-0 rounded-sm border-2 border-line-strong bg-surface-raised px-4 text-body text-ink transition-colors placeholder:text-ink-muted hover:border-ink aria-invalid:border-error',
        className,
      )}
      {...props}
    />
  );
}

export { Input };
