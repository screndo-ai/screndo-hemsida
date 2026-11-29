import Link from "next/link";

// Vanliga frågor på startsidan (ankare #vanliga-fragor). Samma lista ger
// FAQPage i JSON-LD (app/page.tsx), så att frågorna och svaren som syns och
// de som sökmotorerna läser alltid är exakt desamma. Länken under ett svar
// är inte en del av svaret. Raderna är <details>, så hela texten finns i
// HTML:en från servern.
//
// Fakta är kontrollerade mot plattformen (dashboard-v2) 2026-11-29: en
// fråga per utskick (0036), frekvenserna varje vecka, varannan vecka och
// var fjärde vecka (data/v2/puls.ts), inget godkännande av varje fråga
// (0048), uppladdade rapporter används i chatten (lib/ai/underlag.ts).
export const FAQ: { q: string; a: string; mer?: { href: string; text: string } }[] = [
  {
    q: "Vad är Screndo?",
    a: "Screndo är en plattform för att löpande samla in anonym återkoppling från medarbetarna, följa upp den och se till att den leder till åtgärder. Återkopplingen kommer in genom pulsmätning via sms, mejl eller QR-skylt och genom anonym problemrapportering. Screndo sammanfattar resultaten och föreslår åtgärder, och sedan ser ni om åtgärden hjälpte.",
    mer: { href: "/sa-fungerar-screndo", text: "Så fungerar det" },
  },
  {
    q: "Hur skiljer sig Screndo från en årlig medarbetarundersökning?",
    a: "En årlig enkät ger en bred bild vid ett tillfälle. Screndo följer läget löpande, så ni ser förändringar när de händer och kan följa upp en åtgärd vid nästa mätning. Till det kommer anonym problemrapportering, sammanfattningar av fritext och förslag på åtgärder, så att resultaten leder till något. Många använder båda.",
    mer: { href: "/pulsmatning-eller-medarbetarenkat", text: "Puls eller årlig enkät" },
  },
  {
    q: "Kan vi använda Screndo ihop med vår årliga enkät?",
    a: "Ja. Ni kan ladda upp rapporten från en tidigare undersökning. Screndo sammanfattar den och tar med den när ni ställer frågor om era resultat, så att det nya går att jämföra med det ni redan vet.",
  },
  {
    q: "Hur skyddas anonymiteten?",
    a: "Anonymiteten skyddas på flera sätt. Resultat visas aldrig för grupper med färre än fem svar, och fritext sammanfattas först när minst tio har svarat. Inga resultat visas förrän mätningen är stängd. Svaren sparas utan namn, chefer och HR ser bara sammanställningar, och vi på Screndo läser aldrig enskilda svar.",
    mer: { href: "/sakerhet-och-dataskydd", text: "Säkerhet och dataskydd" },
  },
  {
    q: "Kan medarbetare utan dator svara?",
    a: "Ja. Länken kommer via sms, eller så skannar man QR-skylten. Det behövs ingen app och ingen inloggning.",
  },
  {
    q: "Hur ofta skickas frågor, och hur många?",
    a: "Ni väljer hur ofta frågorna går ut: varje vecka, varannan vecka eller var fjärde vecka. Varje utskick är kort, oftast en enda fråga, och tar under en minut att svara på.",
  },
  {
    q: "Vem bestämmer frågorna?",
    a: "Ni bestämmer vilka frågor som ställs och kan ändra dem när som helst. Frågebanken bygger på forskning om arbetsmiljö. Screndo föreslår också nya frågor, och när ni bestämmer er för att arbeta med något lägger Screndo in en uppföljningsfråga i nästa utskick. De kommande frågorna syns i förväg, och ni kan byta ut dem.",
  },
  {
    q: "Vad är anonym problemrapportering?",
    a: "Varje arbetsplats får en egen anonym sida och en QR-skylt att sätta upp, till exempel i personalrummet. Där kan medarbetare skriva om ett problem när som helst, utan inloggning. Rapporterna läses bara av den som ansvarar för Screndo hos er, aldrig av chefer.",
  },
  {
    q: "Vad ser chefer och HR?",
    a: "Det finns två roller. Den som ansvarar för Screndo hos er, oftast HR, ser resultaten för hela organisationen, läser de anonyma rapporterna och bjuder själv in chefer. Chefer ser resultat för de avdelningar de har tillgång till, och först när minst åtta har svarat. Ingen av dem ser vad en enskild person har svarat.",
    mer: { href: "/sakerhet-och-dataskydd#vem-ser-vad", text: "Vem som ser vad" },
  },
  {
    q: "Vad gör AI i Screndo?",
    a: "AI sammanfattar fritext utan citat, föreslår åtgärder och svarar på frågor om era resultat. Den bedömer aldrig enskilda medarbetare, fattar inga beslut och tränas inte på era svar.",
    mer: { href: "/sa-fungerar-screndo#ai", text: "Vad AI gör och inte gör" },
  },
  {
    q: "Hur stödjer Screndo arbetsmiljöarbetet?",
    a: "Screndo stödjer arbetet enligt AFS 2023:1 och AFS 2023:2, som kräver att arbetsgivaren regelbundet undersöker arbetsmiljön och åtgärdar risker. Screndo gör det enklare att undersöka, åtgärda och följa upp, men ansvaret för arbetsmiljön ligger kvar hos arbetsgivaren.",
  },
  {
    q: "Var lagras datan?",
    a: "Svar och personuppgifter lagras i Stockholm. AI-sammanfattningar görs inom EU. Sms skickas via en svensk leverantör. Vilka underbiträden vi använder står i personuppgiftsbiträdesavtalet som ni får som kund.",
    mer: { href: "/sakerhet-och-dataskydd", text: "Säkerhet och dataskydd" },
  },
  {
    q: "Vad kostar Screndo?",
    a: "Vi tar betalt per anställd och månad. Upplägget beror på hur stor er organisation är, hur ni vill nå medarbetarna (sms, mejl eller QR-skylt) och vad ni behöver. Boka ett intro så går vi igenom det.",
    mer: { href: "/book-intro", text: "Boka ett intro" },
  },
  {
    q: "Hur kommer vi igång?",
    a: "Första steget är ett kort intro där vi visar Screndo och går igenom era behov. Blir ni kunder hjälper vi er hela vägen: vi lägger in medarbetare och avdelningar, sätter upp de första frågorna med er och ser till att allt fungerar innan första utskicket.",
    mer: { href: "/book-intro", text: "Boka ett intro" },
  },
];

export default function Faq() {
  return (
    <section className="home-section home-faq" id="vanliga-fragor" aria-labelledby="vanliga-fragor-rubrik">
      <div className="home-wrap">
        <h2 className="home-big" id="vanliga-fragor-rubrik">
          Vanliga frågor
        </h2>
        <div className="faq">
          {FAQ.map((f) => (
            <details key={f.q} className="faq-item">
              <summary>
                <h3>{f.q}</h3>
                <span className="faq-icon" aria-hidden="true" />
              </summary>
              <div className="faq-a">
                <p>{f.a}</p>
                {f.mer && <Link href={f.mer.href}>{f.mer.text}</Link>}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
