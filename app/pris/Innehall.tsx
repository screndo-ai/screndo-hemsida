'use client'

import { TextRows } from "@/components/FeaturePage";
import { PageHero } from "@/components/PageShell";
import { useLanguage } from "@/lib/LanguageContext";

// Prissidan (/pris och /en/pricing): rubrik, underrubrik och det som ingår i
// ett stort vitt kort med bockar. Inget belopp, inga avtalsvillkor.
//
// Varje punkt är kontrollerad mot plattformen (dashboard-v2) 2026-12-12.
// Automatiska utskick: schemaläggaren (pg_cron, api/jobb). QR-skylt per
// avdelning: QrSkylt.tsx. Trender: Utveckling över tid under Resultat och eNPS
// per kvartal. Sammanfattningar av fritexten: lib/ai/lage.ts. Förslag på
// åtgärder: Rekommenderad åtgärd per mätning och Föreslå åtgärd. Uppföljning:
// Mål lägger in uppföljningsfrågan i nästa utskick och visar om siffran rör
// sig. Frågebanken bygger på Karasek & Theorell och AFS (0150, 0152).
// Uppladdning: Om er, Historik. Personlig uppstart: superadmin/ny-kund.
const TEXT: Record<"sv" | "en", {
  title: string;
  sub: string;
  label: string;
  items: string[];
  rowsHead: string;
  rows: { head: string; paras: string[] }[];
}> = {
  sv: {
    title: "Pris",
    sub: "Ett pris per anställd och månad. Allt ingår.",
    label: "Det här ingår",
    items: [
      "En egen plattform där ni ser läget och följer upp",
      "Anonyma pulsmätningar som går ut automatiskt",
      "Utskick via sms, mejl och QR-skyltar för varje avdelning",
      "Anonym rapportering av problem, när som helst",
      "Resultat per avdelning och för hela organisationen",
      "Trender över tid och eNPS",
      "Sammanfattningar av fritextsvaren",
      "Fråga Screndo: ställ frågor om era resultat",
      "Förslag på åtgärder, mål och uppföljning av om det hjälpte",
      "Frågor som bygger på forskning om arbetsmiljö",
      "Uppladdning av tidigare undersökningar",
      "Personlig uppstart och support via mejl",
    ],
    rowsHead: "Så fungerar priset",
    rows: [
      {
        head: "Alla funktioner från början",
        paras: ["Priset räknas per anställd och månad, och ni får hela Screndo. Det finns inga olika paket att välja mellan."],
      },
      {
        head: "Uppstarten görs tillsammans",
        paras: ["Vi hjälper er att lägga in medarbetare och avdelningar, sätter upp de första frågorna med er och ser till att allt fungerar innan första utskicket."],
      },
      {
        head: "Så får ni ett pris",
        paras: ["Boka ett intro, så visar vi Screndo och går igenom hur många ni är och hur ni vill nå medarbetarna. Sedan får ni ett pris för er organisation."],
      },
    ],
  },
  en: {
    title: "Pricing",
    sub: "One price per employee and month. Everything is included.",
    label: "What is included",
    items: [
      "Your own platform to see where you stand and follow up",
      "Anonymous pulse surveys sent automatically",
      "Delivery by SMS, email and QR posters for each department",
      "Anonymous reporting of problems, any time",
      "Results for each department and the whole organisation",
      "Trends over time and eNPS",
      "Summaries of free-text answers",
      "Ask Screndo: ask questions about your results",
      "Suggested actions, goals and follow-up on whether it helped",
      "Questions grounded in workplace research",
      "Upload of previous surveys",
      "Personal onboarding and email support",
    ],
    rowsHead: "How pricing works",
    rows: [
      {
        head: "All features from the start",
        paras: ["The price is per employee and month, and you get all of Screndo. There are no different plans to choose between."],
      },
      {
        head: "We set it up together",
        paras: ["We help you add employees and departments, set up the first questions with you and make sure everything works before the first send-out."],
      },
      {
        head: "How you get a price",
        paras: ["Book an intro and we will show you Screndo and go through how many you are and how you want to reach employees. Then you get a price for your organisation."],
      },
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

      <section className="page-section" style={{ paddingTop: 0 }} aria-labelledby="sa-fungerar-priset">
        <div className="home-wrap">
          <h2 className="home-big" id="sa-fungerar-priset">{t.rowsHead}</h2>
          <TextRows rows={t.rows} />
        </div>
      </section>
    </>
  );
}
