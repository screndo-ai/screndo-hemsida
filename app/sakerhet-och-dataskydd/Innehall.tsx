'use client'

import { PageHero } from "@/components/PageShell";
import { useLanguage } from "@/lib/LanguageContext";

// Det enda en VD eller HR-chef ska ta med sig: ingen ser vem som svarade,
// datan lagras i Stockholm och inom EU, och AI tränas inte på svaren.
//
// Varje påstående är kontrollerat mot plattformen (dashboard-v2) 2026-11-29:
// referens/v2/ANONYMITET-EN-MENING.md, ANONYMITET-SIDOKANALER.md,
// LAGRINGSTIDER.md, REGIONER-OCH-LAGRING.md, MFA.md och mallarna. Inga
// leverantörsnamn; den fullständiga listan står i biträdesavtalet.

// Rollerna i plattformen (dashboard-v2, 2026-11-29): ansvarig och chef,
// inget annat (supabase/schema.sql:30). Den ansvarige är oftast HR, det får
// finnas fler än en (0111), och den bjuder själv in chefer och ansvariga med
// engångskod (bjud_in_chef, bjud_in_ansvarig). Chefen ser bara sina
// avdelningar (mina_avdelningar) och från åtta svar (min_anonymitetsgrans).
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
    sub: "Så skyddar Screndo anonymiteten och era uppgifter, och så ser ni vem som ser vad.",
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
    vemHead: "Vem som ser vad.",
    vem: [
      {
        head: "Den som ansvarar för Screndo hos er",
        text: "Oftast HR. Ser resultaten för hela organisationen, läser de anonyma rapporterna och bjuder in chefer. Personuppgifter och rapporter kräver en engångskod.",
      },
      {
        head: "Chefer",
        text: "Ser resultat för de avdelningar de har tillgång till, och först när minst åtta har svarat. De läser aldrig de anonyma rapporterna.",
      },
      {
        head: "Vi på Screndo",
        text: "Läser aldrig enskilda svar. Ingen hos er eller hos oss ser vad en enskild person har svarat.",
      },
    ],
    dataHead: "Lagring och AI.",
    data: [
      {
        head: "Var datan lagras",
        text: "Svar och personuppgifter lagras i Stockholm. AI-sammanfattningar görs inom EU. Sms skickas via en svensk leverantör. Vilka underbiträden vi använder står i personuppgiftsbiträdesavtalet som ni får som kund.",
      },
      {
        head: "AI och era svar",
        text: "AI sammanfattar fritext utan citat och bedömer aldrig enskilda medarbetare. Svaren används aldrig för att träna AI-modeller.",
      },
    ],
  },
  en: {
    title: "Security and data protection",
    sub: "How Screndo protects anonymity and your data, and how you can see who sees what.",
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
    vemHead: "Who sees what.",
    vem: [
      {
        head: "The person responsible for Screndo at your organisation",
        text: "Usually HR. Sees results for the whole organisation, reads the anonymous reports and invites managers. Personal data and reports require a one-time code.",
      },
      {
        head: "Managers",
        text: "See results for the departments they have access to, and only once at least eight people have answered. They never read the anonymous reports.",
      },
      {
        head: "We at Screndo",
        text: "Never read individual answers. No one at your organisation or at Screndo sees what an individual person has answered.",
      },
    ],
    dataHead: "Storage and AI.",
    data: [
      {
        head: "Where the data is stored",
        text: "Answers and personal data are stored in Stockholm. AI summaries are made within the EU. Text messages are sent through a Swedish provider. The sub-processors we use are listed in the data processing agreement you receive as a customer.",
      },
      {
        head: "AI and your answers",
        text: "AI summarises free text without quotes and never assesses individual employees. Answers are never used to train AI models.",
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
          <Kortrad items={t.data} two />
        </div>
      </section>
    </>
  );
}
