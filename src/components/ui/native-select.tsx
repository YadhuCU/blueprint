import * as React from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

/** Styled native <select>: keeps full keyboard, screen-reader and mobile picker support. */
function NativeSelect({ className, children, ...props }: React.ComponentProps<'select'>) {
  return (
    <div className="relative">
      <select
        data-slot="native-select"
        className={cn(
          'flex h-11 w-full appearance-none rounded-md border border-input bg-white pr-10 pl-3 text-[15px] text-foreground shadow-xs transition-colors focus-visible:border-navy-500 focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-navy-200 disabled:opacity-60 aria-invalid:border-destructive',
          className,
        )}
        {...props}
      >
        {children}
      </select>
      <ChevronDown
        aria-hidden
        className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground"
      />
    </div>
  )
}

export { NativeSelect }
