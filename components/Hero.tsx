'use client'

import { useLanguage } from '@/lib/LanguageContext'
import HeroCarousel from '@/components/HeroCarousel'

export default function Hero() {
  const { t } = useLanguage()

  return (
    <>
      {/* Hero: sloganen som rubrik i Inter Tight (.hero-h1 i globals.css),
          en eller två meningar, en knapp och sist den ändlösa bildraden som
          går ut till sidans vänsterkant. "Från pulsmätning och anonym feedback
          till åtgärd" står i sidtiteln (lib/seo.ts). */}
      <section className="hero-section">
        <div className="hero-text">
          <h1 className="hero-h1">{t.headline1}</h1>
          <p className="hero-subline">{t.subline}</p>
          <a href="/book-intro" className="hero-cta">
            {t.bookIntro}
          </a>
        </div>

        <HeroCarousel />
      </section>
    </>
  )
}
