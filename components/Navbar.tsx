'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { EN_ROUTES, useLanguage } from '@/lib/LanguageContext'
import { AnchorLink } from '@/components/FaqLink'

// Svävande toppmeny i samma stil som menyn i inloggningsförslaget: en rundad
// vit rad med logga till vänster, Produkt och Pris (egen sida) i en pill i mitten och
// SV/EN, Logga in och Boka intro till höger. Produkt fäller ned en panel med
// två grupper: Så fungerar det (ankare till startsidans sektioner) och
// Trygghet (säkerhetssidan och vanliga frågor). Under 900 px blir mitten och
// höger en meny som fäller ut under raden, med samma grupper; Boka intro
// ligger kvar i raden.
// Rörelsen (panelen glider ned) stängs av med prefers-reduced-motion i
// globals.css (.nav-*).

type Key = 'Pulse' | 'Flow' | 'Questions' | 'Ask' | 'Anon' | 'Security' | 'Roles' | 'Faq'
// anchor: en sektion på startsidan (glider dit, eller öppnar /#ankare från
// en annan sida). href: en egen sida.
type Item = { key: Key; href?: string; anchor?: string; icon: ReactNode }

// Linjeikoner i samma stil som startsidans (24x24, 1.5 px linje)
const ICON = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
}

const GROUPS: { key: 'How' | 'Trust'; items: Item[] }[] = [
  {
    key: 'How',
    items: [
      { key: 'Pulse', anchor: 'ta-pulsen', icon: <svg {...ICON}><path d="M3 12h4l2.5-6 4 12 2.5-6H21" /></svg> },
      { key: 'Flow', anchor: 'aterkoppling', icon: <svg {...ICON}><path d="M20 12a8 8 0 1 1-2.34-5.66" /><path d="M20 4v4.5h-4.5" /><path d="M8.5 12.5l2.5 2.5 4.5-5" /></svg> },
      { key: 'Questions', anchor: 'fragor-som-blir-battre', icon: <svg {...ICON}><path d="M4 6h12M4 12h12M4 18h7" /><path d="M18 15v6M15 18h6" /></svg> },
      { key: 'Ask', anchor: 'fraga-screndo', icon: <svg {...ICON}><path d="M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9L12 3.5z" /><path d="M18.5 16.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8z" /></svg> },
    ],
  },
  {
    key: 'Trust',
    items: [
      { key: 'Anon', href: '/sakerhet-och-dataskydd#anonymitet', icon: <svg {...ICON}><path d="M3 3l18 18" /><path d="M10.6 6.1A10 10 0 0 1 12 6c5 0 9 6 9 6a17 17 0 0 1-2.9 3.4M6.6 7.6C4.4 9.1 3 12 3 12s4 6 9 6a9 9 0 0 0 4.4-1.2" /><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" /></svg> },
      { key: 'Security', href: '/sakerhet-och-dataskydd', icon: <svg {...ICON}><path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z" /><path d="M9 12l2 2 4-4" /></svg> },
      { key: 'Roles', href: '/sakerhet-och-dataskydd#vem-ser-vad', icon: <svg {...ICON}><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20v-1a5 5 0 0 1 5-5h3a5 5 0 0 1 5 5v1" /><path d="M16 4.3a3.5 3.5 0 0 1 0 7.4M18.5 14.2a5 5 0 0 1 3 4.6V20" /></svg> },
      { key: 'Faq', anchor: 'vanliga-fragor', icon: <svg {...ICON}><circle cx="12" cy="12" r="9" /><path d="M9.6 9.4a2.5 2.5 0 0 1 4.8.8c0 1.7-2.4 2.1-2.4 3.6" /><path d="M12 17h.01" /></svg> },
    ],
  },
]

// Hur länge panelen står kvar när musen lämnar Produkt, så att man hinner
// flytta ned till korten.
const CLOSE_DELAY_MS = 160

export default function Navbar() {
  const { t, lang, setLanguage } = useLanguage()
  // Pris har en egen sida, med en egen adress på engelska.
  const priceHref = lang === 'en' ? EN_ROUTES['/pris'] : '/pris'
  const [productOpen, setProductOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  // När panelen precis öppnades av musen ska klicket som följer inte stänga den.
  const hoverOpenedAt = useRef(0)

  const closeAll = useCallback(() => {
    setProductOpen(false)
    setMobileOpen(false)
  }, [])

  // Länkarna stänger menyn själva. Escape och klick utanför stänger också.
  useEffect(() => {
    if (!productOpen && !mobileOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      const wasProduct = productOpen
      closeAll()
      if (wasProduct) document.getElementById('nav-product-button')?.focus()
      else document.getElementById('nav-menu-button')?.focus()
    }
    const onPointer = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) closeAll()
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
    }
  }, [productOpen, mobileOpen, closeAll])

  // Med mus öppnas Produkt också när man håller över den.
  const canHover = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches
  const hoverOpen = () => {
    if (!canHover()) return
    if (closeTimer.current) clearTimeout(closeTimer.current)
    setProductOpen((o) => {
      if (!o) hoverOpenedAt.current = Date.now()
      return true
    })
  }
  const hoverClose = () => {
    if (!canHover()) return
    if (closeTimer.current) clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => setProductOpen(false), CLOSE_DELAY_MS)
  }
  useEffect(() => () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
  }, [])

  const productLink = (item: Item, className: string, withText: boolean) => {
    const content = (
      <>
        <span className="nav-card-icon">{item.icon}</span>
        <span className="nav-card-body">
          <span className="nav-card-head">{t[`nav${item.key}Head`]}</span>
          {withText && <span className="nav-card-text">{t[`nav${item.key}Text`]}</span>}
        </span>
      </>
    )
    if (item.anchor) {
      return (
        <AnchorLink id={item.anchor} className={className} onNavigate={closeAll}>
          {content}
        </AnchorLink>
      )
    }
    return (
      <Link href={item.href!} className={className} onClick={closeAll}>
        {content}
      </Link>
    )
  }

  // Grupperna med rubrik och en lista med fyra länkar; samma i panelen och
  // i mobilmenyn. Rubrikens id kopplar listan till den (aria-labelledby).
  const groups = (where: 'drop' | 'mobile') =>
    GROUPS.map((g) => (
      <div key={g.key} className="nav-group">
        <p className="nav-group-label" id={`nav-${where}-${g.key}`}>
          {t[`navGroup${g.key}`]}
        </p>
        <ul aria-labelledby={`nav-${where}-${g.key}`}>
          {g.items.map((item) => (
            <li key={item.key}>
              {productLink(item, where === 'drop' ? 'nav-card' : 'nav-mobile-link', where === 'drop')}
            </li>
          ))}
        </ul>
      </div>
    ))

  const langSwitch = (
    <div className="nav-lang" role="group" aria-label={t.navLanguage}>
      <button
        type="button"
        onClick={() => setLanguage('sv')}
        aria-pressed={lang === 'sv'}
        className={lang === 'sv' ? 'is-active' : undefined}
      >
        SV
      </button>
      <span aria-hidden="true">/</span>
      <button
        type="button"
        onClick={() => setLanguage('en')}
        aria-pressed={lang === 'en'}
        className={lang === 'en' ? 'is-active' : undefined}
      >
        EN
      </button>
    </div>
  )

  return (
    <header ref={headerRef} className="nav-wrap">
      <nav className="navbar" aria-label={t.navMain}>
        <Link href="/" aria-label={t.homeLink} className="nav-logo-link" onClick={closeAll}>
          {/* logo-marin.png (logo2.png i marinblått) är 3000x1000; next/image skickar en liten version i
              stället för hela filen, och måtten gör att inget hoppar. */}
          <Image src="/logo-marin.png" alt="Screndo" width={138} height={46} priority sizes="138px" className="navbar-logo" />
        </Link>

        <div className="nav-pill">
          <button
            id="nav-product-button"
            type="button"
            className="nav-pill-item"
            aria-expanded={productOpen}
            aria-controls="nav-product"
            onClick={() => setProductOpen((o) => (o && Date.now() - hoverOpenedAt.current < 500 ? true : !o))}
            onMouseEnter={hoverOpen}
            onMouseLeave={hoverClose}
          >
            {t.navProduct}
            <svg className="nav-chevron" viewBox="0 0 12 12" aria-hidden="true">
              <path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <Link href={priceHref} className="nav-pill-item" onClick={closeAll}>
            {t.navPrice}
          </Link>
        </div>

        <div className="nav-right">
          {langSwitch}
          <a className="nav-login" href="/login">
            {t.login}
          </a>
          <a className="nav-book" href="/book-intro">
            {t.bookIntro}
          </a>
          <button
            id="nav-menu-button"
            type="button"
            className="nav-menu-button"
            aria-expanded={mobileOpen}
            aria-controls="nav-mobile"
            aria-label={mobileOpen ? t.navMenuClose : t.navMenuOpen}
            onClick={() => setMobileOpen((o) => !o)}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>
        </div>
      </nav>

      {/* Produkt: två grupper med fyra punkter var. Ligger kvar i DOM:en
          (dold) så att den kan glida ned; inert gör den onåbar när den är
          stängd. */}
      <div
        id="nav-product"
        className={`nav-drop${productOpen ? ' is-open' : ''}`}
        inert={!productOpen}
        onMouseEnter={hoverOpen}
        onMouseLeave={hoverClose}
      >
        {groups('drop')}
      </div>

      {/* Mobil: samma grupper och Pris i en lista som fäller ut under raden.
          Den kan skrollas om den är högre än skärmen (data-lenis-prevent låter
          den skrolla själv). */}
      <div
        id="nav-mobile"
        className={`nav-mobile${mobileOpen ? ' is-open' : ''}`}
        inert={!mobileOpen}
        data-lenis-prevent
      >
        {groups('mobile')}
        <Link href={priceHref} className="nav-mobile-link nav-mobile-price" onClick={closeAll}>
          <span className="nav-card-head">{t.navPrice}</span>
        </Link>
        <div className="nav-mobile-foot">
          <a className="nav-mobile-login" href="/login">
            {t.login}
          </a>
          {langSwitch}
        </div>
      </div>
    </header>
  )
}
