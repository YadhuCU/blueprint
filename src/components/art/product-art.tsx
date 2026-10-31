/**
 * Lightweight SVG illustrations used as product imagery until real,
 * company-provided product photography is supplied (set `image` on a
 * product or category in src/data/catalog.ts to use a photo instead).
 */
import type { ReactNode } from 'react'
import { useId } from 'react'
import { cn } from '@/lib/utils'

export type ArtKey =
  | 'sign-exit'
  | 'sign-fire'
  | 'sign-arrow'
  | 'sign-prohibition'
  | 'sign-mandatory'
  | 'sign-warning'
  | 'sign-lifebuoy'
  | 'flag-signal'
  | 'flag-national'
  | 'flag-custom'
  | 'stencil-fuel'
  | 'stencil-letters'
  | 'stencil-logo'
  | 'tape-roll'
  | 'tape-strip'
  | 'sticker-logo'
  | 'sticker-labels'
  | 'lifebuoy'
  | 'id-plate'

const GREEN = '#00a03c'
const RED = '#e4002b'
const NAVY = '#0b2c55'
const WHITE = '#ffffff'

type ArtIds = { shadow: string; glow: string; metal: string }

const darkArt: ArtKey[] = ['tape-roll', 'tape-strip']

function RunningFigure({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={WHITE} strokeLinecap="round" strokeLinejoin="round" fill="none">
      <circle cx="18" cy="0" r="10" fill={WHITE} stroke="none" />
      <path d="M12 16 L0 48" strokeWidth="11" />
      <path d="M10 22 L-12 18 M10 22 L30 34" strokeWidth="8" />
      <path d="M0 48 L22 70 M0 48 L-14 62 L-26 78" strokeWidth="9" />
    </g>
  )
}

function SignPanel({ fill, children, ids }: { fill: string; children: ReactNode; ids: ArtIds }) {
  return (
    <g filter={`url(#${ids.shadow})`}>
      <rect x="80" y="70" width="240" height="160" rx="10" fill={fill} />
      <rect x="90" y="80" width="220" height="140" rx="6" fill="none" stroke={WHITE} strokeWidth="4" />
      {children}
    </g>
  )
}

function Art({ name, ids }: { name: ArtKey; ids: ArtIds }) {
  switch (name) {
    case 'sign-exit':
      return (
        <SignPanel fill={GREEN} ids={ids}>
          <rect x="112" y="98" width="62" height="104" fill="none" stroke={WHITE} strokeWidth="6" />
          <RunningFigure x={140} y={118} />
          <path d="M200 138h46v-22l44 34-44 34v-22h-46z" fill={WHITE} />
        </SignPanel>
      )
    case 'sign-arrow':
      return (
        <SignPanel fill={GREEN} ids={ids}>
          <path d="M120 128h96v-34l72 56-72 56v-34h-96z" fill={WHITE} />
        </SignPanel>
      )
    case 'sign-fire':
      return (
        <g filter={`url(#${ids.shadow})`}>
          <rect x="115" y="55" width="170" height="190" rx="10" fill={RED} />
          <rect x="125" y="65" width="150" height="170" rx="6" fill="none" stroke={WHITE} strokeWidth="4" />
          <rect x="176" y="112" width="48" height="104" rx="16" fill={WHITE} />
          <rect x="190" y="96" width="20" height="20" rx="3" fill={WHITE} />
          <path d="M184 96h38l12-8" stroke={WHITE} strokeWidth="7" strokeLinecap="round" fill="none" />
          <path d="M206 100c-26 0-36 14-40 34" stroke={WHITE} strokeWidth="6" strokeLinecap="round" fill="none" />
          <rect x="182" y="150" width="36" height="22" rx="3" fill={RED} />
        </g>
      )
    case 'sign-prohibition':
      return (
        <g filter={`url(#${ids.shadow})`}>
          <rect x="110" y="50" width="180" height="200" rx="10" fill={WHITE} />
          <rect x="148" y="140" width="96" height="18" rx="2" fill="#1f2937" />
          <rect x="226" y="140" width="18" height="18" fill="#f97316" />
          <path d="M252 132c6-8 4-16-2-22" stroke="#9ca3af" strokeWidth="4" fill="none" strokeLinecap="round" />
          <circle cx="200" cy="150" r="72" fill="none" stroke={RED} strokeWidth="16" />
          <path d="M149 99l102 102" stroke={RED} strokeWidth="16" />
        </g>
      )
    case 'sign-mandatory':
      return (
        <g filter={`url(#${ids.shadow})`}>
          <circle cx="200" cy="150" r="92" fill="#1e5bb8" />
          <circle cx="200" cy="150" r="82" fill="none" stroke={WHITE} strokeWidth="4" />
          <path d="M146 168c0-36 24-62 54-62s54 26 54 62z" fill={WHITE} />
          <rect x="132" y="166" width="136" height="16" rx="8" fill={WHITE} />
          <rect x="194" y="98" width="12" height="40" rx="5" fill="#1e5bb8" />
        </g>
      )
    case 'sign-warning':
      return (
        <g filter={`url(#${ids.shadow})`} strokeLinejoin="round">
          <path d="M200 52l112 196H88z" fill="#ffd200" stroke="#111827" strokeWidth="14" />
          <rect x="191" y="112" width="18" height="80" rx="8" fill="#111827" />
          <circle cx="200" cy="216" r="11" fill="#111827" />
        </g>
      )
    case 'sign-lifebuoy':
      return (
        <SignPanel fill={GREEN} ids={ids}>
          <circle cx="200" cy="150" r="44" fill="none" stroke={WHITE} strokeWidth="22" />
          <circle cx="200" cy="150" r="44" fill="none" stroke={GREEN} strokeWidth="24" strokeDasharray="12 57.1" />
        </SignPanel>
      )
    case 'flag-signal':
      return (
        <g filter={`url(#${ids.shadow})`}>
          <rect x="96" y="40" width="7" height="230" rx="3" fill="#6b7280" />
          <path d="M103 50h150v96H103z" fill="#ffd200" />
          <path d="M103 50h150L103 146z" fill="#d6001c" />
          <g transform="translate(103 160)">
            {[0, 1, 2, 3].map((r) =>
              [0, 1, 2, 3].map((c) => (
                <rect
                  key={`${r}-${c}`}
                  x={c * 37.5}
                  y={r * 22}
                  width="37.5"
                  height="22"
                  fill={(r + c) % 2 === 0 ? '#1e4fb3' : WHITE}
                />
              )),
            )}
            <rect width="150" height="88" fill="none" stroke="#cbd5e1" />
          </g>
        </g>
      )
    case 'flag-national':
      return (
        <g filter={`url(#${ids.shadow})`}>
          <rect x="86" y="40" width="7" height="230" rx="3" fill="#6b7280" />
          <path d="M93 50c40-10 80 10 120 0s80-10 110 0v150c-30-10-70-10-110 0s-80 10-120 0z" fill={WHITE} stroke="#cbd5e1" />
          <path d="M93 50c40-10 80 10 120 0s80-10 110 0v75c-30-10-70-10-110 0s-80 10-120 0z" fill="#ef3340" />
          <circle cx="135" cy="86" r="22" fill={WHITE} />
          <circle cx="144" cy="86" r="21" fill="#ef3340" />
          {[0, 1, 2, 3, 4].map((i) => {
            const a = (-90 + i * 72) * (Math.PI / 180)
            return <circle key={i} cx={160 + Math.cos(a) * 12} cy={86 + Math.sin(a) * 12} r="3.4" fill={WHITE} />
          })}
        </g>
      )
    case 'flag-custom':
      return (
        <g filter={`url(#${ids.shadow})`}>
          <rect x="86" y="40" width="7" height="230" rx="3" fill="#6b7280" />
          <path d="M93 50c40-12 80 12 120 0s80-12 110 0v140c-30-12-70-12-110 0s-80 12-120 0z" fill={NAVY} />
          <path d="M93 168c40-12 80 12 120 0s80-12 110 0v22c-30-12-70-12-110 0s-80 12-120 0z" fill={RED} />
          <text x="208" y="128" textAnchor="middle" fill={WHITE} fontSize="30" fontWeight="800" fontFamily="system-ui, sans-serif">
            YOUR LOGO
          </text>
        </g>
      )
    case 'stencil-fuel':
    case 'stencil-letters':
      return (
        <g filter={`url(#${ids.shadow})`} transform="rotate(-8 200 150)">
          <rect x="60" y="85" width="280" height="130" rx="6" fill="#f8fafc" stroke="#cbd5e1" />
          <text
            x="200"
            y="172"
            textAnchor="middle"
            fill="#1f2937"
            fontSize={name === 'stencil-fuel' ? 54 : 58}
            fontWeight="900"
            letterSpacing="4"
            fontFamily="Impact, 'Arial Black', system-ui, sans-serif"
          >
            {name === 'stencil-fuel' ? 'FUEL OIL' : 'AB 123'}
          </text>
        </g>
      )
    case 'stencil-logo':
      return (
        <g filter={`url(#${ids.shadow})`}>
          <rect x="105" y="55" width="190" height="190" rx="8" fill="#f8fafc" stroke="#cbd5e1" />
          <g stroke="#1f2937" strokeWidth="14" fill="none" strokeLinecap="round">
            <circle cx="200" cy="96" r="13" />
            <path d="M200 110v100M168 132h64M146 168c4 30 28 46 54 46s50-16 54-46" />
          </g>
          <rect x="105" y="150" width="190" height="5" fill="#f8fafc" />
        </g>
      )
    case 'tape-roll':
      return (
        <g>
          <path d="M210 214c40 4 90 6 130 30l-10 26c-40-20-86-24-128-28z" fill="#3df27a" filter={`url(#${ids.glow})`} />
          <circle cx="190" cy="140" r="86" fill="#4cff86" filter={`url(#${ids.glow})`} />
          <circle cx="190" cy="140" r="86" fill="none" stroke="#a8ffc4" strokeWidth="3" />
          <circle cx="190" cy="140" r="40" fill="#0c2a18" />
          <circle cx="190" cy="140" r="40" fill="none" stroke="#1b5e33" strokeWidth="6" />
          {[52, 62, 72].map((r) => (
            <circle key={r} cx="190" cy="140" r={r} fill="none" stroke="#2fd468" strokeWidth="1.5" opacity="0.7" />
          ))}
        </g>
      )
    case 'tape-strip':
      return (
        <g>
          <rect x="30" y="122" width="340" height="56" rx="4" fill="#4cff86" filter={`url(#${ids.glow})`} />
          {[60, 130, 200, 270].map((x) => (
            <path key={x} d={`M${x} 132l26 18-26 18h18l26-18-26-18z`} fill="#0c2a18" />
          ))}
        </g>
      )
    case 'sticker-logo':
      return (
        <g filter={`url(#${ids.shadow})`} transform="rotate(-12 200 150)">
          <ellipse cx="200" cy="150" rx="128" ry="76" fill={WHITE} />
          <ellipse cx="200" cy="150" rx="114" ry="62" fill="none" stroke={NAVY} strokeWidth="8" />
          <text x="200" y="164" textAnchor="middle" fill={NAVY} fontSize="34" fontWeight="900" fontFamily="system-ui, sans-serif">
            YOUR LOGO
          </text>
          <path d="M300 196c14-4 24-14 28-28-10 2-24 12-28 28z" fill="#e2e8f0" />
        </g>
      )
    case 'sticker-labels':
      return (
        <g filter={`url(#${ids.shadow})`}>
          <rect x="90" y="40" width="220" height="220" rx="8" fill={WHITE} />
          {[0, 1, 2].map((r) =>
            [0, 1].map((c) => (
              <g key={`${r}-${c}`} transform={`translate(${108 + c * 100} ${58 + r * 66})`}>
                <rect width="84" height="52" rx="5" fill={(r + c) % 2 === 0 ? '#ffd200' : NAVY} />
                <rect x="10" y="14" width="64" height="7" rx="3" fill={(r + c) % 2 === 0 ? '#1f2937' : WHITE} />
                <rect x="10" y="29" width="40" height="7" rx="3" fill={(r + c) % 2 === 0 ? '#1f2937' : WHITE} opacity="0.7" />
              </g>
            )),
          )}
        </g>
      )
    case 'lifebuoy':
      return (
        <g filter={`url(#${ids.shadow})`}>
          <circle cx="200" cy="150" r="82" fill="none" stroke="#ff5a1f" strokeWidth="40" />
          <circle cx="200" cy="150" r="82" fill="none" stroke={WHITE} strokeWidth="41" strokeDasharray="22 106.8" strokeDashoffset="11" />
          <circle cx="200" cy="150" r="104" fill="none" stroke="#94a3b8" strokeWidth="4" strokeDasharray="30 10" />
        </g>
      )
    case 'id-plate':
      return (
        <g filter={`url(#${ids.shadow})`}>
          <rect x="70" y="95" width="260" height="110" rx="8" fill={`url(#${ids.metal})`} stroke="#94a3b8" />
          {[
            [86, 111],
            [314, 111],
            [86, 189],
            [314, 189],
          ].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="5" fill="#64748b" />
          ))}
          <text x="200" y="145" textAnchor="middle" fill="#1f2937" fontSize="22" fontWeight="800" fontFamily="system-ui, sans-serif">
            EMERGENCY
          </text>
          <text x="200" y="175" textAnchor="middle" fill="#1f2937" fontSize="22" fontWeight="800" fontFamily="system-ui, sans-serif">
            FIRE PUMP
          </text>
        </g>
      )
  }
}

type ProductArtProps = {
  name: ArtKey
  label: string
  className?: string
  /** Fill the container, cropping the illustration edges instead of letterboxing. */
  cover?: boolean
}

export function ProductArt({ name, label, className, cover = false }: ProductArtProps) {
  const uid = useId().replace(/:/g, '')
  const ids: ArtIds = { shadow: `shadow-${uid}`, glow: `glow-${uid}`, metal: `metal-${uid}` }
  const dark = darkArt.includes(name)
  return (
    <svg
      viewBox="0 0 400 300"
      role="img"
      aria-label={label}
      className={cn('block h-full w-full', className)}
      preserveAspectRatio={cover ? 'xMidYMid slice' : 'xMidYMid meet'}
    >
      <defs>
        <linearGradient id={`bg-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={dark ? '#0d1f17' : '#f3f6fa'} />
          <stop offset="1" stopColor={dark ? '#071510' : '#e4eaf2'} />
        </linearGradient>
        <linearGradient id={ids.metal} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f1f5f9" />
          <stop offset="0.5" stopColor="#cbd5e1" />
          <stop offset="1" stopColor="#e2e8f0" />
        </linearGradient>
        <filter id={ids.shadow} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="7" floodColor="#0b2c55" floodOpacity="0.22" />
        </filter>
        <filter id={ids.glow} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="9" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <rect width="400" height="300" fill={`url(#bg-${uid})`} />
      <Art name={name} ids={ids} />
    </svg>
  )
}

/** Renders a supplied product photo when available, otherwise the SVG illustration. */
export function ProductVisual({
  art,
  image,
  label,
  className,
}: {
  art: ArtKey
  image?: string
  label: string
  className?: string
}) {
  if (image) {
    return <img src={image} alt={label} loading="lazy" decoding="async" className={cn('h-full w-full object-cover', className)} />
  }
  return <ProductArt name={art} label={label} className={className} />
}
