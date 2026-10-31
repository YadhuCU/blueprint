import { createRootRoute, Link, Outlet } from '@tanstack/react-router'
import { Compass } from 'lucide-react'
import { SiteFooter } from '@/components/layout/site-footer'
import { SiteHeader } from '@/components/layout/site-header'
import { Button } from '@/components/ui/button'
import { usePageMeta } from '@/hooks/use-page-meta'

export const Route = createRootRoute({
  component: RootLayout,
  notFoundComponent: NotFound,
})

function RootLayout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  )
}

function NotFound() {
  usePageMeta({
    title: 'Page Not Found | BLUEPRINT MARINE SUPPLY PTE. LTD.',
    description: 'The page you are looking for could not be found.',
    path: '/404',
  })
  return (
    <section className="container-page flex flex-col items-center py-24 text-center sm:py-32">
      <Compass aria-hidden className="size-14 text-navy-300" />
      <h1 className="mt-6 text-3xl font-extrabold text-navy-900 sm:text-4xl">Page not found</h1>
      <p className="mt-3 max-w-md text-muted-foreground">
        The page you are looking for may have moved. Browse our products or contact our team for help.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button asChild>
          <Link to="/products">View Our Products</Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/">Back to Home</Link>
        </Button>
      </div>
    </section>
  )
}
