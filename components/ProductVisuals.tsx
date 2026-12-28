'use client'

import type { ComponentProps } from 'react'
import { useLanguage } from '@/lib/LanguageContext'
import Reveal from '@/components/Reveal'

// Illustrationerna av plattformen: trendkurvan, flödet i fem steg,
// frågeexemplet och chatten. Startsidan (HomeSections.tsx) och undersidorna
// (FeaturePage.tsx) visar samma. Texterna ligger i LanguageContext (home*),
// utseendet i globals.css (home-*).

// Samma rörelse överallt på startsidan: kort sträcka, 600 ms, mjuk utgång,
// och 90 ms mellan element som kommer efter varandra. En gång per
// sidvisning, och ingen rörelse med prefers-reduced-motion (globals.css).
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)'
const DURATION = 600
export const STAGGER = 90

export function R(props: ComponentProps<typeof Reveal>) {
  return <Reveal duration={DURATION} easing={EASE} distance={16} {...props} />
}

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

export function TrendChart() {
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

// Flödet i fem steg på en linje (på mobil uppifrån och ned). Steg två bär
// "Ingen app, ingen inloggning".
export function FlowSteps() {
  const { t } = useLanguage()
  const flow = [1, 2, 3, 4, 5] as const
  return (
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
  )
}

// Frågeexemplet: en bild (aria-hidden), texten bredvid säger samma sak.
export function QuestionMock() {
  const { t } = useLanguage()
  return (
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
  )
}

// Exempel på en konversation med Fråga Screndo, också en bild.
export function ChatMock() {
  const { t } = useLanguage()
  return (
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
  )
}

// Utan JavaScript ska allt synas direkt.
export function NoScriptVisible() {
  return (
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
  )
}
