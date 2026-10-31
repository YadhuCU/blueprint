import { Link } from '@tanstack/react-router'
import { Mail, MapPin } from 'lucide-react'
import { company, contactEmails, mainNav } from '@/config/site'
import { categories } from '@/data/catalog'

export function SiteFooter() {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-navy-950 text-navy-100">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.4fr] lg:gap-12 lg:py-16">
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 rounded-lg bg-white p-3 pr-4"
            aria-label={`${company.name} — Home`}
          >
            <img src="/images/logo-mark.png" alt="" width={192} height={192} className="size-11" loading="lazy" />
            <img src="/images/logo-wordmark.png" alt={company.name} width={514} height={110} className="h-7 w-auto" loading="lazy" />
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-navy-200">{company.summary}</p>
        </div>

        <nav aria-label="Quick links">
          <h2 className="text-sm font-bold tracking-wider text-white uppercase">Quick Links</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {mainNav.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="hover:text-white hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/contact" search={{ type: 'Request a quotation' }} hash="enquiry" className="hover:text-white hover:underline">
                Request a Quote
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Product categories">
          <h2 className="text-sm font-bold tracking-wider text-white uppercase">Product Categories</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link to="/products/$category" params={{ category: c.slug }} className="hover:text-white hover:underline">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-bold tracking-wider text-white uppercase">Contact</h2>
          <ul className="mt-4 space-y-3.5 text-sm">
            {Object.values(contactEmails).map((email) => (
              <li key={email.address} className="flex gap-3">
                <Mail aria-hidden className="mt-0.5 size-4 shrink-0 text-safety-green" />
                <span className="min-w-0">
                  <span className="block text-xs text-navy-300">{email.label}</span>
                  <a href={`mailto:${email.address}`} className="break-all text-white hover:underline">
                    {email.address}
                  </a>
                </span>
              </li>
            ))}
            <li className="flex gap-3">
              <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-safety-green" />
              <span className="text-white">{company.location}</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-navy-300 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {company.name} All rights reserved.
          </p>
          <p>{company.domain}</p>
        </div>
      </div>
    </footer>
  )
}
