import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowDown, Mail } from 'lucide-react'
import { ProductArt, type ArtKey } from '@/components/art/product-art'
import { PrintingQuoteForm } from '@/components/forms/printing-quote-form'
import { HowItWorks } from '@/components/sections/how-it-works'
import { PageHero } from '@/components/sections/page-hero'
import { SectionHeading } from '@/components/sections/section-heading'
import { Button } from '@/components/ui/button'
import { contactEmails, photos } from '@/config/site'
import { printingServices } from '@/data/content'
import { usePageMeta } from '@/hooks/use-page-meta'

export const Route = createFileRoute('/custom-printing')({
  component: CustomPrintingPage,
})

const examples: { art: ArtKey; title: string }[] = [
  { art: 'sticker-logo', title: 'Logo & branded stickers' },
  { art: 'sticker-labels', title: 'Identification labels' },
  { art: 'stencil-fuel', title: 'Vinyl marking stencils' },
  { art: 'flag-custom', title: 'Custom company flags' },
]

function CustomPrintingPage() {
  usePageMeta({
    title: 'Customized Printing Services | BLUEPRINT MARINE SUPPLY PTE. LTD.',
    description:
      'Customized stickers, labels, vinyl stencils and branded identification products printed to your specifications. Request a custom printing quote from our Singapore team.',
    path: '/custom-printing',
  })

  return (
    <>
      <PageHero
        eyebrow="Customized printing services"
        title="Custom Printing for Marine and Industrial Applications"
        description="Every application has its own identification and marking requirements. We provide customized printing options for stickers, labels, stencils and related products based on customer-supplied specifications."
        photo={photos.vesselAerial}
        crumbs={[{ label: 'Custom Printing' }]}
      >
        <Button asChild variant="cta" size="lg" className="mt-8">
          <a href="#quote-form">
            Request a Custom Quote
            <ArrowDown aria-hidden />
          </a>
        </Button>
      </PageHero>

      <section aria-labelledby="services-heading" className="bg-white py-16 sm:py-20">
        <div className="container-page">
          <SectionHeading
            eyebrow="What we customize"
            title={<span id="services-heading">Printing Tailored to Your Specifications</span>}
            align="center"
          />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {printingServices.map((s) => (
              <li key={s.title} className="rounded-xl border bg-white p-6 text-center shadow-card">
                <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-navy-50">
                  <s.icon aria-hidden className="size-7 text-navy-900" strokeWidth={1.75} />
                </span>
                <h3 className="mt-4 text-[15px] leading-snug font-bold text-navy-900">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="examples-heading" className="bg-muted py-16 sm:py-20">
        <div className="container-page">
          <SectionHeading
            title={<span id="examples-heading">Examples of Customizable Products</span>}
            description="Illustrations for reference. Share your own text, artwork and dimensions and we will advise on suitable options."
          />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {examples.map((ex) => (
              <li key={ex.title} className="overflow-hidden rounded-xl border bg-white shadow-card">
                <ProductArt name={ex.art} label={`${ex.title} illustration`} className="aspect-[4/3] h-auto" />
                <p className="p-4 text-sm font-bold text-navy-900">{ex.title}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <HowItWorks />

      <section id="quote-form" aria-labelledby="quote-heading" className="bg-white py-16 sm:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-14">
          <div>
            <SectionHeading
              eyebrow="Request a quote"
              title={<span id="quote-heading">Tell Us About Your Custom Printing Requirements</span>}
              description="Provide as much detail as possible — product type, dimensions, quantities, materials and any artwork — so our team can review your request."
            />
            <div className="mt-8 rounded-xl border bg-muted p-5">
              <p className="text-sm font-semibold text-navy-900">Prefer email?</p>
              <a
                href={`mailto:${contactEmails.sales.address}?subject=${encodeURIComponent('Custom printing enquiry')}`}
                className="mt-2 inline-flex items-center gap-2 text-sm font-medium break-all text-navy-900 underline-offset-4 hover:underline"
              >
                <Mail aria-hidden className="size-4 shrink-0" />
                {contactEmails.sales.address}
              </a>
              <p className="mt-3 text-sm text-muted-foreground">
                For general enquiries, visit our{' '}
                <Link to="/contact" className="font-semibold text-navy-900 underline-offset-4 hover:underline">
                  contact page
                </Link>
                .
              </p>
            </div>
          </div>
          <div className="rounded-2xl border bg-white p-5 shadow-card sm:p-8">
            <h3 className="mb-6 text-xl font-bold text-navy-900">Custom Printing Quotation</h3>
            <PrintingQuoteForm />
          </div>
        </div>
      </section>
    </>
  )
}
