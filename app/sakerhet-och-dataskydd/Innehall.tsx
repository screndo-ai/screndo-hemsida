'use client'

import { PageHero } from "@/components/PageShell";
import { useLanguage } from "@/lib/LanguageContext";

// Samlar lagring, AI, anonymitet, integritet och roller. Det som stod i
// startsidans "Ett litet bolag från Halmstad. Höga krav på integritet." står
// nu i inledningen och i korten under Lagring, AI och integritet.
//
// Varje påstående är kontrollerat mot plattformen (dashboard-v2) 2026-11-29:
// referens/v2/ANONYMITET-EN-MENING.md, ANONYMITET-SIDOKANALER.md,
// LAGRINGSTIDER.md, REGIONER-OCH-LAGRING.md, MFA.md och mallarna. Inga
// leverantörsnamn; den fullständiga listan står i biträdesavtalet.

// Rollerna i plattformen (dashboard-v2, 2026-11-29): ansvarig och chef,
// inget annat (supabase/schema.sql:30). Den ansvarige är oftast HR, det får
// finnas fler än en (0111), och den bjuder själv in chefer och ansvariga med
// engångskod (bjud_in_chef, bjud_in_ansvarig). Avdelningarna väljs vid
// inbjudan (chefsavdelningar: en, flera eller alla). Chefen ser bara sina
// avdelningar (mina_avdelningar) och från åtta svar (min_anonymitetsgrans),
// och chatten får bara det chefen får läsa (chattunderlag, SECURITY
// INVOKER). Kontrollerat igen 2026-12-04.
type Kort = { head: string; text: string };

const TEXT: Record<"sv" | "en", {
  title: string;
  sub: string;
  anonHead: string;
  anon: Kort[];
  vemHead: string;
  vem: Kort[];
  dataHead: string;
  data: Kort[];
}> = {
  sv: {
    title: "Säkerhet och dataskydd",
    sub: "Screndo är ett litet bolag från Halmstad med höga krav på integritet. Här ser ni hur vi skyddar anonymiteten och era uppgifter, och vem som ser vad.",
    anonHead: "Så skyddas anonymiteten.",
    anon: [
      {
        head: "Inga resultat för små grupper",
        text: "Resultat visas först när minst fem har svarat, och fritext först när minst tio har svarat.",
      },
      {
        head: "Inget visas under mätningen",
        text: "Resultat och svarsfrekvens visas först när mätningen har stängt.",
      },
      {
        head: "Svaren sparas utan namn",
        text: "Kopplingen mellan svar och den som svarade raderas när mätningen stänger.",
      },
    ],
    vemHead: "Roller och behörighet.",
    vem: [
      {
        head: "Den som ansvarar för Screndo hos er",
        text: "Oftast HR, och det kan finnas fler än en. Ser resultaten för hela organisationen, läser de anonyma rapporterna, sköter frågorna och bjuder in chefer. Ändringar, personuppgifter och rapporter kräver en engångskod.",
      },
      {
        head: "Chefer",
        text: "Bjuds in av den ansvarige, som väljer vilka avdelningar chefen får se: en, flera eller alla. Chefen ser resultat för de avdelningarna, först när minst åtta har svarat, och kan fråga Screndo om dem. Chefer läser aldrig de anonyma rapporterna.",
      },
      {
        head: "Vi på Screndo",
        text: "Läser aldrig enskilda svar. Ingen hos er eller hos oss ser vad en enskild person har svarat.",
      },
    ],
    dataHead: "Lagring, AI och integritet.",
    data: [
      {
        head: "Var datan lagras",
        text: "Svar och personuppgifter lagras i Stockholm. AI-sammanfattningar görs inom EU. Sms skickas via en svensk leverantör. Vilka underbiträden vi använder står i personuppgiftsbiträdesavtalet som ni får som kund.",
      },
      {
        head: "AI och era svar",
        text: "AI sammanfattar fritext utan citat och bedömer aldrig enskilda medarbetare. Svaren används aldrig för att träna AI-modeller.",
      },
      {
        head: "Ingen bedömning av individer",
        text: "Screndo visar läget för grupper och fattar inga beslut om enskilda.",
      },
    ],
  },
  en: {
    title: "Security and data protection",
    sub: "Screndo is a small company from Halmstad with high standards for privacy. Here you can see how we protect anonymity and your data, and who sees what.",
    anonHead: "How anonymity is protected.",
    anon: [
      {
        head: "No results for small groups",
        text: "Results are shown only once at least five people have answered, and free text only once at least ten have.",
      },
      {
        head: "Nothing is shown during a survey",
        text: "Results and response rates are shown only once the survey has closed.",
      },
      {
        head: "Answers are stored without names",
        text: "The link between an answer and the person who gave it is deleted when the survey closes.",
      },
    ],
    vemHead: "Roles and access.",
    vem: [
      {
        head: "The person responsible for Screndo at your organisation",
        text: "Usually HR, and there can be more than one. Sees results for the whole organisation, reads the anonymous reports, manages the questions and invites managers. Changes, personal data and reports require a one-time code.",
      },
      {
        head: "Managers",
        text: "Invited by the person responsible, who chooses which departments the manager can see: one, several or all. The manager sees results for those departments, only once at least eight people have answered, and can ask Screndo about them. Managers never read the anonymous reports.",
      },
      {
        head: "We at Screndo",
        text: "Never read individual answers. No one at your organisation or at Screndo sees what an individual person has answered.",
      },
    ],
    dataHead: "Storage, AI and privacy.",
    data: [
      {
        head: "Where the data is stored",
        text: "Answers and personal data are stored in Stockholm. AI summaries are made within the EU. Text messages are sent through a Swedish provider. The sub-processors we use are listed in the data processing agreement you receive as a customer.",
      },
      {
        head: "AI and your answers",
        text: "AI summarises free text without quotes and never assesses individual employees. Answers are never used to train AI models.",
      },
      {
        head: "No assessment of individuals",
        text: "Screndo shows how groups are doing and makes no decisions about individuals.",
      },
    ],
  },
};

function Kortrad({ items, two }: { items: Kort[]; two?: boolean }) {
  return (
    <ul className={`page-cards${two ? " page-cards--2" : ""}`}>
      {items.map((k) => (
        <li key={k.head} className="page-card">
          <h3>{k.head}</h3>
          <p>{k.text}</p>
        </li>
      ))}
    </ul>
  );
}

export default function Innehall() {
  const { lang } = useLanguage();
  const t = TEXT[lang];
  return (
    <>
      <PageHero title={t.title} sub={t.sub} />

      <section className="page-section" style={{ paddingTop: 0 }} id="anonymitet">
        <div className="home-wrap">
          <h2 className="home-big">{t.anonHead}</h2>
          <Kortrad items={t.anon} />
        </div>
      </section>

      <section className="page-section page-section--mist" id="vem-ser-vad">
        <div className="home-wrap">
          <h2 className="home-big">{t.vemHead}</h2>
          <Kortrad items={t.vem} />
        </div>
      </section>

      <section className="page-section" id="lagring">
        <div className="home-wrap">
          <h2 className="home-big">{t.dataHead}</h2>
          <Kortrad items={t.data} />
        </div>
      </section>
    </>
  );
}
