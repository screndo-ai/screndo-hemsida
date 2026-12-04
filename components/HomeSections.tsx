'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef } from 'react'
import { useLanguage } from '@/lib/LanguageContext'
import Reveal from '@/components/Reveal'
import FeatureArt, { type FeatureArtKey } from '@/components/FeatureArt'
import FaqLink from '@/components/FaqLink'

// Startsidan under heron, i den ordning en besökare behöver den:
//   1. Värdet och Gallup: vad som står på spel och vad det ger.
//   2. Situationen: det mesta händer mellan undersökningarna.
//   3. Flödet: hur Screndo är med från frågan till uppföljningen.
//   4. Det här gör Screndo: de nio korten.
//   5. Forskningen.
// Vanliga frågor (app/page.tsx) och uppmaningen att boka (SiteFooter)
// kommer efter. Pris har en egen sida (/pris) och integriteten står på
// /sakerhet-och-dataskydd.
// Mått, färger och avstånd ligger i globals.css (klasserna home-*). Texterna
// ligger i LanguageContext (home*). Scrollanimationerna går via Reveal (en
// gång per element, när det kommer in i bild) och stängs av med
// prefers-reduced-motion.

// Gallups Q12-metaanalys 2024 (11:e upplagan), kontrollerad december 2026:
// medianskillnaden mellan arbetsgrupper i översta och nedersta kvartilen
// för engagemang. 23 % lönsamhet, 18 % produktivitet (försäljning), 78 %
// frånvaro.
const GALLUP_META = 'https://www.gallup.com/workplace/321725/employee-engagement-meta-analysis-brief.aspx'

// Funktionskorten i visningsordning, efter flödet: samla in, se, förstå,
// agera, bli bättre, lita på. Ytornas färg följer ett mönster som upprepas
// var fjärde kort (blå, ljus, mörkblå, turkos), så att inget kort har samma
// färg som kortet bredvid eller ovanför, oavsett om rutnätet har 3, 2 eller
// 1 kort per rad.
const FEATURES: FeatureArtKey[] = ['A', 'I', 'B', 'C', 'D', 'F', 'G', 'E', 'H']
const FEATURE_TONES = ['blue', 'light', 'navy', 'teal'] as const

// Enkla linjeikoner för flödets fem steg (24x24, 1.5 px linje).
const ICON = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}
const FLOW_ICONS = [
  // Frågan går ut
  <svg key="1" viewBox="0 0 24 24" aria-hidden="true" {...ICON}>
    <path d="M21 3L10 14" />
    <path d="M21 3l-6.5 18-4.5-7-7-4.5L21 3z" />
  </svg>,
  // Medarbetarna svarar
  <svg key="2" viewBox="0 0 24 24" aria-hidden="true" {...ICON}>
    <rect x="6.5" y="2.75" width="11" height="18.5" rx="2.5" />
    <path d="M10.5 18h3" />
  </svg>,
  // Ni ser läget
  <svg key="3" viewBox="0 0 24 24" aria-hidden="true" {...ICON}>
    <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
  </svg>,
  // Ni får förslag
  <svg key="4" viewBox="0 0 24 24" aria-hidden="true" {...ICON}>
    <path d="M9 18h6M10 21h4" />
    <path d="M12 3a6 6 0 0 0-3.6 10.8c.6.5 1.1 1.3 1.1 2.2h5c0-.9.5-1.7 1.1-2.2A6 6 0 0 0 12 3z" />
  </svg>,
  // Ni följer upp
  <svg key="5" viewBox="0 0 24 24" aria-hidden="true" {...ICON}>
    <path d="M20 12a8 8 0 1 1-2.34-5.66" />
    <path d="M20 4v4.5h-4.5" />
    <path d="M8.5 12.5l2.5 2.5 4.5-5" />
  </svg>,
]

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

// Funktionskorten: färgad yta med illustration överst, rubrik och en kort
// undertext under. Korten glider in nedifrån, lite förskjutet efter
// varandra i varje rad, och illustrationen gör en liten rörelse när kortet
// kommer in (.home-feat.is-in i globals.css). En gång per sidvisning, och
// ingen rörelse med prefers-reduced-motion.
function FeatureGrid() {
  const { t } = useLanguage()
  return (
    <ul className="home-feat-grid">
      {FEATURES.map((key, i) => (
        <Reveal
          as="li"
          key={key}
          className={`home-feat home-feat--${FEATURE_TONES[i % FEATURE_TONES.length]}`}
          distance={24}
          duration={550}
          delay={(i % 3) * 90}
          easing="cubic-bezier(0.16, 1, 0.3, 1)"
          threshold={0.15}
        >
          <div className="home-feat-art">
            <FeatureArt k={key} />
          </div>
          <div className="home-feat-body">
            <h3>{t[`homeFeat${key}Head`]}</h3>
            <p>{t[`homeFeat${key}Text`]}</p>
          </div>
        </Reveal>
      ))}
    </ul>
  )
}

export default function HomeSections() {
  const { t } = useLanguage()

  const gallup = [1, 2, 3] as const
  const situation = [1, 2, 3] as const
  const flow = [1, 2, 3, 4, 5] as const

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

      {/* 1. Värdet och Gallup. Överst rubrik, text och meningen om kulturen
          till vänster, bilden till höger. Under det tre stora, lätta
          siffror från Gallup med tunna linjer emellan, som räknas upp när
          de kommer in i bild. */}
      <section className="home-section home-value">
        <div className="home-wrap">
          <div className="home-transition-grid">
            <div>
              <Reveal as="h2" className="home-big">{t.homeValueHeadline}</Reveal>
              <Reveal as="p" className="home-lede home-value-body" delay={140}>{t.homeValueBody}</Reveal>
              <Reveal as="p" className="home-value-culture" delay={240}>{t.homeValueCulture}</Reveal>
            </div>
            <Reveal className="home-transition-photo" variant="fade" duration={1100} delay={120}>
              <Image
                src="/wallpaperblur.jpg"
                alt={t.homeValueImageAlt}
                fill
                sizes="(max-width: 900px) calc(100vw - 2 * clamp(16px, 5vw, 72px)), 46vw"
                style={{ objectFit: 'cover', objectPosition: '50% 40%' }}
              />
            </Reveal>
          </div>

          <div className="home-gallup">
            <Reveal as="h3" className="home-gallup-head">{t.homeGallupHeadline}</Reveal>
            <ul className="home-gallup-stats">
              {gallup.map((n, i) => (
                <Reveal as="li" key={n} variant="fade" duration={900} delay={i * 120}>
                  <span className="home-gallup-n">
                    <CountUp value={t[`homeGallup${n}Value`]} />
                  </span>
                  <p>{t[`homeGallup${n}Text`]}</p>
                </Reveal>
              ))}
            </ul>
            <p className="home-gallup-note">
              {t.homeGallupNote}{' '}
              <a href={GALLUP_META} target="_blank" rel="noopener noreferrer">{t.homeGallupSource}</a>
            </p>
          </div>
        </div>
      </section>

      {/* 2. Situationen: kort och igenkännbart, tre vita kort på ljusblått
          (samma kort som på undersidorna, .page-card) */}
      <section className="home-section home-situation" style={{ background: 'var(--home-mist)' }}>
        <div className="home-wrap">
          <Reveal as="h2" className="home-big" style={{ maxWidth: '900px' }}>{t.homeSituationHeadline}</Reveal>
          <Reveal as="p" className="home-lede" delay={140} style={{ marginTop: '24px' }}>{t.homeSituationBody}</Reveal>
          <ul className="page-cards">
            {situation.map((n, i) => (
              <Reveal as="li" key={n} className="page-card" delay={i * 110} duration={800}>
                <h3>{t[`homeSituation${n}Head`]}</h3>
                <p>{t[`homeSituation${n}Text`]}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. Flödet: fem steg på en linje (på mobil uppifrån och ned). Steg
          två bär "Ingen app, ingen inloggning". */}
      <section className="home-section home-flow">
        <div className="home-wrap">
          <Reveal as="h2" className="home-big">{t.homeFlowHeadline}</Reveal>
          <Reveal as="p" className="home-lede" delay={140} style={{ marginTop: '24px' }}>{t.homeFlowBody}</Reveal>
          <ol className="home-flow-steps">
            {flow.map((n, i) => (
              <Reveal as="li" key={n} delay={i * 100} duration={700}>
                <span className="home-flow-icon">{FLOW_ICONS[i]}</span>
                <h3>{t[`homeFlow${n}Head`]}</h3>
                {n === 2 && <span className="home-flow-badge">{t.homeFlow2Badge}</span>}
                <p>{t[`homeFlow${n}Text`]}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 4. Vad Screndo gör: nio kort med illustration, rubrik och undertext */}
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

      {/* 6. Forskning, oförändrad: bilden glider in från vänster, texten
          tonar in. Ingen luft ovanför, den finns redan under korten. */}
      <section className="home-section" style={{ paddingTop: 0 }}>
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

    </div>
  )
}
