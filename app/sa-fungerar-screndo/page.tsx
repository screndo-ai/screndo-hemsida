import PageShell, { PageHero } from "@/components/PageShell";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/sa-fungerar-screndo");

// Det enda en VD eller HR-chef ska ta med sig: Screndo samlar in anonym
// återkoppling, följer upp den och hjälper er att åtgärda, utan att någon
// ser vem som svarade. Pulsmätningen är sättet att samla in; frekvensen
// väljer kunden (varje vecka, varannan eller var fjärde).

// Fyra steg i samma kort som startsidans funktioner (färgad yta överst,
// rubrik och en mening under). Färgerna följer startsidans mönster.
const STEG = [
  { tone: "blue", head: "Fråga", text: "Medarbetarna får en kort fråga via sms, mejl eller QR-skylt, så ofta som ni väljer." },
  { tone: "light", head: "Svar", text: "De svarar anonymt på under en minut, utan app och utan inloggning." },
  { tone: "navy", head: "Resultat", text: "Ni ser läget per avdelning och hur det utvecklas över tid." },
  { tone: "teal", head: "Åtgärd", text: "Ni får förslag på vad som är värt att göra, och ser om det hjälpte." },
] as const;

const ANONYMITET = [
  { head: "Inga små grupper", text: "Inget visas för grupper med färre än fem svar." },
  { head: "Ingen koppling kvar", text: "Kopplingen mellan svar och den som svarade raderas när mätningen stänger." },
  { head: "Rapporter till rätt person", text: "Bara den som ansvarar för Screndo hos er läser, inte chefer." },
];

const AI_GOR = [
  "Sammanfattar fritext utan citat.",
  "Svarar på frågor om era resultat.",
  "Föreslår nya frågor och åtgärder.",
];
const AI_GOR_INTE = [
  "Bedömer enskilda medarbetare.",
  "Fattar beslut åt er.",
  "Tränas på era svar.",
];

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

export default function SaFungerarScrendo() {
  return (
    <PageShell path="/sa-fungerar-screndo">
      <PageHero title="Så fungerar Screndo" sub="Screndo samlar in anonym återkoppling, följer upp den och hjälper er att göra något av den, utan att någon ser vem som svarade." />

      <section className="page-section" style={{ paddingTop: 0 }} aria-label="Fyra steg">
        <div className="home-wrap">
          <ol className="home-feat-grid home-feat-grid--4" style={{ marginTop: 0 }}>
            {STEG.map((s, i) => (
              <li key={s.head} className={`home-feat home-feat--${s.tone}`}>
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
          <h2 className="home-big">Ingen ser vem som svarade.</h2>
          <ul className="page-cards">
            {ANONYMITET.map((a, i) => (
              <li key={a.head} className="page-card">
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
          <h2 className="home-big">Vad AI gör, och inte gör.</h2>
          <div className="page-cards page-cards--2">
            <div className="page-card">
              <h3>AI gör</h3>
              <ul>
                {AI_GOR.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            <div className="page-card">
              <h3>AI gör inte</h3>
              <ul>
                {AI_GOR_INTE.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
