import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRight, Target } from 'lucide-react'
import { CtaBand } from '@/components/sections/cta-band'
import { PageHero } from '@/components/sections/page-hero'
import { Picture } from '@/components/sections/picture'
import { Eyebrow, SectionHeading } from '@/components/sections/section-heading'
import { photos } from '@/config/site'
import { categories } from '@/data/catalog'
import { audiences } from '@/data/content'
import { usePageMeta } from '@/hooks/use-page-meta'

export const Route = createFileRoute('/about')({
  component: AboutPage,
})

function AboutPage() {
  usePageMeta({
    title: 'About Us | BLUEPRINT MARINE SUPPLY PTE. LTD.',
    description:
      'BLUEPRINT MARINE SUPPLY PTE. LTD. is a Singapore-based supplier of marine safety signs and stickers, marine flags, vinyl stencils, photoluminescent tapes and customized stickers.',
    path: '/about',
  })

  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Supporting Marine Safety Through Reliable Supply"
        photo={photos.vesselAerial}
        crumbs={[{ label: 'About Us' }]}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <Eyebrow>Who we are</Eyebrow>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
              A Singapore-Based Marine Supply Company
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                BLUEPRINT MARINE SUPPLY PTE. LTD. is based in Singapore and specializes in supplying marine safety
                signs and stickers, marine flags, vinyl stencils, photoluminescent tapes, customized stickers and other
                marine safety products.
              </p>
              <p>
                We serve customers across the marine, shipping, shipyard, offshore and industrial sectors, offering
                products that support identification, signage and customized marking requirements.
              </p>
            </div>
          </div>
          <div className="aspect-[4/3] overflow-hidden rounded-2xl shadow-card-hover">
            <Picture photo={photos.singaporePort} sizes="(min-width: 1024px) 50vw, 100vw" />
          </div>
        </div>
      </section>

      <section aria-labelledby="mission-heading" className="bg-muted py-16 sm:py-20">
        <div className="container-page grid gap-6 lg:grid-cols-5">
          <div className="relative overflow-hidden rounded-2xl bg-navy-900 p-8 text-white sm:p-10 lg:col-span-3">
            <div aria-hidden className="absolute top-0 left-0 h-1.5 w-24 bg-safety-green" />
            <Target aria-hidden className="size-10 text-safety-green" />
            <h2 id="mission-heading" className="mt-5 text-2xl font-extrabold sm:text-3xl">
              Our Mission
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-navy-100">
              To provide reliable, high-quality marine safety and identification products while making product sourcing
              and customized supply enquiries straightforward for our customers.
            </p>
          </div>
          <div className="rounded-2xl border bg-white p-8 shadow-card sm:p-10 lg:col-span-2">
            <h2 className="text-xl font-bold text-navy-900">What We Supply</h2>
            <ul className="mt-5 space-y-1">
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link
                    to="/products/$category"
                    params={{ category: c.slug }}
                    className="group flex items-center justify-between gap-3 rounded-md py-2 text-[15px] font-medium text-navy-950 hover:text-navy-600"
                  >
                    {c.name}
                    <ArrowRight aria-hidden className="size-4 text-navy-300 transition-transform group-hover:translate-x-0.5 group-hover:text-navy-600" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="serve-heading" className="bg-white py-16 sm:py-20">
        <div className="container-page">
          <SectionHeading
            eyebrow="Our customers"
            title={<span id="serve-heading">Who We Serve</span>}
            description="We work with businesses across the marine, shipping and industrial sectors in Singapore and overseas."
          />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {audiences.map((a) => (
              <li key={a.title} className="flex items-center gap-4 rounded-xl border bg-white p-5 shadow-card">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-navy-50">
                  <a.icon aria-hidden className="size-6 text-navy-900" />
                </span>
                <span className="font-semibold text-navy-950">{a.title}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
