'use client'

import { PageHero } from "@/components/PageShell";
import { useLanguage } from "@/lib/LanguageContext";

// Prissidan (/pris och /en/pricing): rubrik, underrubrik och det som ingår i
// ett stort vitt kort med bockar. Inget belopp, inga avtalsvillkor.
//
// Varje punkt är kontrollerad mot plattformen (dashboard-v2) 2026-12-04.
// Borttaget: Rapporter (ingen rapport eller export finns, Exportera.tsx är
// inte byggd) och förbättring av frågorna som AI-stöd (frågeförslagen är en
// fast regel, fragebatteriets_forslag). Personuppgiftsbiträdesavtal står inte
// med. Tillagt: QR-skyltar per avdelning (QrSkylt.tsx), resultat per
// avdelning och svar på frågor i chatten (Fråga Screndo). Personlig uppstart:
// Screndo lägger upp kunden, avdelningarna och den första ansvarige
// (superadmin/ny-kund).
const TEXT: Record<"sv" | "en", { title: string; sub: string; label: string; items: string[] }> = {
  sv: {
    title: "Pris",
    sub: "Ett pris per anställd och månad. Allt ingår.",
    label: "Det här ingår",
    items: [
      "Anonyma pulsmätningar",
      "Anonym rapportering via länk och QR-skylt",
      "Utskick via sms och mejl",
      "QR-skyltar att skriva ut för varje avdelning",
      "Resultat för varje avdelning och för hela organisationen",
      "AI-stöd med sammanfattningar av svaren, svar på frågor om resultaten, förslag på åtgärder och stöd för mål och uppföljning",
      "Uppföljning av åtgärder och mål",
      "eNPS",
      "Uppladdning av tidigare undersökningar",
      "Alla användare för HR och chefer",
      "Personlig uppstart",
      "Support via mejl",
    ],
  },
  en: {
    title: "Pricing",
    sub: "One price per employee and month. Everything is included.",
    label: "What is included",
    items: [
      "Anonymous pulse surveys",
      "Anonymous reporting via link and QR sign",
      "Send-outs by text message and email",
      "Printable QR signs for every department",
      "Results for every department and for the whole organisation",
      "AI support with summaries of the answers, answers to questions about the results, suggested actions and support for goals and follow-up",
      "Follow-up of actions and goals",
      "eNPS",
      "Upload of previous surveys",
      "All users for HR and managers",
      "Personal onboarding",
      "Support by email",
    ],
  },
};

export default function Innehall() {
  const { lang, t: common } = useLanguage();
  const t = TEXT[lang];
  return (
    <>
      <PageHero title={t.title} sub={t.sub} />

      <section className="page-section home-price" style={{ paddingTop: 0 }}>
        <div className="home-wrap">
          <div className="home-price-card" style={{ marginTop: 0 }}>
            <h2 className="home-price-label">{t.label}</h2>
            <ul className="home-price-list">
              {t.items.map((item) => (
                <li key={item}>
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <circle cx="10" cy="10" r="10" />
                    <path d="M6 10.4l2.6 2.6L14 7.6" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
            <a href="/book-intro" className="hero-cta home-price-cta">
              {common.bookIntro}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
