import { AlertTriangle, CheckCircle2, Mail } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { SubmitResult } from '@/lib/submit-enquiry'

export function SubmitError({
  result,
  mailtoHref,
}: {
  result: Extract<SubmitResult, { ok: false }>
  mailtoHref: string
}) {
  return (
    <div role="alert" className="rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950">
      <div className="flex gap-3">
        <AlertTriangle aria-hidden className="mt-0.5 size-5 shrink-0 text-amber-600" />
        <div className="space-y-3">
          <p className="font-semibold">
            {result.reason === 'not-configured' ? 'Your enquiry has not been sent' : 'Something went wrong'}
          </p>
          <p>{result.message}</p>
          <Button asChild variant="default" size="sm">
            <a href={mailtoHref}>
              <Mail aria-hidden />
              Email your enquiry instead
            </a>
          </Button>
        </div>
      </div>
    </div>
  )
}

export function SubmitSuccess({ title, onReset }: { title: string; onReset: () => void }) {
  return (
    <div role="status" className="rounded-xl border border-green-200 bg-green-50 p-6 text-center sm:p-10">
      <CheckCircle2 aria-hidden className="mx-auto size-12 text-safety-green-dark" />
      <h3 className="mt-4 text-xl font-bold text-navy-900">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">
        Thank you. Our team will review your requirements and get back to you by email.
      </p>
      <Button variant="outline" className="mt-6" onClick={onReset}>
        Send another enquiry
      </Button>
    </div>
  )
}
