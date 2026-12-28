'use client'

import { useLanguage } from '@/lib/LanguageContext'

// De fem punkterna om trygghet och dataskydd, på startsidan och på sidan
// Säkerhet och dataskydd. Inga märken eller loggor.
//
// Kontrollerat mot plattformen (dashboard-v2) 2026-12-28: databasen ligger i
// Stockholm. AI-tjänsten körs inom EU, men i vilken EU-region som helst
// (lib/ai/bedrock.ts, REGIONER-OCH-LAGRING.md), så skriv aldrig att den
// ligger i Stockholm. AI:n läser de anonyma fritextsvaren för att sammanfatta
// dem (lib/ai/sammanfatta.ts), så skriv aldrig att den bara får sammanställd
// data. Radering 120 dagar efter avslutet: LAGRINGSTIDER.md.
const ICON = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
}

const ICONS = [
  // Databasen
  <svg key="1" {...ICON}><ellipse cx="12" cy="6" rx="7" ry="3" /><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" /></svg>,
  // Anonyma svar
  <svg key="2" {...ICON}><path d="M3 3l18 18" /><path d="M10.6 6.1A10 10 0 0 1 12 6c5 0 9 6 9 6a17 17 0 0 1-2.9 3.4M6.6 7.6C4.4 9.1 3 12 3 12s4 6 9 6a9 9 0 0 0 4.4-1.2" /><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" /></svg>,
  // AI
  <svg key="3" {...ICON}><path d="M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9L12 3.5z" /><path d="M18.5 16.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8z" /></svg>,
  // Avtalet
  <svg key="4" {...ICON}><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v4h4M10 12h5M10 16h5" /></svg>,
  // Raderingen
  <svg key="5" {...ICON}><path d="M4.5 6.5h15M9.5 6.5V4h5v2.5M6.5 6.5l.8 14h9.4l.8-14M10.5 10.5v6M13.5 10.5v6" /></svg>,
]

export default function TrustList() {
  const { t } = useLanguage()
  return (
    <ul className="home-trust-list">
      {([1, 2, 3, 4, 5] as const).map((n, i) => (
        <li key={n}>
          <span className="home-trust-icon">{ICONS[i]}</span>
          {t[`homeTrust${n}`]}
        </li>
      ))}
    </ul>
  )
}
