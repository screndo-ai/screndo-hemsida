'use client'

import Image from 'next/image'
import Link from 'next/link'
import { EN_ROUTES, useLanguage } from '@/lib/LanguageContext'
import Reveal from '@/components/Reveal'
import { openCookieSettings } from '@/components/CookieConsent'
import { LINKEDIN_URL, LOGIN_URL } from '@/lib/seo'

// Sidfoten på alla sidor: först en uppmaning att boka i fullbredd (utom på
// bokningssidan), sedan Screndo-loggan över hela bredden, länkarna i fyra
// kolumner och sist copyright. Utseendet ligger i globals.css (site-*).
//
// logo-marin.png (logo2.png i marinblått, 3000x1000) har transparent marginal runt själva logotypen;
// .home-wordmark beskär bort den så att logotypen fyller bredden kant i kant.

type FooterLink =
  | { kind: 'page'; href: string; label: string }
  | { kind: 'external'; href: string; label: string }
  | { kind: 'cookies'; label: string }

export default function SiteFooter({ cta = true }: { cta?: boolean }) {
  const { t, lang } = useLanguage()

  const columns: { title: string; links: FooterLink[] }[] = [
    {
      title: t.navGroupHow,
      links: [
        { kind: 'page', href: '/sa-fungerar-screndo', label: t.footerHow },
        { kind: 'page', href: '/ta-pulsen', label: t.navPulseHead },
        { kind: 'page', href: '/fran-fraga-till-atgard', label: t.navFlowHead },
        { kind: 'page', href: '/fragor-som-blir-battre', label: t.navQuestionsHead },
        { kind: 'page', href: '/fraga-screndo', label: t.navAskHead },
        { kind: 'page', href: '/pulsmatning-eller-medarbetarenkat', label: t.footerCompare },
      ],
    },
    {
      title: t.navGroupTrust,
      links: [
        { kind: 'page', href: '/anonymitet', label: t.navAnonHead },
        { kind: 'page', href: '/sakerhet-och-dataskydd', label: t.footerSecurity },
        { kind: 'page', href: '/roller-och-behorighet', label: t.navRolesHead },
        { kind: 'page', href: '/vanliga-fragor', label: t.footerFaq },
      ],
    },
    {
      title: t.footerCompany,
      links: [
        { kind: 'page', href: lang === 'en' ? EN_ROUTES['/pris'] : '/pris', label: t.footerPrice },
        { kind: 'page', href: '/om-screndo', label: t.footerAbout },
        { kind: 'page', href: '/book-intro', label: t.footerContact },
        { kind: 'page', href: '/book-intro', label: t.footerBook },
        { kind: 'page', href: LOGIN_URL, label: t.login },
        { kind: 'external', href: LINKEDIN_URL, label: 'LinkedIn' },
      ],
    },
    {
      title: t.footerLegal,
      links: [
        { kind: 'page', href: '/privacy', label: t.footerPrivacy },
        { kind: 'cookies', label: t.footerCookies },
      ],
    },
  ]

  function renderLink(l: FooterLink) {
    switch (l.kind) {
      case 'page':
        return <Link href={l.href}>{l.label}</Link>
      case 'external':
        return (
          <a href={l.href} target="_blank" rel="noopener noreferrer">
            {l.label}
          </a>
        )
      case 'cookies':
        return (
          <button type="button" className="site-footer-linkbtn" onClick={openCookieSettings}>
            {l.label}
          </button>
        )
    }
  }

  return (
    <footer className="home site-footer">
      {cta && (
        <section className="site-cta" aria-labelledby="site-cta-rubrik">
          <div className="home-wrap site-cta-inner">
            <Reveal as="h2" className="home-big" id="site-cta-rubrik">
              {t.homeCtaHeadline}
            </Reveal>
            <Reveal as="p" className="home-lede" delay={140}>
              {t.homeCtaBody}
            </Reveal>
            <Reveal delay={240}>
              <a href="/book-intro" className="hero-cta">
                {t.bookIntro}
              </a>
            </Reveal>
          </div>
        </section>
      )}

      <div className="home-wrap">
        <div className="site-wordmark-wrap">
          <Reveal className="home-wordmark site-wordmark" variant="fade" duration={1200} threshold={0.3}>
            <Image src="/logo-marin.png" alt="Screndo" width={3000} height={1000} sizes="110vw" />
          </Reveal>
        </div>

        <div className="site-footer-cols">
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title} className="site-footer-col">
              <p className="site-footer-h">{col.title}</p>
              <ul>
                {col.links.map((l) => (
                  <li key={l.label}>{renderLink(l)}</li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="site-footer-bottom">
          <span>{t.footerCopyright}</span>
          <span>{t.footerOrigin}</span>
        </div>
      </div>
    </footer>
  )
}
