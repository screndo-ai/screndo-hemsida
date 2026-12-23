'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, type ComponentProps } from 'react'
import { useLanguage } from '@/lib/LanguageContext'
import Reveal from '@/components/Reveal'
import FeatureArt, { type FeatureArtKey } from '@/components/FeatureArt'
import FaqLink, { scrollToAnchor } from '@/components/FaqLink'

// Startsidan under heron, i den ordning en besökare behöver den:
//   2. Insikter: vad Screndo ger, för varje avdelning och hela organisationen.
//   3. Driv skapar resultat: Gallups siffror och slutsatsen att följa löpande.
//   4. Det mesta händer mellan undersökningarna: en tidslinje över ett år.
//   5. Ta pulsen: trender per avdelning, stiliserad kurva.
//   6. Anonym feedback som leder till handling: flödet i fem steg.
//   7. Frågor som blir bättre och 8. Fråga Screndo, bredvid varandra.
//   9. Sluta gissa: de nio korten.
//  10. Forskningen.
// Heron (1) ligger i Hero.tsx, vanliga frågor (11) i app/page.tsx och
// avslutningen med Boka intro (12) i SiteFooter.
//
// Varje påstående är kontrollerat mot plattformen (dashboard-v2) 2026-12-04:
// frågeförslagen är en fast regel (fragebatteriets_forslag) som föreslår fler
// frågor ur frågebanken i ett område med lågt eller sjunkande resultat, och
// HR-ansvarig väljer "Bara nästa mätning" eller "Lägg till löpande". Fråga
// Screndo (lib/ai/chattsvar.ts) svarar utifrån de senaste mätningarna per
// avdelning och avslutar med ett konkret förslag; chefer får bara sina
// avdelningar. Utvecklingen över tid visas för hela organisationen och en
// avdelning i taget, och Hem visar när ett område sjunker i en avdelning.
//
// Mått, färger och avstånd ligger i globals.css (klasserna home-*). Texterna
// ligger i LanguageContext (home*).
//
// Ankarna som Produkt-menyn (Navbar.tsx) leder till: #ta-pulsen (spalten
// med rubriken), #aterkoppling (sektionen, som börjar vid rubriken),
// #fragor-som-blir-battre och #fraga-screndo (korten). Ankarna sitter på
// element som inte flyttas av inrörelsen, så att läget blir rätt direkt.
// scroll-margin-top i globals.css håller dem under menyn.

// Samma rörelse överallt på startsidan: kort sträcka, 600 ms, mjuk utgång,
// och 90 ms mellan element som kommer efter varandra. En gång per
// sidvisning, och ingen rörelse med prefers-reduced-motion (globals.css).
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)'
const DURATION = 600
const STAGGER = 90

function R(props: ComponentProps<typeof Reveal>) {
  return <Reveal duration={DURATION} easing={EASE} distance={16} {...props} />
}

// Gallups Q12-metaanalys 2024 (11:e upplagan), kontrollerad december 2026:
// medianskillnaden mellan arbetsgrupper i översta och nedersta kvartilen
// för engagemang. 23 % lönsamhet, 18 % produktivitet (försäljning), 78 %
// frånvaro. Kontrollerad igen 2026-12-23. (Produktivitet mätt i produktion
// och bedömningar är 14 % i samma studie, därför står det försäljning.)
const GALLUP_META = 'https://www.gallup.com/workplace/321725/employee-engagement-meta-analysis-brief.aspx'

// Funktionskorten i visningsordning, efter flödet: samla in, se, förstå,
// agera, bli bättre, lita på. Ytornas färg följer ett mönster som upprepas
// var fjärde kort (blå, ljusblå, mörkblå, ljusblå), så att inget kort har
// samma färg som kortet bredvid eller ovanför. Med 2 kort per rad byter
// tredje och fjärde kortet plats på färgen (globals.css, .home-features).
const FEATURES: FeatureArtKey[] = ['A', 'I', 'B', 'C', 'D', 'F', 'G', 'E', 'H']
const FEATURE_TONES = ['blue', 'light', 'navy', 'light'] as const

// Enkla linjeikoner (24x24, 1.5 px linje).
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

// En liten gnista: Screndos förslag i frågeexemplet och avsändaren i chatten.
const SPARK = (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...ICON}>
    <path d="M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9L12 3.5z" />
    <path d="M18.5 16.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8z" />
  </svg>
)

// Gallups siffror i sektion 3 (Q12-metaanalysen 2024, se GALLUP_META).
// Procenttecknet sätts mindre och tätt intill siffran (.home-drive-pct).
const DRIVE = [23, 18, 78] as const
const COUNT_MS = 1200

// De tre siffrorna med etikett. När listan kommer in i bild räknas alla tre
// upp från 0 samtidigt (1,2 s, mjuk utgång) och de tunna linjerna mellan
// kolumnerna växer fram uppifrån (globals.css, .home-drive-stats.is-in).
// En gång per sidvisning. Servern och den som har valt minskad rörelse får
// slutvärdena och linjerna direkt.
function DriveStats() {
  const { t } = useLanguage()
  const listRef = useRef<HTMLUListElement>(null)
  const numRefs = useRef<(HTMLSpanElement | null)[]>([])

  useEffect(() => {
    const list = listRef.current
    if (!list || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const nums = numRefs.current
    nums.forEach((el) => {
      if (el) el.textContent = '0'
    })
    // Linjerna döljs först när JavaScript har tagit över (data-anim).
    list.dataset.anim = ''
    let raf = 0
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        list.classList.add('is-in')
        const start = performance.now()
        const frame = (now: number) => {
          const p = Math.min(1, (now - start) / COUNT_MS)
          const eased = 1 - Math.pow(1 - p, 3)
          nums.forEach((el, i) => {
            if (el) el.textContent = String(Math.round(DRIVE[i] * eased))
          })
          if (p < 1) raf = requestAnimationFrame(frame)
        }
        raf = requestAnimationFrame(frame)
      },
      { threshold: 0.35 },
    )
    observer.observe(list)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <ul className="home-drive-stats" ref={listRef}>
      {DRIVE.map((value, i) => (
        <li key={value}>
          <p className="home-drive-n">
            <span
              ref={(el) => {
                numRefs.current[i] = el
              }}
            >
              {value}
            </span>
            <span className="home-drive-pct">%</span>
          </p>
          <p className="home-drive-label">{t[`homeDrive${(i + 1) as 1 | 2 | 3}Head`]}</p>
        </li>
      ))}
    </ul>
  )
}

// Den stiliserade trendkurvan i sektion 5. Påhittade värden utan skala: en
// kurva för hela organisationen och en för en avdelning som sjunker en tid
// och sedan vänder uppåt. Punkterna ligger i en ruta på 520x220.
const CHART_W = 520
const CHART_H = 220
const ORG = [150, 144, 146, 137, 132, 126, 118, 111, 102]
const DEPT = [112, 122, 144, 170, 186, 172, 138, 102, 70]
const DROP_AT = 3

function chartX(i: number) {
  return 16 + (i * (CHART_W - 32)) / (ORG.length - 1)
}

// Mjuk linje genom punkterna (kvadratiska kurvor mellan mittpunkterna).
function smoothPath(ys: number[]) {
  const pts = ys.map((y, i) => [chartX(i), y] as const)
  let d = `M${pts[0][0]},${pts[0][1]}`
  for (let i = 1; i < pts.length - 1; i++) {
    const mx = (pts[i][0] + pts[i + 1][0]) / 2
    const my = (pts[i][1] + pts[i + 1][1]) / 2
    d += ` Q${pts[i][0]},${pts[i][1]} ${mx},${my}`
  }
  const last = pts[pts.length - 1]
  return `${d} T${last[0]},${last[1]}`
}

function TrendChart() {
  const { t } = useLanguage()
  return (
    <R className="home-pulse-chart" role="img" aria-label={t.homePulseChartAlt} delay={STAGGER}>
      <div className="home-pulse-chart-head" aria-hidden="true">
        <span className="home-pulse-chart-title">{t.homePulseChartTitle}</span>
        <ul className="home-pulse-legend">
          <li className="is-org">{t.homePulseChartOrg}</li>
          <li className="is-dept">{t.homePulseChartDept}</li>
        </ul>
      </div>
      {/* Kurvorna och punkten där avdelningen sjunker. SVG:n behåller sina
          proportioner, så punkten kan placeras i procent av rutan. */}
      <div className="home-pulse-plot" aria-hidden="true">
        <svg className="home-pulse-svg" viewBox={`0 0 ${CHART_W} ${CHART_H}`}>
          {[40, 100, 160].map((y) => (
            <line key={y} x1="0" x2={CHART_W} y1={y} y2={y} className="home-pulse-grid" />
          ))}
          <line x1="0" x2={CHART_W} y1={CHART_H - 0.5} y2={CHART_H - 0.5} className="home-pulse-base" />
          <path d={smoothPath(ORG)} className="home-pulse-line is-org" pathLength={1} />
          <path d={smoothPath(DEPT)} className="home-pulse-line is-dept" pathLength={1} />
        </svg>
        <span
          className="home-pulse-marker"
          style={{
            left: `${(chartX(DROP_AT) / CHART_W) * 100}%`,
            top: `${(DEPT[DROP_AT] / CHART_H) * 100}%`,
          }}
        />
      </div>
      <p className="home-pulse-notice" aria-hidden="true">
        <span className="home-pulse-notice-icon">
          <svg viewBox="0 0 24 24" {...ICON}>
            <path d="M4 7l6 6 4-4 6 6" />
            <path d="M20 10v5h-5" />
          </svg>
        </span>
        {t.homePulseChartNotice}
      </p>
    </R>
  )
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
        <R
          as="li"
          key={key}
          className={`home-feat home-feat--${FEATURE_TONES[i % FEATURE_TONES.length]}`}
          distance={24}
          delay={(i % 3) * STAGGER}
          threshold={0.15}
        >
          <div className="home-feat-art">
            <FeatureArt k={key} />
          </div>
          <div className="home-feat-body">
            <h3>{t[`homeFeat${key}Head`]}</h3>
            <p>{t[`homeFeat${key}Text`]}</p>
          </div>
        </R>
      ))}
    </ul>
  )
}

// Den som kommer till startsidan med ett ankare (från menyn på en annan
// sida, eller en delad länk) ska hamna på rätt sektion även om något ovanför
// hinner ändra höjd medan sidan laddar. Läget rättas en gång om det inte
// stämmer, men inte om besökaren redan har börjat skrolla själv.
function useAnchorOnArrival() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (!id || !document.getElementById(id)) return
    let touched = false
    const stop = () => { touched = true }
    const events = ['wheel', 'touchstart', 'keydown'] as const
    events.forEach((e) => window.addEventListener(e, stop, { passive: true }))
    const fix = () => {
      const el = document.getElementById(id)
      if (touched || !el) return
      if (Math.abs(el.getBoundingClientRect().top - 100) > 6) scrollToAnchor(id)
    }
    const timers = [setTimeout(fix, 450), setTimeout(fix, 1300)]
    return () => {
      timers.forEach(clearTimeout)
      events.forEach((e) => window.removeEventListener(e, stop))
    }
  }, [])
}

export default function HomeSections() {
  const { t } = useLanguage()
  useAnchorOnArrival()

  const between = [1, 2, 3, 4] as const
  const pulse = [1, 2, 3, 4] as const
  const flow = [1, 2, 3, 4, 5] as const

  return (
    <div className="home">
      {/* Utan JavaScript ska allt synas direkt. */}
      <noscript>
        <style
          dangerouslySetInnerHTML={{
            __html:
              '[data-reveal],.home-timeline li,.home-feat-art svg{opacity:1!important;transform:none!important}' +
              '.home-timeline::before,.home-insight-bars span,.home-q-bar span{transform:none!important}' +
              '.home-pulse-line{stroke-dashoffset:0!important}.home-pulse-marker,.home-pulse-notice{opacity:1!important}',
          }}
        />
      </noscript>

      {/* 2. Insikter: rubrik och text till vänster, bilden till höger.
          Meningen om kulturen ligger i ett vitt kort som svävar över
          bildens nedre hörn, med små staplar som växer. */}
      <section className="home-section home-insight">
        <div className="home-wrap home-insight-grid">
          <div>
            <R as="h2" className="home-big">{t.homeInsightHeadline}</R>
            <R as="p" className="home-lede home-insight-body" delay={STAGGER}>{t.homeInsightBody}</R>
          </div>
          <div className="home-insight-media">
            <R className="home-insight-photo" variant="fade">
              <Image
                src="/wallpaperblur.jpg"
                alt={t.homeInsightImageAlt}
                fill
                sizes="(max-width: 900px) calc(100vw - 2 * clamp(16px, 5vw, 72px)), 46vw"
                style={{ objectFit: 'cover', objectPosition: '50% 40%' }}
              />
            </R>
            <R className="home-insight-card" delay={STAGGER * 3}>
              <span className="home-insight-bars" aria-hidden="true">
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <span key={i} style={{ height: `${30 + i * 14}%` }} />
                ))}
              </span>
              <p>{t.homeInsightCulture}</p>
            </R>
          </div>
        </div>
      </section>

      {/* 3. Driv skapar resultat: ett marinblått band med rubrik och en
          mening, tre stora siffror med etikett, en rad om vad Gallup har
          jämfört (så att siffrorna aldrig läses som Screndos resultat),
          slutsatsen och sist källan på en rad. */}
      <section className="home-section home-drive">
        <div className="home-wrap">
          <div className="home-drive-head">
            <R as="h2" className="home-big">{t.homeDriveHeadline}</R>
            <R as="p" className="home-lede" delay={STAGGER}>{t.homeDriveBody}</R>
          </div>
          <DriveStats />
          <p className="home-drive-compare">{t.homeDriveCompare}</p>
          <R className="home-drive-conclusion">
            <p>{t.homeDriveConclusion}</p>
          </R>
          <p className="home-drive-source">
            <a href={GALLUP_META} target="_blank" rel="noopener noreferrer">
              {t.homeDriveSource}
            </a>
          </p>
        </div>
      </section>

      {/* 4. Det mesta händer mellan undersökningarna: ett år som en linje
          mellan två årliga enkäter, med det som hinner hända däremellan. Linjen
          ritas från vänster när den kommer in i bild (.is-in). */}
      <section className="home-section home-between">
        <div className="home-wrap">
          <R as="h2" className="home-big">{t.homeBetweenHeadline}</R>
          <R as="p" className="home-lede" delay={STAGGER} style={{ marginTop: '24px' }}>{t.homeBetweenBody}</R>
          <R as="ol" className="home-timeline" variant="none" threshold={0.3} aria-label={t.homeBetweenLabel}>
            <li className="is-survey">
              <span className="home-tl-dot" aria-hidden="true" />
              <h3>{t.homeBetweenStartHead}</h3>
              <p>{t.homeBetweenStartText}</p>
            </li>
            {between.map((n) => (
              <li key={n} className={n === 4 ? 'is-cost' : undefined}>
                <span className="home-tl-dot" aria-hidden="true" />
                <h3>{t[`homeBetween${n}Head`]}</h3>
                <p>{t[`homeBetween${n}Text`]}</p>
              </li>
            ))}
            <li className="is-survey">
              <span className="home-tl-dot" aria-hidden="true" />
              <h3>{t.homeBetweenEndHead}</h3>
              <p>{t.homeBetweenEndText}</p>
            </li>
          </R>
        </div>
      </section>

      {/* 5. Ta pulsen: text och fyra korta rader till vänster, en stiliserad
          trendkurva i ett vitt kort till höger. Ingen riktig data. */}
      <section className="home-section home-pulse">
        <div className="home-wrap home-pulse-grid">
          <div id="ta-pulsen">
            <R as="h2" className="home-big">{t.homePulseHeadline}</R>
            <R as="p" className="home-lede" delay={STAGGER} style={{ marginTop: '24px' }}>{t.homePulseBody}</R>
            <ul className="home-pulse-list">
              {pulse.map((n, i) => (
                <R as="li" key={n} delay={STAGGER * (i + 2)}>
                  {t[`homePulse${n}`]}
                </R>
              ))}
            </ul>
          </div>
          <TrendChart />
        </div>
      </section>

      {/* 6. Flödet: fem steg på en linje (på mobil uppifrån och ned). Steg
          två bär "Ingen app, ingen inloggning". */}
      <section className="home-section home-flow" id="aterkoppling">
        <div className="home-wrap">
          <R as="h2" className="home-big">{t.homeFlowHeadline}</R>
          <R as="p" className="home-lede" delay={STAGGER} style={{ marginTop: '24px' }}>{t.homeFlowBody}</R>
          <ol className="home-flow-steps">
            {flow.map((n, i) => (
              <R as="li" key={n} delay={i * STAGGER}>
                <span className="home-flow-icon">{FLOW_ICONS[i]}</span>
                <h3>{t[`homeFlow${n}Head`]}</h3>
                {n === 2 && <span className="home-flow-badge">{t.homeFlow2Badge}</span>}
                <p>{t[`homeFlow${n}Text`]}</p>
              </R>
            ))}
          </ol>
        </div>
      </section>

      {/* 7 och 8: två egna sektioner i vita kort, bredvid varandra på dator
          och under varandra på mobil. Exemplen är bilder (aria-hidden);
          texten ovanför säger samma sak. */}
      <div className="home-section home-smart">
        <div className="home-wrap home-smart-grid">
          <R as="section" className="home-smart-card" variant="fade" id="fragor-som-blir-battre" aria-labelledby="fragor-som-blir-battre-rubrik">
            <h2 className="home-mid" id="fragor-som-blir-battre-rubrik">{t.homeQuestionsHeadline}</h2>
            <p className="home-smart-text">{t.homeQuestionsBody}</p>
            <div className="home-q-mock" aria-hidden="true">
              <div className="home-q-asked">
                <div className="home-q-meta">
                  <span>{t.homeQuestionsArea}</span>
                  <span className="home-q-trend">
                    <svg viewBox="0 0 24 24" {...ICON}>
                      <path d="M12 5v14M6 13l6 6 6-6" />
                    </svg>
                    {t.homeQuestionsTrend}
                  </span>
                </div>
                <p>{t.homeQuestionsAsked}</p>
                <span className="home-q-bar">
                  <span />
                </span>
              </div>
              <div className="home-q-suggest">
                <span className="home-q-label">
                  <span className="home-q-spark">{SPARK}</span>
                  {t.homeQuestionsSuggestLabel}
                </span>
                <p>{t.homeQuestionsSuggest}</p>
                <span className="home-q-actions">
                  <span className="home-q-btn">{t.homeQuestionsOnce}</span>
                  <span className="home-q-btn is-primary">{t.homeQuestionsAdd}</span>
                </span>
              </div>
            </div>
          </R>

          <R as="section" className="home-smart-card" variant="fade" id="fraga-screndo" delay={STAGGER} aria-labelledby="fraga-screndo-rubrik">
            <h2 className="home-mid" id="fraga-screndo-rubrik">{t.homeAskHeadline}</h2>
            <p className="home-smart-text">{t.homeAskBody}</p>
            <div className="home-chat" aria-hidden="true">
              {([1, 2] as const).map((n) => (
                <div key={n} className="home-chat-pair">
                  <R as="p" className="home-chat-q" delay={STAGGER * (n * 2 - 1)}>{t[`homeAskQ${n}`]}</R>
                  <R className="home-chat-a" delay={STAGGER * n * 2}>
                    <span className="home-chat-avatar">{SPARK}</span>
                    <p>{t[`homeAskA${n}`]}</p>
                  </R>
                </div>
              ))}
              <div className="home-chat-input">
                <span>{t.homeAskInput}</span>
                <span className="home-chat-send">
                  <svg viewBox="0 0 24 24" {...ICON}>
                    <path d="M12 19V5M6 11l6-6 6 6" />
                  </svg>
                </span>
              </div>
            </div>
          </R>
        </div>
      </div>

      {/* 9. Sluta gissa: nio kort med illustration, rubrik och undertext */}
      <section className="home-section home-features">
        <div className="home-wrap">
          <R as="h2" className="home-big">{t.homeFeaturesHeadline}</R>
          <R as="p" className="home-lede" delay={STAGGER} style={{ marginTop: '24px' }}>{t.homeFeaturesIntro}</R>
          <FeatureGrid />
          <p className="home-lede home-readmore">
            <Link href="/sa-fungerar-screndo">{t.homeReadMore}</Link> {t.homeReadMoreOr}{' '}
            <FaqLink>{t.homeReadMoreFaq}</FaqLink>.
          </p>
        </div>
      </section>

      {/* 10. Forskning: bilden glider in från vänster, texten tonar in. */}
      <section className="home-section home-research-band">
        <div className="home-wrap home-research">
          <R className="home-photo" variant="left">
            <Image
              src="/hskolan.jpg"
              alt={t.homeResearchImageAlt}
              fill
              sizes="(max-width: 900px) calc(100vw - 2 * clamp(16px, 5vw, 72px)), min(665px, 46vw)"
              style={{ objectFit: 'cover', objectPosition: '50% 50%' }}
            />
          </R>
          <div>
            <R as="h2" className="home-big" variant="fade" delay={STAGGER}>{t.homeResearchHeadline}</R>
            <R as="p" className="home-lede" variant="fade" delay={STAGGER * 2} style={{ marginTop: '24px' }}>
              {t.homeResearchBody}
            </R>
          </div>
        </div>
      </section>
    </div>
  )
}
