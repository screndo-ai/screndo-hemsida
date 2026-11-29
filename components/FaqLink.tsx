'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type Lenis from 'lenis'

// Länken "Vanliga frågor" i sidfoten och under funktionskorten. Frågorna ligger på
// startsidan (#vanliga-fragor). På startsidan glider sidan dit med Lenis och
// stannar under menyraden; från en undersida går länken till /#vanliga-fragor,
// och scroll-margin-top i globals.css håller avståndet under menyn.
export const FAQ_HREF = '/#vanliga-fragor'
const MENYNS_HOJD = 64
const LUFT = 24

export function scrollToFaq(): boolean {
  const el = document.getElementById('vanliga-fragor')
  if (!el) return false
  const lenis = (window as Window & { __lenis?: Lenis }).__lenis
  const offset = -(MENYNS_HOJD + LUFT)
  if (lenis) lenis.scrollTo(el, { offset })
  else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + offset, behavior: 'smooth' })
  history.replaceState(null, '', FAQ_HREF)
  return true
}

export default function FaqLink({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  return (
    <Link
      href={FAQ_HREF}
      onClick={(e) => {
        if (pathname === '/' && scrollToFaq()) e.preventDefault()
      }}
    >
      {children}
    </Link>
  )
}
