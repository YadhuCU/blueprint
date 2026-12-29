import type { ReactNode } from 'react'
import { Link, type LinkProps } from '@tanstack/react-router'
import { ChevronRight } from 'lucide-react'
import type { Photo } from '@/config/site'
import { Picture } from './picture'
import { Eyebrow } from './section-heading'

export type Crumb = { label: string; to?: LinkProps['to']; params?: LinkProps['params'] }

/** Inner-page banner: navy panel, with maritime photography fading in on the right when `photo` is set. */
export function PageHero({
  title,
  description,
  eyebrow,
  photo,
  crumbs,
  children,
}: {
  title: ReactNode
  description?: ReactNode
  eyebrow?: string
  photo?: Photo
  crumbs?: Crumb[]
  children?: ReactNode
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-900 text-white">
      {photo && (
        <>
          <div className="absolute inset-0 -z-10 md:left-[38%]">
            <Picture photo={photo} sizes="(min-width: 768px) 62vw, 100vw" priority />
          </div>
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-navy-900/85 md:bg-transparent md:bg-[linear-gradient(90deg,var(--color-navy-900)_38%,rgb(11_44_85/0.85)_55%,rgb(11_44_85/0.35)_100%)]"
          />
        </>
      )}
      <div className="container-page py-12 sm:py-16 lg:py-20">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-1 text-sm text-navy-100">
              <li>
                <Link to="/" className="hover:text-white hover:underline">
                  Home
                </Link>
              </li>
              {crumbs.map((c) => (
                <li key={c.label} className="flex items-center gap-1">
                  <ChevronRight aria-hidden className="size-4 text-navy-300" />
                  {c.to ? (
                    <Link to={c.to} params={c.params} className="hover:text-white hover:underline">
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="font-semibold text-white">
                      {c.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        {eyebrow && <Eyebrow light className="mb-4">{eyebrow}</Eyebrow>}
        <h1 className="max-w-3xl text-3xl leading-tight font-extrabold tracking-tight sm:text-4xl lg:text-5xl">{title}</h1>
        {description && <p className="mt-4 max-w-2xl text-base leading-relaxed text-navy-100 sm:text-lg">{description}</p>}
        {children}
      </div>
    </section>
  )
}
