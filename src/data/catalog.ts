/**
 * Product catalogue data.
 *
 * Products below are general product types used to structure the catalogue.
 * When real product data is supplied, add `sku`, `specifications` and `image`
 * (path under /public) — the UI only shows those fields when they are present.
 * Never add prices, stock levels, SKUs or specifications that have not been
 * confirmed by the company.
 */
import type { ArtKey } from '@/components/art/product-art'

export type CategorySlug =
  | 'imo-safety-signs-stickers'
  | 'marine-flags'
  | 'vinyl-stencils'
  | 'photoluminescent-tapes'
  | 'customized-stickers'
  | 'other-marine-safety-products'

export type Category = {
  slug: CategorySlug
  name: string
  description: string
  overview: string
  art: ArtKey
  image?: string
}

export type ProductSpecification = { label: string; value: string }

export type Product = {
  slug: string
  name: string
  category: CategorySlug
  description: string
  art: ArtKey
  image?: string
  sku?: string
  specifications?: ProductSpecification[]
  customizable?: boolean
}

export const categories: Category[] = [
  {
    slug: 'imo-safety-signs-stickers',
    name: 'IMO Safety Signs & Stickers',
    description:
      'Safety signs and identification stickers for marine and industrial environments, subject to applicable product specifications.',
    overview:
      'Signage and identification stickers for escape routes, fire equipment, life-saving appliances, prohibitions, mandatory actions and warnings on board vessels and in industrial facilities. Share your required symbols, sizes and materials and our team will advise on availability.',
    art: 'sign-exit',
  },
  {
    slug: 'marine-flags',
    name: 'Marine Flags',
    description: 'Marine flags for vessel identification, signalling and other customer-specified applications.',
    overview:
      'Flags for signalling, vessel identification and company use. Let us know the flags, sizes and quantities you need, including any custom designs.',
    art: 'flag-signal',
  },
  {
    slug: 'vinyl-stencils',
    name: 'Vinyl Stencils',
    description: 'Custom-cut stencils for lettering, identification markings and other marking requirements.',
    overview:
      'Vinyl stencils cut to your lettering, wording and marking requirements — from pipe and tank identification to names, numbers and logos.',
    art: 'stencil-fuel',
  },
  {
    slug: 'photoluminescent-tapes',
    name: 'Photoluminescent Tapes',
    description: 'Photoluminescent tape products for visibility and marking applications.',
    overview:
      'Photoluminescent tape products for visibility and marking applications. Contact us with your required widths, lengths and application details.',
    art: 'tape-roll',
  },
  {
    slug: 'customized-stickers',
    name: 'Customized Stickers',
    description: 'Customized stickers with customer-specified text, designs, dimensions and branding.',
    overview:
      'Stickers and labels printed to your text, artwork, dimensions and branding — for individual items, bulk orders or project-based requirements.',
    art: 'sticker-logo',
  },
  {
    slug: 'other-marine-safety-products',
    name: 'Other Marine Safety Products',
    description: 'Additional marine safety and identification products offered by the company.',
    overview:
      'Additional marine safety and identification products. If you cannot find what you are looking for, send us your requirements and our team will respond.',
    art: 'lifebuoy',
  },
]

export const products: Product[] = [
  // IMO Safety Signs & Stickers
  {
    slug: 'escape-route-exit-signs',
    name: 'Escape Route & Exit Signs',
    category: 'imo-safety-signs-stickers',
    description: 'Signs and stickers for marking exits, escape routes and directions to assembly points.',
    art: 'sign-exit',
  },
  {
    slug: 'fire-equipment-signs',
    name: 'Fire Equipment Signs',
    category: 'imo-safety-signs-stickers',
    description: 'Identification signs for fire extinguishers, hoses, alarms and other fire-fighting equipment.',
    art: 'sign-fire',
  },
  {
    slug: 'directional-signs',
    name: 'Directional Signs',
    category: 'imo-safety-signs-stickers',
    description: 'Arrow and direction signs to guide crew and personnel to equipment, stations and exits.',
    art: 'sign-arrow',
  },
  {
    slug: 'prohibition-signs',
    name: 'Prohibition Signs',
    category: 'imo-safety-signs-stickers',
    description: 'Signs indicating prohibited actions, such as no smoking or no open flames.',
    art: 'sign-prohibition',
  },
  {
    slug: 'mandatory-signs',
    name: 'Mandatory Signs',
    category: 'imo-safety-signs-stickers',
    description: 'Signs indicating required actions or personal protective equipment.',
    art: 'sign-mandatory',
  },
  {
    slug: 'warning-signs',
    name: 'Warning Signs',
    category: 'imo-safety-signs-stickers',
    description: 'Hazard warning signs and stickers for marine and industrial areas.',
    art: 'sign-warning',
  },
  {
    slug: 'life-saving-appliance-signs',
    name: 'Life-Saving Appliance Signs',
    category: 'imo-safety-signs-stickers',
    description: 'Signs identifying the location of lifebuoys, life rafts and other life-saving appliances.',
    art: 'sign-lifebuoy',
  },
  // Marine Flags
  {
    slug: 'signal-flags',
    name: 'Signal Flags',
    category: 'marine-flags',
    description: 'Flags for visual signalling and communication between vessels.',
    art: 'flag-signal',
  },
  {
    slug: 'national-flags-ensigns',
    name: 'National Flags & Ensigns',
    category: 'marine-flags',
    description: 'National flags and ensigns for vessel identification.',
    art: 'flag-national',
  },
  {
    slug: 'custom-company-flags',
    name: 'Custom Company Flags',
    category: 'marine-flags',
    description: 'Company and house flags made to your design, colours and dimensions.',
    art: 'flag-custom',
    customizable: true,
  },
  // Vinyl Stencils
  {
    slug: 'pipe-tank-marking-stencils',
    name: 'Pipe & Tank Marking Stencils',
    category: 'vinyl-stencils',
    description: 'Stencils for identifying pipelines, tanks and their contents.',
    art: 'stencil-fuel',
    customizable: true,
  },
  {
    slug: 'lettering-number-stencils',
    name: 'Lettering & Number Stencils',
    category: 'vinyl-stencils',
    description: 'Letter and number stencils for names, codes and identification markings.',
    art: 'stencil-letters',
    customizable: true,
  },
  {
    slug: 'custom-logo-stencils',
    name: 'Custom Logo Stencils',
    category: 'vinyl-stencils',
    description: 'Stencils cut from your logo or artwork for repeatable branded markings.',
    art: 'stencil-logo',
    customizable: true,
  },
  // Photoluminescent Tapes
  {
    slug: 'photoluminescent-tape-rolls',
    name: 'Photoluminescent Tape Rolls',
    category: 'photoluminescent-tapes',
    description: 'Photoluminescent tape for visibility marking on edges, steps, doors and equipment.',
    art: 'tape-roll',
  },
  {
    slug: 'photoluminescent-marking-strips',
    name: 'Photoluminescent Marking Strips',
    category: 'photoluminescent-tapes',
    description: 'Photoluminescent strips and directional markings for visibility applications.',
    art: 'tape-strip',
  },
  // Customized Stickers
  {
    slug: 'custom-logo-stickers',
    name: 'Custom Logo Stickers',
    category: 'customized-stickers',
    description: 'Stickers printed with your logo, branding and colours.',
    art: 'sticker-logo',
    customizable: true,
  },
  {
    slug: 'identification-labels',
    name: 'Identification Labels',
    category: 'customized-stickers',
    description: 'Labels with customer-specified text for equipment, valves, rooms and assets.',
    art: 'sticker-labels',
    customizable: true,
  },
  // Other Marine Safety Products
  {
    slug: 'lifebuoy-markings',
    name: 'Lifebuoy Markings',
    category: 'other-marine-safety-products',
    description: 'Marking and identification products for lifebuoys and life-saving equipment.',
    art: 'lifebuoy',
  },
  {
    slug: 'equipment-identification-plates',
    name: 'Equipment Identification Plates',
    category: 'other-marine-safety-products',
    description: 'Identification plates and tags for machinery, valves and on-board equipment.',
    art: 'id-plate',
    customizable: true,
  },
]

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug)
}

export function getProduct(categorySlug: string, productSlug: string) {
  return products.find((p) => p.category === categorySlug && p.slug === productSlug)
}

export function productsInCategory(slug: CategorySlug) {
  return products.filter((p) => p.category === slug)
}

export function searchProducts(query: string, category?: CategorySlug) {
  const q = query.trim().toLowerCase()
  return products.filter((p) => {
    if (category && p.category !== category) return false
    if (!q) return true
    const cat = getCategory(p.category)
    return [p.name, p.description, cat?.name, p.sku].some((field) => field?.toLowerCase().includes(q))
  })
}

export function isCategorySlug(value: unknown): value is CategorySlug {
  return typeof value === 'string' && categories.some((c) => c.slug === value)
}
