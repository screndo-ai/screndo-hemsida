import PageShell, { PageHero } from "@/components/PageShell";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/sakerhet-och-dataskydd");

// Det enda en VD eller HR-chef ska ta med sig: ingen ser vem som svarade,
// datan lagras i Stockholm och inom EU, och AI tränas inte på svaren.
//
// Varje påstående är kontrollerat mot plattformen (dashboard-v2) 2026-11-29:
// referens/v2/ANONYMITET-EN-MENING.md, ANONYMITET-SIDOKANALER.md,
// LAGRINGSTIDER.md, REGIONER-OCH-LAGRING.md, MFA.md och mallarna. Inga
// leverantörsnamn; den fullständiga listan står i biträdesavtalet.

const ANONYMITET = [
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
];

// Rollerna i plattformen (dashboard-v2, 2026-11-29): ansvarig och chef,
// inget annat (supabase/schema.sql:30). Den ansvarige är oftast HR, det får
// finnas fler än en (0111), och den bjuder själv in chefer och ansvariga med
// engångskod (bjud_in_chef, bjud_in_ansvarig). Chefen ser bara sina
// avdelningar (mina_avdelningar) och från åtta svar (min_anonymitetsgrans).
const VEM = [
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
];

const DATA = [
  {
    head: "Var datan lagras",
    text: "Svar och personuppgifter lagras i Stockholm. AI-sammanfattningar görs inom EU. Sms skickas via en svensk leverantör. Vilka underbiträden vi använder står i personuppgiftsbiträdesavtalet som ni får som kund.",
  },
  {
    head: "AI och era svar",
    text: "AI sammanfattar fritext utan citat och bedömer aldrig enskilda medarbetare. Svaren används aldrig för att träna AI-modeller.",
  },
];

function Kort({ items, two }: { items: { head: string; text: string }[]; two?: boolean }) {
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

export default function SakerhetOchDataskydd() {
  return (
    <PageShell path="/sakerhet-och-dataskydd">
      <PageHero
        title="Säkerhet och dataskydd"
        sub="Så skyddar Screndo anonymiteten och era uppgifter, och så ser ni vem som ser vad."
      />

      <section className="page-section" style={{ paddingTop: 0 }} id="anonymitet">
        <div className="home-wrap">
          <h2 className="home-big">Så skyddas anonymiteten.</h2>
          <Kort items={ANONYMITET} />
        </div>
      </section>

      <section className="page-section page-section--mist" id="vem-ser-vad">
        <div className="home-wrap">
          <h2 className="home-big">Vem som ser vad.</h2>
          <Kort items={VEM} />
        </div>
      </section>

      <section className="page-section" id="lagring">
        <div className="home-wrap">
          <h2 className="home-big">Lagring och AI.</h2>
          <Kort items={DATA} two />
        </div>
      </section>
    </PageShell>
  );
}
