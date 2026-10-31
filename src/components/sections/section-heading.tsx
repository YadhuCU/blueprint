import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function Eyebrow({ children, light = false, className }: { children: ReactNode; light?: boolean; className?: string }) {
  return (
    <p
      className={cn(
        'flex items-center gap-3 text-xs font-bold tracking-[0.14em] uppercase sm:text-[13px]',
        light ? 'text-white' : 'text-safety-green-dark',
        className,
      )}
    >
      <span aria-hidden className="h-1 w-8 rounded-full bg-safety-green" />
      {children}
    </p>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  as: Heading = 'h2',
  className,
}: {
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
  as?: 'h1' | 'h2'
  className?: string
}) {
  return (
    <div className={cn('max-w-2xl', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow && <Eyebrow className={cn('mb-3', align === 'center' && 'justify-center')}>{eyebrow}</Eyebrow>}
      <Heading className="text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">{title}</Heading>
      {description && <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">{description}</p>}
    </div>
  )
}
