import { useState } from 'react'
import { Link, useRouterState } from '@tanstack/react-router'
import { ChevronDown, FileText, Mail, Menu } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { contactEmails, mainNav } from '@/config/site'
import { categories } from '@/data/catalog'
import { cn } from '@/lib/utils'
import { Logo } from './logo'
import { SearchDialog } from './search-dialog'
import { WhatsAppIcon, WhatsAppLink } from './whatsapp-link'

const navLinkClass =
  'relative inline-flex h-20 items-center px-1 text-[15px] font-semibold text-navy-950 transition-colors hover:text-navy-600 after:absolute after:inset-x-1 after:bottom-5 after:h-[3px] after:rounded-full after:bg-transparent after:transition-colors'
const navLinkActive = 'after:bg-safety-green'

export function SiteHeader() {
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const productsActive = pathname.startsWith('/products')

  return (
    <header className="sticky top-0 z-40 border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-navy-900 focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <div className="container-page flex h-[92px] items-center justify-between gap-4 lg:h-28">
        <Logo />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-6 xl:gap-8">
            {mainNav.map((item) =>
              item.to === '/products' ? (
                <li key={item.to}>
                  <DropdownMenu modal={false}>
                    <DropdownMenuTrigger className={cn(navLinkClass, 'gap-1', productsActive && navLinkActive)}>
                      {item.label}
                      <ChevronDown aria-hidden className="size-4" />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start">
                      <DropdownMenuItem asChild>
                        <Link to="/products">All Products</Link>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      {categories.map((c) => (
                        <DropdownMenuItem key={c.slug} asChild>
                          <Link to="/products/$category" params={{ category: c.slug }}>
                            {c.name}
                          </Link>
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </li>
              ) : (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className={navLinkClass}
                    activeProps={{ className: navLinkActive, 'aria-current': 'page' }}
                    activeOptions={{ exact: item.to === '/' }}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <SearchDialog />
          <Button asChild variant="cta" className="hidden md:inline-flex">
            <Link to="/contact" search={{ type: 'Request a quotation' }} hash="enquiry">
              <FileText aria-hidden />
              Request a Quote
            </Link>
          </Button>
          <Button asChild variant="whatsapp" size="icon" className="hidden sm:inline-flex">
            <WhatsAppLink aria-label="Chat with us on WhatsApp">
              <WhatsAppIcon className="size-6!" />
            </WhatsAppLink>
          </Button>
          <MobileNav pathname={pathname} />
        </div>
      </div>
    </header>
  )
}

function MobileNav({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu">
          <Menu className="size-6!" />
        </Button>
      </SheetTrigger>
      <SheetContent className="overflow-y-auto">
        <div className="flex h-[72px] items-center border-b px-5">
          <SheetTitle className="text-base font-bold text-navy-950">Menu</SheetTitle>
          <SheetDescription className="sr-only">Site navigation</SheetDescription>
        </div>
        <nav aria-label="Mobile" className="flex-1 px-3 py-4">
          <ul className="space-y-1">
            {mainNav.map((item) => {
              const active = item.to === '/' ? pathname === '/' : pathname.startsWith(item.to)
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    onClick={close}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'flex min-h-12 items-center rounded-md border-l-4 border-transparent px-3 text-base font-semibold text-navy-950 hover:bg-navy-50',
                      active && 'border-safety-green bg-navy-50',
                    )}
                  >
                    {item.label}
                  </Link>
                  {item.to === '/products' && (
                    <ul className="mt-1 mb-2 ml-4 space-y-0.5 border-l pl-3">
                      {categories.map((c) => (
                        <li key={c.slug}>
                          <Link
                            to="/products/$category"
                            params={{ category: c.slug }}
                            onClick={close}
                            className="flex min-h-10 items-center rounded-md px-2 text-sm font-medium text-muted-foreground hover:bg-navy-50 hover:text-navy-900"
                          >
                            {c.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              )
            })}
          </ul>
        </nav>
        <div className="space-y-3 border-t p-5">
          <Button asChild variant="cta" size="lg" className="w-full">
            <Link to="/contact" search={{ type: 'Request a quotation' }} hash="enquiry" onClick={close}>
              <FileText aria-hidden />
              Request a Quote
            </Link>
          </Button>
          <Button asChild variant="whatsapp" size="lg" className="w-full">
            <WhatsAppLink onNavigate={close}>
              <WhatsAppIcon className="size-5!" />
              WhatsApp Us
            </WhatsAppLink>
          </Button>
          <a
            href={`mailto:${contactEmails.sales.address}`}
            className="flex items-center justify-center gap-2 pt-1 text-sm font-medium break-all text-navy-900 hover:underline"
          >
            <Mail aria-hidden className="size-4 shrink-0" />
            {contactEmails.sales.address}
          </a>
        </div>
      </SheetContent>
    </Sheet>
  )
}
