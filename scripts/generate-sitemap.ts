/**
 * Generates public/sitemap.xml from the routes and catalogue data.
 * Run with: npm run sitemap
 */
import { writeFileSync } from 'node:fs'
import { categories, products } from '../src/data/catalog.ts'

const site = (process.env.VITE_SITE_URL ?? 'https://www.blueprintmarine.com.sg').replace(/\/$/, '')
const today = new Date().toISOString().slice(0, 10)

const paths = [
  '/',
  '/about',
  '/products',
  '/custom-printing',
  '/contact',
  ...categories.map((c) => `/products/${c.slug}`),
  ...products.map((p) => `/products/${p.category}/${p.slug}`),
]

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${site}${p}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`

writeFileSync(new URL('../public/sitemap.xml', import.meta.url), xml)
console.log(`sitemap.xml written with ${paths.length} URLs`)
