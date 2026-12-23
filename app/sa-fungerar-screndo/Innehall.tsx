'use client'

import { PageHero } from "@/components/PageShell";
import { useLanguage } from "@/lib/LanguageContext";

// Det enda en VD eller HR-chef ska ta med sig: Screndo samlar in anonym
// återkoppling, följer upp den och hjälper er att åtgärda, utan att någon
// ser vem som svarade. Pulsmätningen är sättet att samla in; frekvensen
// väljer kunden (varje vecka, varannan eller var fjärde).
//
// Fyra steg i samma kort som startsidans funktioner (färgad yta överst,
// rubrik och en mening under). Färgerna följer startsidans mönster.
const TONER = ["blue", "light", "navy", "light"] as const;

type Kort = { head: string; text: string };

const TEXT: Record<"sv" | "en", {
  title: string;
  sub: string;
  stegLabel: string;
  steg: Kort[];
  anonHead: string;
  anon: Kort[];
  aiHead: string;
  aiGorHead: string;
  aiGor: string[];
  aiGorInteHead: string;
  aiGorInte: string[];
}> = {
  sv: {
    title: "Så fungerar Screndo",
    sub: "Screndo samlar in anonym återkoppling, följer upp den och hjälper er att göra något av den, utan att någon ser vem som svarade.",
    stegLabel: "Fyra steg",
    steg: [
      { head: "Fråga", text: "Medarbetarna får en kort fråga via sms, mejl eller QR-skylt, så ofta som ni väljer." },
      { head: "Svar", text: "De svarar anonymt på under en minut, utan app och utan inloggning." },
      { head: "Resultat", text: "Ni ser läget per avdelning och hur det utvecklas över tid." },
      { head: "Åtgärd", text: "Ni får förslag på vad som är värt att göra, och ser om det hjälpte." },
    ],
    anonHead: "Ingen ser vem som svarade.",
    anon: [
      { head: "Inga små grupper", text: "Inget visas för grupper med färre än fem svar." },
      { head: "Ingen koppling kvar", text: "Kopplingen mellan svar och den som svarade raderas när mätningen stänger." },
      { head: "Rapporter till rätt person", text: "Bara den som ansvarar för Screndo hos er läser, inte chefer." },
    ],
    aiHead: "Vad AI gör, och inte gör.",
    aiGorHead: "AI gör",
    aiGor: ["Sammanfattar fritext utan citat.", "Svarar på frågor om era resultat.", "Föreslår nya frågor och åtgärder."],
    aiGorInteHead: "AI gör inte",
    aiGorInte: ["Bedömer enskilda medarbetare.", "Fattar beslut åt er.", "Tränas på era svar."],
  },
  en: {
    title: "How Screndo works",
    sub: "Screndo collects anonymous feedback, follows it up and helps you act on it, without anyone seeing who answered.",
    stegLabel: "Four steps",
    steg: [
      { head: "Ask", text: "Employees get a short question by text message, email or QR sign, as often as you choose." },
      { head: "Answer", text: "They answer anonymously in under a minute, with no app and no login." },
      { head: "Results", text: "You see how each department is doing and how it develops over time." },
      { head: "Action", text: "You get suggestions on what is worth doing, and see whether it helped." },
    ],
    anonHead: "No one sees who answered.",
    anon: [
      { head: "No small groups", text: "Nothing is shown for groups with fewer than five answers." },
      { head: "No link left", text: "The link between an answer and the person who gave it is deleted when the survey closes." },
      { head: "Reports reach the right person", text: "Only the person responsible for Screndo at your organisation reads them, not managers." },
    ],
    aiHead: "What AI does, and does not do.",
    aiGorHead: "What AI does",
    aiGor: ["Summarises free text without quotes.", "Answers questions about your results.", "Suggests new questions and actions."],
    aiGorInteHead: "What AI never does",
    aiGorInte: ["Assesses individual employees.", "Makes decisions for you.", "Is trained on your answers."],
  },
};

// Linjeikoner (samma stil som startsidans kanaler)
const IKONER = [
  <svg key="grupp" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="9" cy="8.5" r="3" />
    <circle cx="17" cy="9.5" r="2.25" />
    <path d="M3.5 19c.6-3 2.8-4.75 5.5-4.75S13.9 16 14.5 19M15 14.6c2.6-.4 4.7 1.1 5.5 4.4" />
  </svg>,
  <svg key="lank" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1" />
    <path d="M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1" />
    <path d="M4 4l16 16" />
  </svg>,
  <svg key="las" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="5" y="10.5" width="14" height="10" rx="2" />
    <path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3" />
  </svg>,
];

export default function Innehall() {
  const { lang } = useLanguage();
  const t = TEXT[lang];
  return (
    <>
      <PageHero title={t.title} sub={t.sub} />

      <section className="page-section" style={{ paddingTop: 0 }} aria-label={t.stegLabel}>
        <div className="home-wrap">
          <ol className="home-feat-grid home-feat-grid--4" style={{ marginTop: 0 }}>
            {t.steg.map((s, i) => (
              <li key={i} className={`home-feat home-feat--${TONER[i]}`}>
                <div className="home-feat-art">
                  <span className="home-feat-step" aria-hidden="true">
                    {i + 1}
                  </span>
                </div>
                <div className="home-feat-body">
                  <h2>{s.head}</h2>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="page-section page-section--mist" id="anonymitet">
        <div className="home-wrap">
          <h2 className="home-big">{t.anonHead}</h2>
          <ul className="page-cards">
            {t.anon.map((a, i) => (
              <li key={i} className="page-card">
                <span className="home-channel-icon" style={{ background: "#fff" }}>
                  {IKONER[i]}
                </span>
                <h3>{a.head}</h3>
                <p>{a.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="page-section" id="ai">
        <div className="home-wrap">
          <h2 className="home-big">{t.aiHead}</h2>
          <div className="page-cards page-cards--2">
            <div className="page-card">
              <h3>{t.aiGorHead}</h3>
              <ul>
                {t.aiGor.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            <div className="page-card">
              <h3>{t.aiGorInteHead}</h3>
              <ul>
                {t.aiGorInte.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
