import { Link } from '@tanstack/react-router'
import { company } from '@/config/site'
import { cn } from '@/lib/utils'

/** Official logo artwork (mark + wordmark cropped from the supplied logo file). */
export function Logo({ className, onNavigate }: { className?: string; onNavigate?: () => void }) {
  return (
    <Link
      to="/"
      onClick={onNavigate}
      className={cn('flex shrink-0 items-center gap-2.5 rounded-md', className)}
      aria-label={`${company.name} — Home`}
    >
      <img src="/images/logo-mark.png" alt="" width={192} height={192} className="size-11 sm:size-12" />
      <img
        src="/images/logo-wordmark.png"
        alt={company.name}
        width={514}
        height={110}
        className="h-[30px] w-auto sm:h-[34px]"
      />
    </Link>
  )
}
