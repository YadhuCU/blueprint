import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRight, Check, ChevronRight } from 'lucide-react'
import { ProductArt } from '@/components/art/product-art'
import { CategoryCard } from '@/components/products/category-card'
import { CtaBand } from '@/components/sections/cta-band'
import { HowItWorks } from '@/components/sections/how-it-works'
import { Picture } from '@/components/sections/picture'
import { Eyebrow, SectionHeading } from '@/components/sections/section-heading'
import { Button } from '@/components/ui/button'
import { photos } from '@/config/site'
import { categories } from '@/data/catalog'
import { printingHighlights, valuePropositions } from '@/data/content'
import { usePageMeta } from '@/hooks/use-page-meta'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  usePageMeta({
    title: 'BLUEPRINT MARINE SUPPLY PTE. LTD. | Marine Safety Products Singapore',
    description:
      'Explore marine safety signs, IMO stickers, marine flags, vinyl stencils, photoluminescent tapes and customized printing solutions from BLUEPRINT MARINE SUPPLY PTE. LTD., Singapore.',
    path: '/',
  })

  return (
    <>
      <Hero />
      <ValueStrip />
      <CategoriesSection />
      <AboutSection />
      <PrintingSection />
      <HowItWorks />
      <CtaBand />
    </>
  )
}

function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="relative isolate overflow-hidden bg-navy-900 text-white">
      <div className="absolute inset-0 -z-20">
        <Picture photo={photos.heroVessel} priority className="object-[70%_center]" />
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-navy-900/80 lg:hidden" />
      <div
        aria-hidden
        className="absolute inset-y-0 left-0 -z-10 hidden w-[60%] bg-navy-900 [clip-path:polygon(0_0,100%_0,80%_100%,0_100%)] lg:block"
      />
      <div className="container-page py-16 sm:py-24 lg:py-28 xl:py-32">
        <div className="max-w-xl lg:max-w-[34rem] xl:max-w-xl">
          <Eyebrow light>Your trusted marine safety supply partner</Eyebrow>
          <h1 id="hero-heading" className="mt-5 text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl xl:text-6xl">
            Safety Solutions for a Safer Tomorrow
          </h1>
          <span aria-hidden className="mt-6 block h-1 w-14 rounded-full bg-safety-green" />
          <p className="mt-6 text-base leading-relaxed text-navy-100 sm:text-lg">
            BLUEPRINT MARINE SUPPLY PTE. LTD. is a Singapore-based marine supply company providing IMO safety signs,
            marine flags, vinyl stencils, photoluminescent tapes, customized stickers and other marine safety products
            for the global shipping industry.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <Button asChild variant="cta" size="lg">
              <Link to="/contact" search={{ type: 'Request a quotation' }} hash="enquiry">
                Request a Quote
                <ChevronRight aria-hidden />
              </Link>
            </Button>
            <Button asChild variant="outlineLight" size="lg">
              <Link to="/products">View Our Products</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

function ValueStrip() {
  return (
    <section aria-label="Why choose us" className="border-b bg-white">
      <ul className="container-page grid gap-x-8 py-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x">
        {valuePropositions.map((v) => (
          <li key={v.title} className="flex gap-4 py-5 lg:px-6 lg:first:pl-0 lg:last:pr-0">
            <v.icon aria-hidden className="size-9 shrink-0 text-navy-900" strokeWidth={1.6} />
            <div>
              <h2 className="text-[15px] leading-snug font-bold text-navy-900">{v.title}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{v.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

function CategoriesSection() {
  return (
    <section aria-labelledby="categories-heading" className="bg-white py-16 sm:py-20">
      <div className="container-page">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Explore our range"
            title={<span id="categories-heading">Explore Our Product Categories</span>}
            description="Discover our range of marine safety products and customized identification solutions for shipping, shipyards and industrial applications."
          />
          <Link
            to="/products"
            className="inline-flex shrink-0 items-center gap-1.5 border-b-2 border-safety-green pb-1 text-sm font-bold text-navy-900 hover:text-navy-600"
          >
            View All Products
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 xl:gap-4">
          {categories.map((c) => (
            <li key={c.slug}>
              <CategoryCard category={c} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function AboutSection() {
  return (
    <section aria-labelledby="about-heading" className="bg-muted py-16 sm:py-20">
      <div className="container-page grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="relative">
          <div aria-hidden className="absolute -bottom-4 -left-4 hidden h-28 w-28 rounded-2xl bg-safety-green sm:block" />
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-card-hover">
            <Picture photo={photos.singaporePort} sizes="(min-width: 1024px) 50vw, 100vw" />
          </div>
        </div>
        <div>
          <Eyebrow>About us</Eyebrow>
          <h2 id="about-heading" className="mt-3 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
            Your Trusted Partner in Marine Supply
          </h2>
          <div className="mt-5 space-y-4 text-base leading-relaxed text-muted-foreground">
            <p>
              BLUEPRINT MARINE SUPPLY PTE. LTD. is a Singapore-based marine supply company specializing in IMO safety
              signs and stickers, marine flags, vinyl stencils, photoluminescent tapes, customized stickers and other
              marine safety products.
            </p>
            <p>
              We serve customers across the marine, shipping, shipyard, offshore and industrial sectors. Our aim is to
              make sourcing marine safety and identification products straightforward through a broad product
              selection, customized printing options and a responsive enquiry process.
            </p>
          </div>
          <Button asChild variant="cta" size="lg" className="mt-8">
            <Link to="/about">
              Learn More About Us
              <ArrowRight aria-hidden />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

function PrintingSection() {
  return (
    <section aria-labelledby="printing-heading" className="bg-white py-16 sm:py-20">
      <div className="container-page grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="order-2 lg:order-1">
          <Eyebrow>Customized printing</Eyebrow>
          <h2 id="printing-heading" className="mt-3 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
            Customized Printing for Your Requirements
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            Need custom labels, identification stickers, stencils or branded safety products? BLUEPRINT MARINE SUPPLY
            PTE. LTD. offers customized printing solutions based on your specifications and application requirements.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {printingHighlights.map((h) => (
              <li key={h} className="flex gap-3 text-sm font-medium text-navy-950">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-safety-green/15">
                  <Check aria-hidden className="size-3.5 text-safety-green-dark" strokeWidth={3} />
                </span>
                {h}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="cta" size="lg">
              <Link to="/custom-printing" hash="quote-form">
                Request a Custom Quote
                <ArrowRight aria-hidden />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/custom-printing">Explore Custom Printing</Link>
            </Button>
          </div>
        </div>
        <div className="order-1 grid grid-cols-2 gap-4 lg:order-2">
          <div className="col-span-2 overflow-hidden rounded-2xl border shadow-card">
            <ProductArt name="sticker-logo" label="Custom logo sticker example" className="aspect-[16/9] h-auto" cover />
          </div>
          <div className="overflow-hidden rounded-2xl border shadow-card">
            <ProductArt name="stencil-fuel" label="Custom vinyl stencil example" className="aspect-[4/3] h-auto" />
          </div>
          <div className="overflow-hidden rounded-2xl border shadow-card">
            <ProductArt name="sticker-labels" label="Custom identification labels example" className="aspect-[4/3] h-auto" />
          </div>
        </div>
      </div>
    </section>
  )
}
