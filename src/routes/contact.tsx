import { createFileRoute } from '@tanstack/react-router'
import { Mail, MapPin } from 'lucide-react'
import { EnquiryForm } from '@/components/forms/enquiry-form'
import { WhatsAppIcon } from '@/components/layout/whatsapp-link'
import { PageHero } from '@/components/sections/page-hero'
import { Button } from '@/components/ui/button'
import { businessMap, company, contactEmails, photos, whatsappHref } from '@/config/site'
import { usePageMeta } from '@/hooks/use-page-meta'

type ContactSearch = { type?: string; product?: string }

export const Route = createFileRoute('/contact')({
  validateSearch: (search: Record<string, unknown>): ContactSearch => ({
    type: typeof search.type === 'string' ? search.type.slice(0, 60) : undefined,
    product: typeof search.product === 'string' ? search.product.slice(0, 100) : undefined,
  }),
  component: ContactPage,
})

function ContactPage() {
  const { type, product } = Route.useSearch()
  const waHref = whatsappHref()

  usePageMeta({
    title: 'Contact Us & Request a Quote | BLUEPRINT MARINE SUPPLY PTE. LTD.',
    description:
      'Contact BLUEPRINT MARINE SUPPLY PTE. LTD. in Singapore for marine safety product enquiries, customized printing, bulk orders and quotation requests.',
    path: '/contact',
  })

  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="Let’s Discuss Your Marine Supply Requirements"
        description="Contact our team for product enquiries, customized printing requirements, bulk orders and quotation requests. Provide as much detail as possible so we can understand your requirements."
        photo={photos.singaporePort}
        crumbs={[{ label: 'Contact Us' }]}
      />

      <section className="bg-muted py-14 sm:py-16">
        <div className="container-page grid gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-10">
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-navy-900">Get in Touch</h2>
            <ul className="space-y-3">
              {Object.values(contactEmails).map((email) => (
                <li key={email.address}>
                  <a
                    href={`mailto:${email.address}`}
                    className="flex gap-4 rounded-xl border bg-white p-4 shadow-card transition-shadow hover:shadow-card-hover sm:p-5"
                  >
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-navy-900">
                      <Mail aria-hidden className="size-5 text-white" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-bold tracking-wide text-safety-green-dark uppercase">
                        {email.label}
                      </span>
                      <span className="mt-0.5 block font-semibold break-all text-navy-900">{email.address}</span>
                      <span className="block text-xs text-muted-foreground">{email.description}</span>
                    </span>
                  </a>
                </li>
              ))}
              <li className="flex gap-4 rounded-xl border bg-white p-4 shadow-card sm:p-5">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-navy-900">
                  <MapPin aria-hidden className="size-5 text-white" />
                </span>
                <span>
                  <span className="block text-xs font-bold tracking-wide text-safety-green-dark uppercase">
                    Business location
                  </span>
                  <span className="mt-0.5 block font-semibold text-navy-900">{businessMap.address ?? company.location}</span>
                </span>
              </li>
            </ul>

            <div id="whatsapp" className="rounded-xl border bg-white p-4 shadow-card sm:p-5">
              <div className="flex gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-whatsapp">
                  <WhatsAppIcon className="size-6 text-white" />
                </span>
                <div>
                  <p className="text-xs font-bold tracking-wide text-safety-green-dark uppercase">WhatsApp</p>
                  {waHref ? (
                    <Button asChild variant="whatsapp" size="sm" className="mt-2">
                      <a href={waHref} target="_blank" rel="noopener noreferrer">
                        Chat with us on WhatsApp
                      </a>
                    </Button>
                  ) : (
                    <p className="mt-1 text-sm text-muted-foreground">
                      Our WhatsApp business line will be available soon. In the meantime, please email{' '}
                      <a href={`mailto:${contactEmails.sales.address}`} className="font-semibold break-all text-navy-900 hover:underline">
                        {contactEmails.sales.address}
                      </a>{' '}
                      or use the enquiry form.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div id="enquiry" className="rounded-2xl border bg-white p-5 shadow-card sm:p-8">
            <h2 className="text-xl font-bold text-navy-900">Request a Quote / Send an Enquiry</h2>
            <p className="mt-1 mb-6 text-sm text-muted-foreground">We typically need product type, size and quantity to prepare a quotation.</p>
            <EnquiryForm key={`${type ?? ''}|${product ?? ''}`} defaultType={type} defaultProduct={product} />
          </div>
        </div>
      </section>

      {businessMap.embedUrl && (
        <section aria-label="Map" className="bg-white">
          <iframe
            title={`Map showing ${company.name}`}
            src={businessMap.embedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-96 w-full border-0"
          />
        </section>
      )}
    </>
  )
}
