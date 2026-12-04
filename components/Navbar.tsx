'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import { EN_ROUTES, useLanguage } from '@/lib/LanguageContext'
import { AnchorLink } from '@/components/FaqLink'

// Svävande toppmeny i samma stil som menyn i inloggningsförslaget: en rundad
// vit rad med logga till vänster, Produkt och Pris (egen sida) i en pill i mitten och
// SV/EN, Logga in och Boka intro till höger. Produkt fäller ned en panel med
// kort till undersidorna. Under 900 px blir mitten och höger en meny som
// fäller ut under raden; Boka intro ligger kvar i raden.
// Rörelsen (panelen glider ned) stängs av med prefers-reduced-motion i
// globals.css (.nav-*).

type Item = { key: 'How' | 'Anon' | 'Ai' | 'Faq'; href: string; anchor?: string }

const PRODUCT: Item[] = [
  { key: 'How', href: '/sa-fungerar-screndo' },
  { key: 'Anon', href: '/sakerhet-och-dataskydd#anonymitet' },
  { key: 'Ai', href: '/sakerhet-och-dataskydd' },
  { key: 'Faq', href: '/#vanliga-fragor', anchor: 'vanliga-fragor' },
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
        <span className="nav-card-head">{t[`nav${item.key}Head`]}</span>
        {withText && <span className="nav-card-text">{t[`nav${item.key}Text`]}</span>}
      </>
    )
    if (item.anchor) {
      return (
        <AnchorLink key={item.key} id={item.anchor} className={className} onNavigate={closeAll}>
          {content}
        </AnchorLink>
      )
    }
    return (
      <Link key={item.key} href={item.href} className={className} onClick={closeAll}>
        {content}
      </Link>
    )
  }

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

      {/* Produkt: kort till undersidorna. Ligger kvar i DOM:en (dold) så att
          den kan glida ned; inert gör den onåbar när den är stängd. */}
      <div
        id="nav-product"
        className={`nav-drop${productOpen ? ' is-open' : ''}`}
        inert={!productOpen}
        onMouseEnter={hoverOpen}
        onMouseLeave={hoverClose}
      >
        {PRODUCT.map((item) => productLink(item, 'nav-card', true))}
      </div>

      {/* Mobil: allt i en lista som fäller ut under raden */}
      <div id="nav-mobile" className={`nav-mobile${mobileOpen ? ' is-open' : ''}`} inert={!mobileOpen}>
        <p className="nav-mobile-label">{t.navProduct}</p>
        {PRODUCT.map((item) => productLink(item, 'nav-mobile-link', false))}
        <Link href={priceHref} className="nav-mobile-link" onClick={closeAll}>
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
