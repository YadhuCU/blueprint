import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { Check, ChevronRight, FileText, PenTool } from 'lucide-react'
import { ProductVisual } from '@/components/art/product-art'
import { WhatsAppIcon, WhatsAppLink } from '@/components/layout/whatsapp-link'
import { ProductCard } from '@/components/products/product-card'
import { CtaBand } from '@/components/sections/cta-band'
import { SectionHeading } from '@/components/sections/section-heading'
import { Button } from '@/components/ui/button'
import { getCategory, getProduct, productsInCategory } from '@/data/catalog'
import { usePageMeta } from '@/hooks/use-page-meta'

export const Route = createFileRoute('/products/$category/$product')({
  loader: ({ params }) => {
    const product = getProduct(params.category, params.product)
    const category = getCategory(params.category)
    if (!product || !category) throw notFound()
    const related = productsInCategory(category.slug).filter((p) => p.slug !== product.slug)
    return { product, category, related }
  },
  component: ProductPage,
})

const enquiryChecklist = [
  'Product type or sign / symbol required',
  'Dimensions and quantity',
  'Material or specification preferences',
  'Custom text, artwork or branding (if any)',
  'Delivery location and required timeline',
]

function ProductPage() {
  const { product, category, related } = Route.useLoaderData()

  usePageMeta({
    title: `${product.name} | ${category.name} | BLUEPRINT MARINE SUPPLY`,
    description: `${product.description} Request a quote from BLUEPRINT MARINE SUPPLY PTE. LTD., Singapore.`,
    path: `/products/${category.slug}/${product.slug}`,
  })

  return (
    <>
      <div className="border-b bg-navy-50">
        <nav aria-label="Breadcrumb" className="container-page py-3">
          <ol className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
            <li>
              <Link to="/" className="hover:text-navy-900 hover:underline">
                Home
              </Link>
            </li>
            <li className="flex items-center gap-1">
              <ChevronRight aria-hidden className="size-4" />
              <Link to="/products" className="hover:text-navy-900 hover:underline">
                Products
              </Link>
            </li>
            <li className="flex items-center gap-1">
              <ChevronRight aria-hidden className="size-4" />
              <Link to="/products/$category" params={{ category: category.slug }} className="hover:text-navy-900 hover:underline">
                {category.name}
              </Link>
            </li>
            <li className="flex items-center gap-1">
              <ChevronRight aria-hidden className="size-4" />
              <span aria-current="page" className="font-semibold text-navy-900">
                {product.name}
              </span>
            </li>
          </ol>
        </nav>
      </div>

      <section className="bg-white py-10 sm:py-14">
        <div className="container-page grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="overflow-hidden rounded-2xl border shadow-card lg:sticky lg:top-36 lg:self-start">
            <ProductVisual art={product.art} image={product.image} label={`${product.name} illustration`} className="aspect-[4/3] h-auto" />
          </div>

          <div>
            <Link
              to="/products/$category"
              params={{ category: category.slug }}
              className="text-xs font-bold tracking-wider text-safety-green-dark uppercase hover:underline"
            >
              {category.name}
            </Link>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">{product.name}</h1>
            {product.sku && <p className="mt-2 text-sm text-muted-foreground">Product code: {product.sku}</p>}
            <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">{product.description}</p>

            <div className="mt-8 rounded-xl border bg-muted p-5 sm:p-6">
              <h2 className="text-base font-bold text-navy-900">Specifications</h2>
              {product.specifications && product.specifications.length > 0 ? (
                <dl className="mt-4 divide-y text-sm">
                  {product.specifications.map((s) => (
                    <div key={s.label} className="grid grid-cols-[40%_1fr] gap-4 py-2.5">
                      <dt className="font-semibold text-navy-900">{s.label}</dt>
                      <dd className="text-muted-foreground">{s.value}</dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Sizes, materials and specifications are available on request. Contact our team with your requirements
                  and we will advise on suitable options and availability.
                </p>
              )}
              {product.customizable && (
                <p className="mt-4 flex items-start gap-2 text-sm font-medium text-navy-900">
                  <PenTool aria-hidden className="mt-0.5 size-4 shrink-0 text-safety-green-dark" />
                  Customization available — text, sizes, designs and branding to your specifications.
                </p>
              )}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button asChild variant="cta" size="lg">
                <Link to="/contact" search={{ type: 'Request a quotation', product: product.name }} hash="enquiry">
                  <FileText aria-hidden />
                  Request a Quote
                </Link>
              </Button>
              {product.customizable && (
                <Button asChild variant="outline" size="lg">
                  <Link to="/custom-printing" hash="quote-form">
                    <PenTool aria-hidden />
                    Request Customization
                  </Link>
                </Button>
              )}
              <Button asChild variant="whatsapp" size="lg">
                <WhatsAppLink message={`Hello, I would like to enquire about: ${product.name}`}>
                  <WhatsAppIcon className="size-5!" />
                  WhatsApp Us
                </WhatsAppLink>
              </Button>
            </div>

            <div className="mt-10">
              <h2 className="text-base font-bold text-navy-900">To help us quote accurately, please include:</h2>
              <ul className="mt-4 space-y-2.5">
                {enquiryChecklist.map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-navy-950">
                    <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-safety-green-dark" strokeWidth={3} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="bg-muted py-14 sm:py-16">
          <div className="container-page">
            <SectionHeading title={<span id="related-heading">More {category.name}</span>} />
            <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {related.slice(0, 4).map((p) => (
                <li key={p.slug}>
                  <ProductCard product={p} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaBand />
    </>
  )
}
