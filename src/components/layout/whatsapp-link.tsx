import type { ReactNode } from 'react'
import { Link } from '@tanstack/react-router'
import { whatsappHref } from '@/config/site'

type WhatsAppLinkProps = {
  className?: string
  children: ReactNode
  message?: string
  onNavigate?: () => void
  'aria-label'?: string
}

/**
 * WhatsApp integration point. Opens a wa.me chat once VITE_WHATSAPP_NUMBER is
 * configured; until then it leads to the contact page's WhatsApp notice so
 * the button is never a dead end and no number is invented.
 */
export function WhatsAppLink({ className, children, message, onNavigate, ...rest }: WhatsAppLinkProps) {
  const href = whatsappHref(message)
  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className} onClick={onNavigate} {...rest}>
        {children}
      </a>
    )
  }
  return (
    <Link
      to="/contact"
      hash="whatsapp"
      className={className}
      onClick={onNavigate}
      title="WhatsApp number coming soon — contact us by email"
      {...rest}
    >
      {children}
    </Link>
  )
}

/** WhatsApp glyph (speech bubble with handset). */
export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
      <path d="M3.5 20.5l1.3-4.1A8.5 8.5 0 1 1 8 19.6z" />
      <path
        d="M9.2 8.6c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.6 1.5c.1.2 0 .4-.1.6l-.5.6c.4.9 1.3 1.8 2.3 2.3l.6-.5c.2-.1.4-.2.6-.1l1.5.6c.3.1.4.3.4.5v.5c0 .3 0 .6-.5.8-.6.3-1.6.5-3.2-.3a8 8 0 0 1-3.5-3.5c-.8-1.6-.6-2.6-.3-3.2z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  )
}
