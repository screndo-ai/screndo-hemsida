'use client'

import { useEffect, useRef, useSyncExternalStore } from 'react'
import { useLanguage } from '@/lib/LanguageContext'

function loadAnalytics() {
  if (typeof window === 'undefined') return
  const script = document.createElement('script')
  script.src = 'https://www.googletagmanager.com/gtag/js?id=G-DKZ8FQJKZ6'
  script.async = true
  document.head.appendChild(script)
  script.onload = () => {
    const w = window as Window & { dataLayer?: unknown[] }
    w.dataLayer = w.dataLayer || []
    function gtag(...args: unknown[]) { w.dataLayer!.push(args) }
    gtag('js', new Date())
    gtag('config', 'G-DKZ8FQJKZ6')
  }
}

// Samtycket sparas i localStorage och läses som en extern källa
// (useSyncExternalStore). På servern och i första renderingen visas ingen
// banner ("pending"); sedan visas den om inget val finns.
const CONSENT_KEY = 'cookie_consent'
const CONSENT_EVENT = 'cookie-consent-change'

function subscribeConsent(onChange: () => void) {
  window.addEventListener('storage', onChange)
  window.addEventListener(CONSENT_EVENT, onChange)
  return () => {
    window.removeEventListener('storage', onChange)
    window.removeEventListener(CONSENT_EVENT, onChange)
  }
}

function readConsent(): string {
  try {
    return localStorage.getItem(CONSENT_KEY) ?? 'none'
  } catch {
    return 'none'
  }
}

// "Cookieinställningar" i sidfoten: glöm valet och visa bannern igen.
// data-consent på <html> döljer annars bannern (skriptet i layout.tsx).
export function openCookieSettings() {
  try {
    localStorage.removeItem(CONSENT_KEY)
  } catch {}
  document.documentElement.removeAttribute('data-consent')
  window.dispatchEvent(new Event(CONSENT_EVENT))
}

export default function CookieConsent() {
  const { t } = useLanguage()
  // Servern ritar bannern ("none"), så att texten finns i HTML:en och syns
  // direkt i stället för först när JavaScript har laddats. Den som redan
  // har valt får den dold redan innan första ritningen av skriptet i
  // layout.tsx (html[data-consent], se globals.css), och efter laddningen
  // tas den bort här.
  const consent = useSyncExternalStore(subscribeConsent, readConsent, () => 'none')

  // Bannern ligger fast över sidans nederkant. Så länge den syns får sidan
  // lika mycket luft nertill, så att sidfotens länkar inte hamnar under den,
  // och scroll-padding gör att en länk man tabbar till (eller som scrollas
  // fram) hamnar ovanför bannern.
  const bannerRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = bannerRef.current
    if (consent !== 'none' || !el) return
    // Den mjuka scrollningen (SmoothScroll.tsx) mäter sidans höjd på nytt
    // först när innehållet ändrar storlek, och luften räknas inte dit. Utan
    // resize() kommer man då inte ner till sidfotens sista länkar.
    const lenis = () => (window as Window & { __lenis?: { resize: () => void } }).__lenis
    const update = () => {
      document.body.style.paddingBottom = `${el.offsetHeight}px`
      document.documentElement.style.scrollPaddingBottom = `${el.offsetHeight}px`
      lenis()?.resize()
    }
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => {
      ro.disconnect()
      document.body.style.paddingBottom = ''
      document.documentElement.style.scrollPaddingBottom = ''
      lenis()?.resize()
    }
  }, [consent])

  // Ladda statistiken först efter ett godkännande (även vid nästa besök).
  useEffect(() => {
    if (consent === 'accepted') loadAnalytics()
  }, [consent])

  function choose(value: 'accepted' | 'declined') {
    try {
      localStorage.setItem(CONSENT_KEY, value)
    } catch {}
    window.dispatchEvent(new Event(CONSENT_EVENT))
  }

  function accept() {
    choose('accepted')
  }

  function decline() {
    choose('declined')
  }

  if (consent !== 'none') return null

  return (
    <div
      ref={bannerRef}
      className="cookie-banner"
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 9999,
        background: "var(--surface)",
        borderTop: "1px solid var(--surface-line)",
        padding: "20px 48px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <p style={{ color: "#6B6B6B", fontSize: "14px", margin: 0 }}>
        {t.cookieText}
      </p>
      <div className="cookie-buttons" style={{ display: "flex", gap: "12px", flexShrink: 0 }}>
        <button
          onClick={accept}
          style={{
            background: "var(--ink)",
            color: "#fff",
            fontWeight: 600,
            borderRadius: "100px",
            padding: "10px 24px",
            fontSize: "14px",
            border: "none",
            cursor: "pointer",
            fontFamily: "inherit",
          }}
        >
          {t.cookieAccept}
        </button>
        <button
          onClick={decline}
          style={{
            background: "transparent",
            border: "1.5px solid #ECECEC",
            color: "var(--ink)",
            borderRadius: "100px",
            padding: "10px 24px",
            fontSize: "14px",
            cursor: "pointer",
            fontFamily: "inherit",
          }}
        >
          {t.cookieDecline}
        </button>
      </div>
    </div>
  )
}
