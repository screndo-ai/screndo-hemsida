'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type Lenis from 'lenis'

// Länkar till ankare på startsidan: vanliga frågor (#vanliga-fragor) och
// pris (#pris). På startsidan glider sidan dit med Lenis och stannar under
// den svävande menyn; från en undersida går länken till /#ankare, och
// scroll-margin-top i globals.css håller avståndet under menyn.
export const FAQ_HREF = '/#vanliga-fragor'
// Menyn svävar 12 px under fönstrets överkant och är 64 px hög.
const MENYNS_UNDERKANT = 76
const LUFT = 24

export function scrollToAnchor(id: string): boolean {
  const el = document.getElementById(id)
  if (!el) return false
  const lenis = (window as Window & { __lenis?: Lenis }).__lenis
  const offset = -(MENYNS_UNDERKANT + LUFT)
  // Med prefers-reduced-motion hoppar sidan direkt i stället för att glida.
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (lenis) lenis.scrollTo(el, { offset, immediate: reduce })
  else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + offset, behavior: reduce ? 'auto' : 'smooth' })
  history.replaceState(null, '', `/#${id}`)
  return true
}

export function scrollToFaq(): boolean {
  return scrollToAnchor('vanliga-fragor')
}

export function AnchorLink({
  id,
  children,
  className,
  onNavigate,
}: {
  id: string
  children: React.ReactNode
  className?: string
  onNavigate?: () => void
}) {
  const pathname = usePathname()
  return (
    <Link
      href={`/#${id}`}
      className={className}
      onClick={(e) => {
        onNavigate?.()
        if (pathname === '/' && scrollToAnchor(id)) e.preventDefault()
      }}
    >
      {children}
    </Link>
  )
}

export default function FaqLink({ children }: { children: React.ReactNode }) {
  return <AnchorLink id="vanliga-fragor">{children}</AnchorLink>
}
