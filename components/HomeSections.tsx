'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef } from 'react'
import { useLanguage } from '@/lib/LanguageContext'
import Reveal from '@/components/Reveal'
import FeatureArt, { type FeatureArtKey } from '@/components/FeatureArt'
import FaqLink from '@/components/FaqLink'

// Startsidan under heron. Ordningen: hur medarbetarna svarar (ingen app,
// ingen inloggning), kärnbudskapet (från svar till åtgärd), Gallups siffror
// om engagemang, funktionerna (de nio korten), pris, forskningen och sist
// integriteten. Uppmaningen att boka ligger i
// SiteFooter, samma på alla sidor.
// Mått, färger och avstånd ligger i globals.css (klasserna home-*). Texterna
// ligger i LanguageContext (home*). Scrollanimationerna går via Reveal (en
// gång per element, när det kommer in i bild).

// Gallups egna sidor för siffrorna i "Engagerade medarbetare" (kontrollerade
// december 2026). 12 %: Europa, data från 2025 i rapporten från 2026.
// 23 %: median för skillnaden mellan översta och nedersta kvartilen i
// Q12-metaanalysen 2024. 70 %: chefens andel av variationen i teamens
// engagemang.
const GALLUP = {
  europe: 'https://www.gallup.com/workplace/697850/state-of-the-global-workplace-regional-data.aspx',
  meta: 'https://www.gallup.com/workplace/321725/employee-engagement-meta-analysis-brief.aspx',
  manager: 'https://www.gallup.com/workplace/285674/improve-employee-engagement-workplace.aspx',
}

// Det som ingår i priset, kontrollerat mot plattformen (dashboard-v2).
const PRICE_ITEMS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] as const

// Funktionskorten i visningsordning, efter flödet: samla in, se, förstå,
// agera, bli bättre, lita på. Ytornas färg följer ett mönster som upprepas
// var fjärde kort (blå, ljus, mörkblå, turkos), så att inget kort har samma
// färg som kortet bredvid eller ovanför, oavsett om rutnätet har 3, 2 eller
// 1 kort per rad.
const FEATURES: FeatureArtKey[] = ['A', 'I', 'B', 'C', 'D', 'F', 'G', 'E', 'H']
const FEATURE_TONES = ['blue', 'light', 'navy', 'teal'] as const

// Enkla linjeikoner för frågekanalerna (24x24, 1.5 px linje).
const CHANNEL_ICONS = {
  sms: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="6.5" y="2.75" width="11" height="18.5" rx="2.5" />
      <path d="M10.5 18h3" />
    </svg>
  ),
  mail: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="5.25" width="18" height="13.5" rx="2" />
      <path d="M3.5 6.5l8.5 6.25 8.5-6.25" />
    </svg>
  ),
  qr: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3.5" y="3.5" width="6.5" height="6.5" rx="1" />
      <rect x="14" y="3.5" width="6.5" height="6.5" rx="1" />
      <rect x="3.5" y="14" width="6.5" height="6.5" rx="1" />
      <path d="M14 14h2.5v2.5H14zM18.5 14h2M14 18.5h2M18 18v2.5h2.5" />
    </svg>
  ),
}

// Räknar lugnt upp från 0 till värdet när siffran kommer in i bild.
// "45 %" blir 0 % → 45 %; allt efter siffran (mellanslag, %) står kvar.
// Servern renderar slutvärdet; uppräkningen skriver bara om texten.
function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    const match = value.match(/^(\d+)(.*)$/)
    if (!el || !match || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const target = Number(match[1])
    const suffix = match[2]
    let raf = 0
    el.textContent = `0${suffix}`
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        const start = performance.now()
        const DURATION = 1400
        const frame = (now: number) => {
          const t = Math.min(1, (now - start) / DURATION)
          el.textContent = `${Math.round(target * (1 - Math.pow(1 - t, 3)))}${suffix}`
          if (t < 1) raf = requestAnimationFrame(frame)
        }
        raf = requestAnimationFrame(frame)
      },
      { threshold: 0.4 },
    )
    observer.observe(el)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [value])

  // key: nytt span (och ny textnod) när värdet byts, t.ex. vid språkbyte.
  return <span ref={ref} key={value}>{value}</span>
}

// Kvadratiska funktionskort utan animation: färgad yta med illustration
// överst, rubrik och en kort undertext under, alltid synliga.
function FeatureGrid() {
  const { t } = useLanguage()
  return (
    <ul className="home-feat-grid">
      {FEATURES.map((key, i) => (
        <li key={key} className={`home-feat home-feat--${FEATURE_TONES[i % FEATURE_TONES.length]}`}>
          <div className="home-feat-art">
            <FeatureArt k={key} />
          </div>
          <div className="home-feat-body">
            <h3>{t[`homeFeat${key}Head`]}</h3>
            <p>{t[`homeFeat${key}Text`]}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}

export default function HomeSections() {
  const { t } = useLanguage()

  const facts = [
    [t.homeTrust1Title, t.homeTrust1Text],
    [t.homeTrust2Title, t.homeTrust2Text],
    [t.homeTrust3Title, t.homeTrust3Text],
    [t.homeTrust4Title, t.homeTrust4Text],
    [t.homeTrust5Title, t.homeTrust5Text],
  ]
  const channels = [
    { key: 'sms', head: t.homeChannelSmsHead, text: t.homeChannelSmsText },
    { key: 'mail', head: t.homeChannelMailHead, text: t.homeChannelMailText },
    { key: 'qr', head: t.homeChannelQrHead, text: t.homeChannelQrText },
  ] as const

  return (
    <div className="home">
      {/* Utan JavaScript ska allt synas direkt. */}
      <noscript>
        <style
          dangerouslySetInnerHTML={{
            __html: '[data-reveal]{opacity:1!important;transform:none!important}',
          }}
        />
      </noscript>

      {/* 2. Ingen app, ingen inloggning: högt upp, tre kanaler i rad med
          enkla linjeikoner, ljusblå. Luft ovanför så att bildraden inte går
          rakt in i den ljusblå ytan. */}
      <section className="home-section home-channels-section home-after-hero" style={{ background: 'var(--home-mist)' }}>
        <div className="home-wrap">
          <Reveal as="h2" className="home-big" style={{ maxWidth: '900px' }}>{t.homeChannelsHeadline}</Reveal>
          <Reveal as="p" className="home-lede" delay={140} style={{ marginTop: '24px' }}>{t.homeChannelsBody}</Reveal>
          <ul className="home-channels">
            {channels.map(({ key, head, text }, i) => (
              <Reveal as="li" key={key} delay={i * 110} duration={800}>
                <span className="home-channel-icon">{CHANNEL_ICONS[key]}</span>
                <h3>{head}</h3>
                <p>{text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. Kärnbudskapet: återkopplingen leder till handling. Rubrik, text
          och tre steg till vänster, bilden till höger (på mobil under). */}
      <section className="home-section home-transition">
        <div className="home-wrap home-transition-grid">
          <div>
            <Reveal as="h2" className="home-big">{t.homeActionHeadline}</Reveal>
            <Reveal as="p" className="home-lede" delay={140}>{t.homeActionBody}</Reveal>
            <ol className="home-steps">
              {([1, 2, 3] as const).map((n, i) => (
                <Reveal as="li" key={n} delay={220 + i * 110} duration={800}>
                  <span className="home-step-n" aria-hidden="true">{n}</span>
                  <div>
                    <h3>{t[`homeAction${n}Head`]}</h3>
                    <p>{t[`homeAction${n}Text`]}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
          <Reveal className="home-transition-photo" variant="fade" duration={1100} delay={120}>
            <Image
              src="/wallpaperblur.jpg"
              alt={t.homeTransitionImageAlt}
              fill
              sizes="(max-width: 900px) calc(100vw - 2 * clamp(16px, 5vw, 72px)), 46vw"
              style={{ objectFit: 'cover', objectPosition: '50% 40%' }}
            />
          </Reveal>
        </div>
      </section>

      {/* 4. Engagerade medarbetare: tre marinblå kort med Gallups siffror,
          källorna en gång under korten. */}
      <section className="home-section home-eng" style={{ paddingTop: 0 }}>
        <div className="home-wrap">
          <Reveal as="h2" className="home-big">{t.homeEngHeadline}</Reveal>
          <Reveal as="p" className="home-lede" delay={140} style={{ marginTop: '24px' }}>{t.homeEngBody}</Reveal>
          <ul className="home-eng-grid">
            {([1, 2, 3] as const).map((n, i) => (
              <Reveal as="li" className="home-eng-card" key={n} delay={i * 110} duration={800}>
                <span className="home-eng-n">
                  <CountUp value={t[`homeEng${n}Value`]} />
                </span>
                <p>{t[`homeEng${n}Text`]}</p>
              </Reveal>
            ))}
          </ul>
          <p className="home-eng-source">
            {t.homeEngSource}{' '}
            <a href={GALLUP.europe} target="_blank" rel="noopener noreferrer">{t.homeEngSourceA}</a>,{' '}
            <a href={GALLUP.meta} target="_blank" rel="noopener noreferrer">{t.homeEngSourceB}</a>,{' '}
            <a href={GALLUP.manager} target="_blank" rel="noopener noreferrer">{t.homeEngSourceC}</a>.
          </p>
        </div>
      </section>

      {/* 5. Vad Screndo gör: nio kvadratiska kort med illustration, rubrik
          och undertext. Ingen animation på korten. */}
      <section className="home-section home-features" style={{ paddingTop: 0 }}>
        <div className="home-wrap">
          <Reveal as="h2" className="home-big">{t.homeFeaturesHeadline}</Reveal>
          <Reveal as="p" className="home-lede" delay={140} style={{ marginTop: '24px' }}>{t.homeFeaturesIntro}</Reveal>
          <FeatureGrid />
          <p className="home-lede home-readmore">
            <Link href="/sa-fungerar-screndo">{t.homeReadMore}</Link> {t.homeReadMoreOr}{' '}
            <FaqLink>{t.homeReadMoreFaq}</FaqLink>.
          </p>
        </div>
      </section>

      {/* 6. Pris: rubrik och underrubrik centrerade, det som ingår i ett
          stort vitt kort med bockar, och Boka intro under. Inget belopp. */}
      <section id="pris" className="home-section home-price" style={{ background: 'var(--home-mist)' }}>
        <div className="home-wrap">
          <Reveal as="h2" className="home-big">{t.homePriceHeadline}</Reveal>
          <Reveal as="p" className="home-lede" delay={140}>{t.homePriceSub}</Reveal>
          <Reveal className="home-price-card" delay={200} duration={900}>
            <h3 className="home-price-label">{t.homePriceListLabel}</h3>
            <ul className="home-price-list">
              {PRICE_ITEMS.map((n) => (
                <li key={n}>
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <circle cx="10" cy="10" r="10" />
                    <path d="M6 10.4l2.6 2.6L14 7.6" />
                  </svg>
                  {t[`homePrice${n}`]}
                </li>
              ))}
            </ul>
            <a href="/book-intro" className="hero-cta home-price-cta">
              {t.bookIntro}
            </a>
          </Reveal>
        </div>
      </section>

      {/* 7. Forskning: bilden glider in från vänster, texten tonar in. Full
          marginal ovanför, eftersom den följer den ljusblå prissektionen. */}
      <section className="home-section">
        <div className="home-wrap home-research">
          {/* Lugn rörelse: kort sträcka, mjuk utgång (ease-out cubic) */}
          <Reveal className="home-photo" variant="left" distance={16} duration={1100} easing="cubic-bezier(0.33, 1, 0.68, 1)">
            <Image
              src="/hskolan.jpg"
              alt={t.homeResearchImageAlt}
              fill
              sizes="(max-width: 900px) calc(100vw - 2 * clamp(16px, 5vw, 72px)), min(665px, 46vw)"
              style={{ objectFit: 'cover', objectPosition: '50% 50%' }}
            />
          </Reveal>
          <div>
            <Reveal as="h2" className="home-big" variant="fade" duration={900} delay={120}>{t.homeResearchHeadline}</Reveal>
            <Reveal as="p" className="home-lede" variant="fade" duration={900} delay={260} style={{ marginTop: '24px' }}>
              {t.homeResearchBody}
            </Reveal>
          </div>
        </div>
      </section>

      {/* 8. Integritet: raderna tonar in en i taget. Vanliga frågor följer
          efter (components/Faq.tsx, i app/page.tsx). */}
      <section className="home-section">
        <div className="home-wrap">
          <Reveal as="h2" className="home-big" style={{ maxWidth: '900px' }}>{t.homeTrustHeadline}</Reveal>
          <ul className="home-facts">
            {facts.map(([title, text], i) => (
              <Reveal as="li" key={title} variant="fade" duration={700} delay={i * 110}>
                <b>{title}</b>
                <span>{text}</span>
              </Reveal>
            ))}
          </ul>
          <p className="home-lede home-readmore">
            <Link href="/sakerhet-och-dataskydd">{t.homeTrustMore}</Link>
          </p>
        </div>
      </section>
    </div>
  )
}
