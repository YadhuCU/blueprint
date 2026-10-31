import { howItWorks } from '@/data/content'
import { SectionHeading } from './section-heading'

export function HowItWorks() {
  return (
    <section aria-labelledby="how-heading" className="bg-muted py-16 sm:py-20">
      <div className="container-page">
        <SectionHeading eyebrow="How it works" title={<span id="how-heading">From Enquiry to Quotation</span>} align="center" />
        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {howItWorks.map((step, i) => (
            <li key={step.title} className="relative rounded-xl border bg-white p-6 shadow-card sm:p-8">
              <div className="flex items-center gap-4">
                <span className="flex size-12 items-center justify-center rounded-full bg-navy-900 text-lg font-extrabold text-white">
                  {i + 1}
                </span>
                <step.icon aria-hidden className="size-7 text-safety-green-dark" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-navy-900">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
