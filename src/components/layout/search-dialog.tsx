import { useMemo, useState } from 'react'
import { Link, useNavigate } from '@tanstack/react-router'
import { ArrowRight, Search } from 'lucide-react'
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { categories, getCategory, searchProducts } from '@/data/catalog'

export function SearchDialog() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const q = query.trim().toLowerCase()
  const productResults = useMemo(() => (q ? searchProducts(q).slice(0, 6) : []), [q])
  const categoryResults = useMemo(
    () => (q ? categories.filter((c) => c.name.toLowerCase().includes(q)) : categories),
    [q],
  )

  const close = () => {
    setOpen(false)
    setQuery('')
  }

  return (
    <Dialog open={open} onOpenChange={(o) => (o ? setOpen(true) : close())}>
      <DialogTrigger
        className="inline-flex size-11 items-center justify-center rounded-md text-navy-900 transition-colors hover:bg-navy-50"
        aria-label="Search products"
      >
        <Search className="size-5" />
      </DialogTrigger>
      <DialogContent>
        <form
          role="search"
          onSubmit={(e) => {
            e.preventDefault()
            navigate({ to: '/products', search: { q: query.trim() || undefined } })
            close()
          }}
          className="flex items-center gap-3 border-b px-4 pr-14"
        >
          <Search aria-hidden className="size-5 shrink-0 text-muted-foreground" />
          <DialogTitle className="sr-only">Search products</DialogTitle>
          <DialogDescription className="sr-only">
            Type a product or category name, then press Enter to see all matching products.
          </DialogDescription>
          <input
            autoFocus
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search signs, flags, stencils, tapes…"
            aria-label="Search products"
            className="h-14 w-full bg-transparent text-base outline-none placeholder:text-muted-foreground"
          />
        </form>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {productResults.length > 0 && (
            <section className="mb-2">
              <h3 className="px-3 pt-2 pb-1 text-xs font-bold tracking-wider text-muted-foreground uppercase">Products</h3>
              <ul>
                {productResults.map((p) => (
                  <li key={p.slug}>
                    <Link
                      to="/products/$category/$product"
                      params={{ category: p.category, product: p.slug }}
                      onClick={close}
                      className="flex items-center justify-between gap-3 rounded-md px-3 py-2.5 hover:bg-navy-50"
                    >
                      <span>
                        <span className="block text-sm font-semibold text-navy-950">{p.name}</span>
                        <span className="block text-xs text-muted-foreground">{getCategory(p.category)?.name}</span>
                      </span>
                      <ArrowRight aria-hidden className="size-4 text-navy-400" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <section>
            <h3 className="px-3 pt-2 pb-1 text-xs font-bold tracking-wider text-muted-foreground uppercase">Categories</h3>
            {categoryResults.length === 0 && productResults.length === 0 ? (
              <p className="px-3 py-4 text-sm text-muted-foreground">
                No matches for “{query}”. Press Enter to search the full catalogue, or{' '}
                <Link to="/contact" onClick={close} className="font-semibold text-navy-900 underline">
                  send us your requirement
                </Link>
                .
              </p>
            ) : (
              <ul>
                {categoryResults.map((c) => (
                  <li key={c.slug}>
                    <Link
                      to="/products/$category"
                      params={{ category: c.slug }}
                      onClick={close}
                      className="flex items-center justify-between gap-3 rounded-md px-3 py-2.5 text-sm font-semibold text-navy-950 hover:bg-navy-50"
                    >
                      {c.name}
                      <ArrowRight aria-hidden className="size-4 text-navy-400" />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </DialogContent>
    </Dialog>
  )
}
