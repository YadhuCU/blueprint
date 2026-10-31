import type { LucideIcon } from 'lucide-react'
import {
  Anchor,
  Boxes,
  Building2,
  Factory,
  Globe2,
  Layers,
  PackageSearch,
  PenTool,
  Ship,
  ShieldCheck,
  Stamp,
  Sticker,
  Tags,
  Type,
  Wrench,
  ClipboardList,
  MailCheck,
} from 'lucide-react'

export type Feature = { title: string; description: string; icon: LucideIcon }

export const valuePropositions: Feature[] = [
  {
    title: 'Marine Safety Products',
    description: 'Products for marine safety identification and signage requirements.',
    icon: Ship,
  },
  {
    title: 'Quality-Focused Supply',
    description: 'Reliable products selected to meet customer specifications.',
    icon: ShieldCheck,
  },
  {
    title: 'Wide Product Range',
    description: 'Safety signs, flags, stencils, tapes and customized stickers.',
    icon: Boxes,
  },
  {
    title: 'Singapore-Based, International Reach',
    description: 'Supporting marine supply requirements for customers in Singapore and overseas.',
    icon: Globe2,
  },
]

export const printingHighlights: string[] = [
  'Customized stickers and labels',
  'Customer branding and logo printing',
  'Custom text, sizes and designs',
  'Vinyl stencil customization',
  'Marine and industrial identification solutions',
  'Bulk and project-based enquiries',
]

export const printingServices: Feature[] = [
  {
    title: 'Customized Stickers & Labels',
    description: 'Stickers and labels produced to your text, artwork, dimensions and quantities.',
    icon: Sticker,
  },
  {
    title: 'Logo & Branding Customization',
    description: 'Add your company logo, colours and branding to stickers, labels and flags.',
    icon: PenTool,
  },
  {
    title: 'Custom Lettering & Identification',
    description: 'Names, numbers, codes and identification text for equipment, pipes and spaces.',
    icon: Type,
  },
  {
    title: 'Vinyl Stencil Customization',
    description: 'Stencils cut to your lettering, markings and artwork for repeatable application.',
    icon: Stamp,
  },
  {
    title: 'Bulk & Project-Based Requirements',
    description: 'Enquiries for fleet-wide, newbuild, refit or other project-based quantities.',
    icon: Layers,
  },
]

export type Step = { title: string; description: string; icon: LucideIcon }

export const howItWorks: Step[] = [
  {
    title: 'Explore Products',
    description: 'Browse our product categories and identify your requirements.',
    icon: PackageSearch,
  },
  {
    title: 'Share Your Specifications',
    description: 'Tell us about the product, dimensions, quantities and customization needs.',
    icon: ClipboardList,
  },
  {
    title: 'Receive a Quotation',
    description: 'Our team can review your enquiry and respond with pricing and availability.',
    icon: MailCheck,
  },
]

export const audiences: Feature[] = [
  { title: 'Ship chandlers and marine suppliers', description: '', icon: Anchor },
  { title: 'Shipping companies and ship owners', description: '', icon: Ship },
  { title: 'Ship management companies', description: '', icon: Building2 },
  { title: 'Shipyards and offshore companies', description: '', icon: Factory },
  { title: 'Marine contractors', description: '', icon: Wrench },
  { title: 'Industrial customers', description: '', icon: Tags },
]

export const enquiryTypes = [
  'Product enquiry',
  'Request a quotation',
  'Customized printing',
  'Bulk / project order',
  'Accounts / billing',
  'Other',
] as const

export const printingProductTypes = [
  'Customized stickers',
  'Labels',
  'Vinyl stencils',
  'Safety signs',
  'Marine flags',
  'Photoluminescent tapes',
  'Other / not sure',
] as const

