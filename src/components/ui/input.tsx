import * as React from 'react'
import { cn } from '@/lib/utils'

function Input({ className, type, ...props }: React.ComponentProps<'input'>) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        'flex h-11 w-full min-w-0 rounded-md border border-input bg-white px-3 text-[15px] text-foreground shadow-xs transition-colors placeholder:text-muted-foreground/80 focus-visible:border-navy-500 focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-navy-200 disabled:opacity-60 aria-invalid:border-destructive aria-invalid:focus-visible:outline-red-200 file:mr-3 file:rounded file:border-0 file:bg-navy-50 file:px-3 file:py-1.5 file:text-sm file:font-semibold file:text-navy-900',
        className,
      )}
      {...props}
    />
  )
}

export { Input }
