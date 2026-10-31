import { Link } from '@tanstack/react-router'
import { FileText, Mail } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { WhatsAppIcon, WhatsAppLink } from '@/components/layout/whatsapp-link'
import { contactEmails } from '@/config/site'

export function CtaBand() {
  return (
    <section aria-labelledby="cta-heading" className="bg-white py-16 sm:py-20">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-2xl bg-navy-900 px-6 py-12 text-white sm:px-12 lg:flex lg:items-center lg:justify-between lg:gap-12 lg:px-16">
          <div aria-hidden className="absolute -top-24 -right-24 size-72 rounded-full border-[40px] border-white/5" />
          <div aria-hidden className="absolute top-0 left-0 h-1.5 w-24 bg-safety-green" />
          <div className="relative max-w-2xl">
            <h2 id="cta-heading" className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Looking for Marine Safety Products?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-navy-100 sm:text-lg">
              Tell us what you need. Share your product requirements or customization specifications, and contact our
              team to discuss a suitable solution.
            </p>
          </div>
          <div className="relative mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:mt-0 lg:shrink-0 lg:flex-col">
            <Button asChild variant="cta" size="lg">
              <Link to="/contact" search={{ type: 'Request a quotation' }} hash="enquiry">
                <FileText aria-hidden />
                Request a Quote
              </Link>
            </Button>
            <Button asChild variant="outlineLight" size="lg">
              <a href={`mailto:${contactEmails.sales.address}?subject=${encodeURIComponent('Sales enquiry')}`}>
                <Mail aria-hidden />
                Contact Sales
              </a>
            </Button>
            <Button asChild variant="whatsapp" size="lg">
              <WhatsAppLink>
                <WhatsAppIcon className="size-5!" />
                WhatsApp Us
              </WhatsAppLink>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
