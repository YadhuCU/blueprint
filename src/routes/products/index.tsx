import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { PackageSearch, Search, X } from 'lucide-react'
import { ProductCard } from '@/components/products/product-card'
import { PageHero } from '@/components/sections/page-hero'
import { CtaBand } from '@/components/sections/cta-band'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { NativeSelect } from '@/components/ui/native-select'
import { photos } from '@/config/site'
import { categories, getCategory, isCategorySlug, products, searchProducts, type CategorySlug } from '@/data/catalog'
import { usePageMeta } from '@/hooks/use-page-meta'
import { cn } from '@/lib/utils'

type ProductsSearch = { q?: string; category?: CategorySlug }

export const Route = createFileRoute('/products/')({
  validateSearch: (search: Record<string, unknown>): ProductsSearch => ({
    q: typeof search.q === 'string' && search.q.trim() ? search.q.trim().slice(0, 80) : undefined,
    category: isCategorySlug(search.category) ? search.category : undefined,
  }),
  component: ProductsPage,
})

function ProductsPage() {
  const { q = '', category } = Route.useSearch()
  const navigate = useNavigate({ from: Route.fullPath })
  const [query, setQuery] = useState(q)

  usePageMeta({
    title: 'Marine Safety Products & Supplies | BLUEPRINT MARINE SUPPLY PTE. LTD.',
    description:
      'Browse marine safety signs, IMO stickers, marine flags, vinyl stencils, photoluminescent tapes, customized stickers and other marine safety products. Request a quote from our Singapore team.',
    path: '/products',
  })

  // Keep the input in sync when the URL changes (e.g. header search).
  useEffect(() => setQuery(q), [q])

  // Debounce typing into the URL so results are shareable.
  useEffect(() => {
    if (query.trim() === q) return
    const t = setTimeout(() => {
      navigate({ search: (prev) => ({ ...prev, q: query.trim() || undefined }), replace: true, resetScroll: false })
    }, 250)
    return () => clearTimeout(t)
  }, [query, q, navigate])

  const results = searchProducts(q, category)
  const activeCategory = category ? getCategory(category) : undefined

  const setCategory = (slug?: CategorySlug) =>
    navigate({ search: (prev) => ({ ...prev, category: slug }), resetScroll: false })

  return (
    <>
      <PageHero
        title="Marine Safety Products & Supplies"
        description="Explore our range of marine safety signs, flags, stencils, photoluminescent tapes, customized stickers and other marine supply products. Contact our team for product specifications, availability, customization options and quotations."
        photo={photos.portCranes}
        crumbs={[{ label: 'Products' }]}
      />

      <section className="bg-muted py-10 sm:py-14">
        <div className="container-page grid gap-8 lg:grid-cols-[280px_1fr]">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-xl border bg-white p-4 shadow-card sm:p-5">
              <form role="search" onSubmit={(e) => e.preventDefault()}>
                <label htmlFor="product-search" className="text-sm font-bold text-navy-900">
                  Search products
                </label>
                <div className="relative mt-2">
                  <Search aria-hidden className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="product-search"
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="e.g. exit sign, flag"
                    className="pl-9"
                  />
                </div>
              </form>

              {/* Mobile / tablet category picker */}
              <div className="mt-4 lg:hidden">
                <label htmlFor="category-select" className="text-sm font-bold text-navy-900">
                  Category
                </label>
                <NativeSelect
                  id="category-select"
                  className="mt-2"
                  value={category ?? ''}
                  onChange={(e) => setCategory(isCategorySlug(e.target.value) ? e.target.value : undefined)}
                >
                  <option value="">All Products</option>
                  {categories.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </NativeSelect>
              </div>

              {/* Desktop sidebar */}
              <nav aria-label="Product categories" className="mt-6 hidden lg:block">
                <h2 className="text-sm font-bold text-navy-900">Product Categories</h2>
                <ul className="mt-3 space-y-0.5">
                  <CategoryFilterItem label="All Products" count={products.length} active={!category} onSelect={() => setCategory(undefined)} />
                  {categories.map((c) => (
                    <CategoryFilterItem
                      key={c.slug}
                      label={c.name}
                      count={products.filter((p) => p.category === c.slug).length}
                      active={category === c.slug}
                      onSelect={() => setCategory(c.slug)}
                    />
                  ))}
                </ul>
              </nav>
            </div>
          </aside>

          <div>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-muted-foreground" aria-live="polite">
                Showing <strong className="text-navy-900">{results.length}</strong>{' '}
                {results.length === 1 ? 'product' : 'products'}
                {activeCategory && (
                  <>
                    {' '}
                    in <strong className="text-navy-900">{activeCategory.name}</strong>
                  </>
                )}
                {q && (
                  <>
                    {' '}
                    for “<strong className="text-navy-900">{q}</strong>”
                  </>
                )}
              </p>
              <div className="flex flex-wrap gap-2">
                {activeCategory && (
                  <Button asChild variant="link" size="sm">
                    <Link to="/products/$category" params={{ category: activeCategory.slug }}>
                      About this category
                    </Link>
                  </Button>
                )}
                {(q || category) && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setQuery('')
                      navigate({ search: {}, resetScroll: false })
                    }}
                  >
                    <X aria-hidden />
                    Clear filters
                  </Button>
                )}
              </div>
            </div>

            {results.length > 0 ? (
              <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {results.map((p) => (
                  <li key={`${p.category}-${p.slug}`}>
                    <ProductCard product={p} />
                  </li>
                ))}
              </ul>
            ) : (
              <div className="rounded-xl border border-dashed bg-white px-6 py-14 text-center">
                <PackageSearch aria-hidden className="mx-auto size-12 text-navy-300" />
                <h2 className="mt-4 text-lg font-bold text-navy-900">No products match your search</h2>
                <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
                  Our catalogue is growing. Tell us what you need and our team will check availability for you.
                </p>
                <Button asChild variant="cta" className="mt-6">
                  <Link to="/contact" search={{ type: 'Product enquiry', product: q || undefined }} hash="enquiry">
                    Send a Product Enquiry
                  </Link>
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}

function CategoryFilterItem({
  label,
  count,
  active,
  onSelect,
}: {
  label: string
  count: number
  active: boolean
  onSelect: () => void
}) {
  return (
    <li>
      <button
        type="button"
        onClick={onSelect}
        aria-pressed={active}
        className={cn(
          'flex w-full items-center justify-between gap-2 rounded-md border-l-4 border-transparent px-3 py-2.5 text-left text-sm font-medium text-navy-950 transition-colors hover:bg-navy-50',
          active && 'border-safety-green bg-navy-50 font-bold text-navy-900',
        )}
      >
        {label}
        <span className="text-xs text-muted-foreground">{count}</span>
      </button>
    </li>
  )
}
