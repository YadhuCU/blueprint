import { useEffect } from 'react'
import { company } from '@/config/site'

type PageMeta = {
  title: string
  description: string
  /** Path of the page, e.g. "/products". Used for canonical and og:url. */
  path: string
  image?: string
}

function setMeta(selector: string, attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

/**
 * Updates the document title, meta description, canonical URL and Open Graph
 * tags for the current page. index.html holds the defaults for crawlers that
 * do not execute JavaScript.
 */
export function usePageMeta({ title, description, path, image = '/images/og-image.jpg' }: PageMeta) {
  useEffect(() => {
    const url = `${company.siteUrl}${path === '/' ? '/' : path}`
    document.title = title
    setMeta('meta[name="description"]', 'name', 'description', description)
    setMeta('meta[property="og:title"]', 'property', 'og:title', title)
    setMeta('meta[property="og:description"]', 'property', 'og:description', description)
    setMeta('meta[property="og:url"]', 'property', 'og:url', url)
    setMeta('meta[property="og:image"]', 'property', 'og:image', `${company.siteUrl}${image}`)

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = url
  }, [title, description, path, image])
}
