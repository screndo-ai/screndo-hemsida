'use client'

import { useLanguage } from "@/lib/LanguageContext";
import Navbar from "@/components/Navbar";
import SiteFooter from "@/components/SiteFooter";
import { PageHero } from "@/components/PageShell";

// Integritetspolicyn: samma innehåll som förut, uppställt som startsidans
// integritetsrader (rubrik till vänster, text till höger, hårfina linjer).
function PrivacyContent() {
  const { t } = useLanguage()

  const sections = [
    { title: t.collectTitle, text: t.collectText },
    { title: t.whyTitle, text: t.whyText },
    { title: t.vendorsTitle, text: t.vendorsText },
    { title: t.keepTitle, text: t.keepText },
    { title: t.rightsTitle, text: t.rightsText },
  ]

  return (
    <div style={{ background: "var(--page-bg)", minHeight: "100vh" }}>
      <Navbar />
      <main className="home">
        <PageHero title={t.privacyHeadline} sub={t.lastUpdated} />
        <section className="page-section" style={{ paddingTop: 0 }}>
          <div className="home-wrap">
            <ul className="home-facts privacy-facts" style={{ marginTop: 0 }}>
              {sections.map((s) => (
                <li key={s.title}>
                  <h2>{s.title}</h2>
                  <p>{s.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}

export default function PrivacyPage() {
  return <PrivacyContent />
}
