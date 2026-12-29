import { Link } from '@tanstack/react-router'
import { company } from '@/config/site'
import { cn } from '@/lib/utils'

/** Official stacked logo: mark with the company name below it, as in the supplied logo file. */
export function Logo({ className, onNavigate }: { className?: string; onNavigate?: () => void }) {
  return (
    <Link
      to="/"
      onClick={onNavigate}
      className={cn('block shrink-0 rounded-md', className)}
      aria-label={`${company.name} — Home`}
    >
      <img src="/images/logo-stacked.webp" alt={company.name} width={412} height={370} className="h-19 w-auto lg:h-24" />
    </Link>
  )
}
