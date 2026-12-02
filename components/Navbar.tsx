'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useLanguage } from '@/lib/LanguageContext'

// Menyraden: logga, SV/EN, Logga in och Boka intro, och inget annat.
// Undersidorna länkas bara från sidfoten. Allt får plats även på en smal
// telefon (360 px), så det behövs ingen hamburgermeny; måtten krymps i
// globals.css (.nav-*) under 900 px.
export default function Navbar() {
  const { t, lang, setLanguage } = useLanguage()

  return (
    <nav className="navbar">
      <Link href="/" aria-label={t.homeLink} className="nav-logo-link">
        {/* logo-marin.png (logo2.png i marinblått) är 3000x1000; next/image skickar en liten version i
            stället för hela filen, och måtten gör att inget hoppar. */}
        <Image src="/logo-marin.png" alt="Screndo" width={138} height={46} priority sizes="138px" className="navbar-logo" />
      </Link>

      <div className="nav-right">
        <div className="nav-lang">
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

        <a className="nav-login" href="/login">
          {t.login}
        </a>

        <a className="nav-book" href="/book-intro">
          {t.bookIntro}
        </a>
      </div>
    </nav>
  )
}
