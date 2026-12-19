import type { ReactNode } from 'react'

export function Arrow({ up = false }: { up?: boolean }) {
  return (
    <svg className="arrow" width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
      <path d={up ? 'M10 18V2M3 9l7-7 7 7' : 'M3 17 17 3M3.5 3H17v13.5'} stroke="currentColor" strokeWidth="1.8" fill="none" />
    </svg>
  )
}

export function Link({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target={href.startsWith('https:') ? '_blank' : undefined} rel="noopener noreferrer">
      {children}<Arrow />
    </a>
  )
}
