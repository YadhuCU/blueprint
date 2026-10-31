import { Link } from '@tanstack/react-router'
import { FileText } from 'lucide-react'
import { ProductVisual } from '@/components/art/product-art'
import { Button } from '@/components/ui/button'
import { getCategory, type Product } from '@/data/catalog'

export function ProductCard({ product }: { product: Product }) {
  const category = getCategory(product.category)
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border bg-white shadow-card transition-shadow hover:shadow-card-hover">
      <Link
        to="/products/$category/$product"
        params={{ category: product.category, product: product.slug }}
        className="block aspect-[4/3] overflow-hidden"
        tabIndex={-1}
        aria-hidden
      >
        <ProductVisual
          art={product.art}
          image={product.image}
          label={`${product.name} illustration`}
          className="transition-transform duration-300 group-hover:scale-[1.04]"
        />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold tracking-wide text-safety-green-dark uppercase">{category?.name}</p>
        <h3 className="mt-1.5 text-base leading-snug font-bold text-navy-900">
          <Link
            to="/products/$category/$product"
            params={{ category: product.category, product: product.slug }}
            className="hover:underline"
          >
            {product.name}
          </Link>
        </h3>
        {product.sku && <p className="mt-1 text-xs text-muted-foreground">Code: {product.sku}</p>}
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{product.description}</p>
        {product.specifications && product.specifications.length > 0 && (
          <dl className="mt-3 space-y-1 text-xs">
            {product.specifications.slice(0, 3).map((s) => (
              <div key={s.label} className="flex gap-2">
                <dt className="font-semibold text-navy-900">{s.label}:</dt>
                <dd className="text-muted-foreground">{s.value}</dd>
              </div>
            ))}
          </dl>
        )}
        <div className="mt-5 grid grid-cols-2 gap-2">
          <Button asChild variant="outline" size="sm">
            <Link to="/products/$category/$product" params={{ category: product.category, product: product.slug }}>
              View Details
              <span className="sr-only">: {product.name}</span>
            </Link>
          </Button>
          <Button asChild variant="cta" size="sm">
            <Link
              to="/contact"
              search={{ type: 'Request a quotation', product: product.name }}
              hash="enquiry"
            >
              <FileText aria-hidden />
              Quote
              <span className="sr-only">: request a quote for {product.name}</span>
            </Link>
          </Button>
        </div>
      </div>
    </article>
  )
}
