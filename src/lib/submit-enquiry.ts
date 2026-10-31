import { contactEmails, enquiryEndpoint } from '@/config/site'

export type EnquiryKind = 'general-enquiry' | 'custom-printing-quote'

export type SubmitResult =
  | { ok: true }
  | { ok: false; reason: 'not-configured' | 'network' | 'server'; message: string }

/**
 * Sends an enquiry to the configured endpoint (VITE_ENQUIRY_ENDPOINT) as
 * multipart/form-data. When no endpoint is configured the submission is not
 * reported as successful — the UI offers an email fallback instead.
 */
export async function submitEnquiry(
  kind: EnquiryKind,
  fields: Record<string, string | undefined>,
  attachment?: File | null,
): Promise<SubmitResult> {
  if (!enquiryEndpoint) {
    return {
      ok: false,
      reason: 'not-configured',
      message: `Online form submission is not available yet. Please email your enquiry to ${contactEmails.sales.address} — you can use the button below to open a pre-filled email.`,
    }
  }

  const body = new FormData()
  body.append('_form', kind)
  body.append('_subject', kind === 'custom-printing-quote' ? 'Custom printing quotation request' : 'Website enquiry')
  for (const [key, value] of Object.entries(fields)) {
    if (value) body.append(key, value)
  }
  if (attachment) body.append('attachment', attachment, attachment.name)

  try {
    const res = await fetch(enquiryEndpoint, {
      method: 'POST',
      body,
      headers: { Accept: 'application/json' },
    })
    if (!res.ok) {
      return {
        ok: false,
        reason: 'server',
        message: `We could not send your enquiry (error ${res.status}). Please try again, or email ${contactEmails.sales.address}.`,
      }
    }
    return { ok: true }
  } catch {
    return {
      ok: false,
      reason: 'network',
      message: `We could not reach our server. Please check your connection and try again, or email ${contactEmails.sales.address}.`,
    }
  }
}

/** Builds a mailto: link containing the form contents, used as a fallback. */
export function buildMailto(to: string, subject: string, fields: Record<string, string | undefined>, note?: string) {
  const lines = Object.entries(fields)
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}: ${v}`)
  if (note) lines.push('', note)
  const body = lines.join('\n').slice(0, 1800)
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
