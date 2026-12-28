'use client'

import Link from 'next/link'
import type { ReactNode } from 'react'
import { PageHero } from '@/components/PageShell'
import { NoScriptVisible } from '@/components/ProductVisuals'
import { useLanguage } from '@/lib/LanguageContext'

// Mallen för undersidorna i Produkt-menyn: rubrik, en mening och Boka intro,
// en bild av funktionen på ljus yta, texten i rader (rubrik till vänster,
// stycken till höger), eventuellt tre kort, och sist länkar till tre andra
// sidor. Texterna skickas in från sidans Innehall.tsx på rätt språk.

export type Card = { head: string; text: string; id?: string }
export type FeatureText = {
  title: string
  sub: string
  rowsHead: string
  rows: { head: string; paras: string[] }[]
  cardsHead?: string
  cards?: Card[]
}

// Sidorna som går att länka till under Läs vidare. Rubrik och kort text är
// samma som i Produkt-menyn (nav* i LanguageContext).
const PAGES = {
  Pulse: '/ta-pulsen',
  Flow: '/fran-fraga-till-atgard',
  Questions: '/fragor-som-blir-battre',
  Ask: '/fraga-screndo',
  Anon: '/anonymitet',
  Security: '/sakerhet-och-dataskydd',
  Roles: '/roller-och-behorighet',
  Faq: '/vanliga-fragor',
} as const
export type FeatureKey = keyof typeof PAGES

export function MoreLinks({ more }: { more: FeatureKey[] }) {
  const { t } = useLanguage()
  return (
    <section className="page-section page-more" aria-labelledby="las-vidare">
      <div className="home-wrap">
        <h2 className="home-mid" id="las-vidare">{t.pageMore}</h2>
        <ul className="page-more-list">
          {more.map((key) => (
            <li key={key}>
              <Link href={PAGES[key]}>
                <span className="page-more-head">{t[`nav${key}Head`]}</span>
                <span className="page-more-text">{t[`nav${key}Text`]}</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function TextRows({ rows }: { rows: FeatureText['rows'] }) {
  return (
    <div className="page-rows">
      {rows.map((r) => (
        <div key={r.head} className="page-row">
          <h3>{r.head}</h3>
          <div>
            {r.paras.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

export default function FeaturePage({
  text,
  visual,
  wide,
  more,
}: {
  text: FeatureText
  visual: ReactNode
  wide?: boolean
  more: FeatureKey[]
}) {
  const { t } = useLanguage()
  return (
    <>
      <NoScriptVisible />
      <PageHero
        title={text.title}
        sub={text.sub}
        action={<a href="/book-intro" className="hero-cta">{t.bookIntro}</a>}
      />

      <div className="page-section page-section--mist">
        <div className="home-wrap">
          <div className={wide ? undefined : 'page-visual'}>{visual}</div>
        </div>
      </div>

      <section className="page-section" aria-labelledby="sa-fungerar-det">
        <div className="home-wrap">
          <h2 className="home-big" id="sa-fungerar-det">{text.rowsHead}</h2>
          <TextRows rows={text.rows} />
        </div>
      </section>

      {text.cards && (
        <section className="page-section page-section--mist" aria-labelledby="mer-om-det">
          <div className="home-wrap">
            <h2 className="home-big" id="mer-om-det">{text.cardsHead}</h2>
            <ul className="page-cards">
              {text.cards.map((c) => (
                <li key={c.head} className="page-card" id={c.id}>
                  <h3>{c.head}</h3>
                  <p>{c.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <MoreLinks more={more} />
    </>
  )
}
