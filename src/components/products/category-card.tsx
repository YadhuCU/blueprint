import { Link } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'
import { ProductVisual } from '@/components/art/product-art'
import type { Category } from '@/data/catalog'

export function CategoryCard({ category }: { category: Category }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border bg-white shadow-card transition-shadow hover:shadow-card-hover">
      <div className="aspect-[4/3] overflow-hidden">
        <ProductVisual
          art={category.art}
          image={category.image}
          label={`${category.name} illustration`}
          className="transition-transform duration-300 group-hover:scale-[1.04]"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-base leading-snug font-bold text-navy-900">{category.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{category.description}</p>
        <Link
          to="/products/$category"
          params={{ category: category.slug }}
          className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-md border border-navy-100 px-3 py-2 text-[13px] font-semibold text-navy-900 transition-colors group-hover:border-navy-900 after:absolute after:inset-0 hover:bg-navy-50"
        >
          View Products
          <span className="sr-only">: {category.name}</span>
          <ArrowRight aria-hidden className="size-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </article>
  )
}
