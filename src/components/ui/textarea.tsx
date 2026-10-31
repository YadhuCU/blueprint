import * as React from 'react'
import { cn } from '@/lib/utils'

function Textarea({ className, ...props }: React.ComponentProps<'textarea'>) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        'flex min-h-32 w-full rounded-md border border-input bg-white px-3 py-2.5 text-[15px] text-foreground shadow-xs transition-colors placeholder:text-muted-foreground/80 focus-visible:border-navy-500 focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-navy-200 disabled:opacity-60 aria-invalid:border-destructive aria-invalid:focus-visible:outline-red-200',
        className,
      )}
      {...props}
    />
  )
}

export { Textarea }
