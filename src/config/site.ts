/**
 * Central company configuration.
 * Update company details, contacts, navigation and integrations here —
 * UI components read from this file and never hard-code company data.
 */

const env = import.meta.env

export const company = {
  name: 'BLUEPRINT MARINE SUPPLY PTE. LTD.',
  shortName: 'Blueprint Marine Supply',
  domain: 'blueprintmarine.com.sg',
  siteUrl: (env.VITE_SITE_URL as string | undefined)?.replace(/\/$/, '') || 'https://www.blueprintmarine.com.sg',
  location: 'Singapore',
  tagline: 'Your trusted marine safety supply partner',
  summary:
    'A Singapore-based marine supply company providing IMO safety signs, marine flags, vinyl stencils, photoluminescent tapes, customized stickers and other marine safety products.',
} as const

export type ContactEmail = {
  label: string
  description: string
  address: string
}

export const contactEmails = {
  general: {
    label: 'General Enquiries',
    description: 'Primary contact',
    address: 'adren.loy@blueprintmarine.com.sg',
  },
  sales: {
    label: 'Sales',
    description: 'Product enquiries & quotations',
    address: 'sales@blueprintmarine.com.sg',
  },
  accounts: {
    label: 'Accounts',
    description: 'Billing & payments',
    address: 'accounts@blueprintmarine.com.sg',
  },
} satisfies Record<string, ContactEmail>

/**
 * WhatsApp integration point.
 * No number is published until the official business number is supplied —
 * set VITE_WHATSAPP_NUMBER (digits only, international format) to activate wa.me links.
 */
const whatsappNumber = ((env.VITE_WHATSAPP_NUMBER as string | undefined) ?? '').replace(/\D/g, '')

export const whatsapp = {
  number: whatsappNumber || null,
  defaultMessage: 'Hello BLUEPRINT MARINE SUPPLY, I would like to enquire about your marine safety products.',
}

export function whatsappHref(message = whatsapp.defaultMessage): string | null {
  if (!whatsapp.number) return null
  return `https://wa.me/${whatsapp.number}?text=${encodeURIComponent(message)}`
}

/**
 * Map integration point. Leave `embedUrl` as null until a verified business
 * address or intended map location is provided.
 */
export const businessMap: { address: string | null; embedUrl: string | null } = {
  address: null,
  embedUrl: null,
}

/** Endpoint that receives enquiry form submissions (multipart/form-data POST). */
export const enquiryEndpoint = ((env.VITE_ENQUIRY_ENDPOINT as string | undefined) ?? '').trim() || null

export type NavItem = {
  label: string
  to: '/' | '/about' | '/products' | '/custom-printing' | '/contact'
}

export const mainNav: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Products', to: '/products' },
  { label: 'Custom Printing', to: '/custom-printing' },
  { label: 'Contact Us', to: '/contact' },
]

/** Maritime photography (Unsplash and Pexels licences, see README). Replace with company-provided photography when available. */
export const photos = {
  heroVessel: {
    base: '/images/hero-vessel',
    alt: 'Fully loaded container vessel under way at sea',
  },
  portCranes: {
    base: '/images/port-cranes',
    alt: 'Container vessel alongside ship-to-shore cranes at a port terminal',
  },
  imoSigns: {
    base: '/images/imo-signs',
    alt: 'Muster station and lifeboat safety signs on the outside wall of a ship',
  },
  vesselAerial: {
    base: '/images/vessel-aerial',
    alt: 'Aerial view of a container ship sailing on deep blue water',
  },
} as const

export type Photo = (typeof photos)[keyof typeof photos]
