import type { Photo } from '@/config/site'
import { cn } from '@/lib/utils'

const widths = [768, 1280, 1920] as const

/** Responsive WebP photo. Files live at `${base}-{768|1280|1920}.webp` in /public. */
export function Picture({
  photo,
  sizes = '100vw',
  priority = false,
  className,
}: {
  photo: Photo
  sizes?: string
  priority?: boolean
  className?: string
}) {
  return (
    <img
      src={`${photo.base}-1280.webp`}
      srcSet={widths.map((w) => `${photo.base}-${w}.webp ${w}w`).join(', ')}
      sizes={sizes}
      alt={photo.alt}
      width={1920}
      height={1280}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding={priority ? 'sync' : 'async'}
      className={cn('h-full w-full object-cover', className)}
    />
  )
}
