import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { ArrowRight, FileText, PenTool } from 'lucide-react'
import { ProductVisual } from '@/components/art/product-art'
import { CategoryCard } from '@/components/products/category-card'
import { ProductCard } from '@/components/products/product-card'
import { CtaBand } from '@/components/sections/cta-band'
import { PageHero } from '@/components/sections/page-hero'
import { SectionHeading } from '@/components/sections/section-heading'
import { Button } from '@/components/ui/button'
import { photos } from '@/config/site'
import { categories, getCategory, productsInCategory } from '@/data/catalog'
import { usePageMeta } from '@/hooks/use-page-meta'

export const Route = createFileRoute('/products/$category/')({
  loader: ({ params }) => {
    const category = getCategory(params.category)
    if (!category) throw notFound()
    return { category, items: productsInCategory(category.slug) }
  },
  component: CategoryPage,
})

function CategoryPage() {
  const { category, items } = Route.useLoaderData()
  const others = categories.filter((c) => c.slug !== category.slug)
  const customizable = items.some((p) => p.customizable)

  usePageMeta({
    title: `${category.name} | BLUEPRINT MARINE SUPPLY PTE. LTD.`,
    description: `${category.description} Request a quote from BLUEPRINT MARINE SUPPLY PTE. LTD., Singapore.`,
    path: `/products/${category.slug}`,
  })

  return (
    <>
      <PageHero
        eyebrow="Product category"
        title={category.name}
        description={category.description}
        photo={photos.portCranes}
        crumbs={[{ label: 'Products', to: '/products' }, { label: category.name }]}
      />

      <section className="bg-white py-14 sm:py-16">
        <div className="container-page grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
          <div className="overflow-hidden rounded-2xl border shadow-card">
            <ProductVisual art={category.art} image={category.image} label={`${category.name} illustration`} className="aspect-[4/3] h-auto" />
          </div>
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">Overview</h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">{category.overview}</p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Product specifications, sizes, materials and availability are confirmed with each quotation. Share as
              much detail as possible so our team can respond accurately.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="cta" size="lg">
                <Link to="/contact" search={{ type: 'Request a quotation', product: category.name }} hash="enquiry">
                  <FileText aria-hidden />
                  Request a Quote
                </Link>
              </Button>
              {customizable && (
                <Button asChild variant="outline" size="lg">
                  <Link to="/custom-printing" hash="quote-form">
                    <PenTool aria-hidden />
                    Customization Options
                  </Link>
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="category-products" className="bg-muted py-14 sm:py-16">
        <div className="container-page">
          <SectionHeading title={<span id="category-products">Products in this Category</span>} />
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {items.map((p) => (
              <li key={p.slug}>
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="other-categories" className="bg-white py-14 sm:py-16">
        <div className="container-page">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading title={<span id="other-categories">Other Product Categories</span>} />
            <Link
              to="/products"
              className="inline-flex shrink-0 items-center gap-1.5 border-b-2 border-safety-green pb-1 text-sm font-bold text-navy-900 hover:text-navy-600"
            >
              View All Products
              <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
            {others.map((c) => (
              <li key={c.slug}>
                <CategoryCard category={c} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
