// Vanliga frågor på startsidan (ankare #vanliga-fragor), på svenska och
// engelska. Den svenska listan ger också FAQPage i JSON-LD (app/page.tsx),
// så att frågorna och svaren som syns och de som sökmotorerna läser alltid
// är exakt desamma. Länken under ett svar är inte en del av svaret.
//
// Fakta är kontrollerade mot plattformen (dashboard-v2) 2026-11-29 och
// 2026-12-04 (roller: bjud_in_chef, chefsavdelningar, min_anonymitetsgrans;
// frågeförslag: fragebatteriets_forslag). En
// fråga per utskick (0036), frekvenserna varje vecka, varannan vecka och
// var fjärde vecka (data/v2/puls.ts), inget godkännande av varje fråga
// (0048), uppladdade rapporter används i chatten (lib/ai/underlag.ts).
// HR-system: den ansvarige laddar upp listan som CSV eller Excel med
// förhandsvisning (ImportLista.tsx, lib/import/fil.ts); ingen färdig koppling
// finns, den ordnas vid behov (Benjamin 2026-12-23). Radering 120 dagar efter
// avslutet: 0184 och LAGRINGSTIDER.md. Kontrollerat 2026-12-23.
// Den engelska listan säger samma sak, fråga för fråga.

export type FaqItem = { q: string; a: string; mer?: { href: string; text: string } };

export const FAQ: FaqItem[] = [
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
    q: "Fungerar Screndo med vårt HR-system?",
    a: "Ja. Ni tar ut anställdlistan från HR-systemet och laddar upp den i Screndo som en Excel- eller CSV-fil. Ni ser vad som läggs in innan något sparas. Behöver ni en direkt koppling till HR-systemet kan den ordnas.",
  },
  {
    q: "Hur ofta skickas frågor, och hur många?",
    a: "Ni väljer hur ofta frågorna går ut: varje vecka, varannan vecka eller var fjärde vecka. Varje utskick har en fråga, ibland tillsammans med eNPS-frågan, och tar under en minut att svara på.",
  },
  {
    q: "Vem bestämmer frågorna?",
    a: "Ni bestämmer vilka frågor som ställs och kan ändra dem när som helst. Frågebanken bygger på forskning om arbetsmiljö. När resultatet i ett område är lågt eller har sjunkit föreslår Screndo fler frågor inom samma område, och frågor som följer upp era mål. Ni väljer om en föreslagen fråga ska gälla nästa mätning eller läggas till löpande. De kommande frågorna syns i förväg, och ni kan byta ut dem.",
  },
  {
    q: "Vad är anonym problemrapportering?",
    a: "Varje arbetsplats får en egen anonym sida och en QR-skylt att sätta upp, till exempel i personalrummet. Där kan medarbetare skriva om ett problem när som helst, utan inloggning. Rapporterna läses bara av den som ansvarar för Screndo hos er, aldrig av chefer.",
  },
  {
    q: "Vad ser chefer och HR?",
    a: "Det finns två roller. Den som ansvarar för Screndo hos er, oftast HR, ser resultaten för hela organisationen, läser de anonyma rapporterna, sköter frågorna och bjuder in chefer. Vid inbjudan väljer den ansvarige vilka avdelningar chefen får se: en, flera eller alla. Chefen ser resultat för de avdelningarna, först när minst åtta har svarat, och läser aldrig de anonyma rapporterna. Ingen ser vad en enskild person har svarat.",
    mer: { href: "/sakerhet-och-dataskydd#vem-ser-vad", text: "Roller och behörighet" },
  },
  {
    q: "Vad gör AI i Screndo?",
    a: "AI sammanfattar fritext utan citat, föreslår åtgärder och svarar på frågor om era resultat i Fråga Screndo. Chefer får bara svar om sina egna avdelningar. AI:n bedömer aldrig enskilda medarbetare, fattar inga beslut och tränas inte på era svar.",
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
    q: "Vad händer med vår data om vi slutar?",
    a: "När avtalet avslutas går inga fler frågor ut. Er data raderas 120 dagar efter avslutet, både medarbetarnas uppgifter, svaren och resultaten.",
  },
  {
    q: "Vad kostar Screndo?",
    a: "Screndo har ett pris per anställd och månad, och allt ingår. Boka ett intro så går vi igenom vad det blir för er.",
    mer: { href: "/pris", text: "Det här ingår" },
  },
  {
    q: "Hur kommer vi igång?",
    a: "Första steget är ett kort intro där vi visar Screndo och går igenom era behov. Blir ni kunder hjälper vi er hela vägen: vi lägger in medarbetare och avdelningar, sätter upp de första frågorna med er och ser till att allt fungerar innan första utskicket.",
    mer: { href: "/book-intro", text: "Boka ett intro" },
  },
];

export const FAQ_EN: FaqItem[] = [
  {
    q: "What is Screndo?",
    a: "Screndo is a platform for continuously collecting anonymous feedback from employees, following it up and making sure it leads to action. Feedback comes in through pulse surveys by text message, email or QR sign, and through anonymous problem reporting. Screndo summarises the results and suggests actions, and then you see whether the action helped.",
    mer: { href: "/sa-fungerar-screndo", text: "How it works" },
  },
  {
    q: "How is Screndo different from an annual employee survey?",
    a: "An annual survey gives a broad picture at one point in time. Screndo follows how things are going continuously, so you see changes as they happen and can follow up an action at the next survey. On top of that come anonymous problem reporting, summaries of free text and suggested actions, so that the results lead somewhere. Many use both.",
    mer: { href: "/pulsmatning-eller-medarbetarenkat", text: "Pulse or annual survey" },
  },
  {
    q: "Can we use Screndo together with our annual survey?",
    a: "Yes. You can upload the report from an earlier survey. Screndo summarises it and includes it when you ask questions about your results, so that what is new can be compared with what you already know.",
  },
  {
    q: "How is anonymity protected?",
    a: "Anonymity is protected in several ways. Results are never shown for groups with fewer than five answers, and free text is summarised only once at least ten have answered. No results are shown until the survey has closed. Answers are stored without names, managers and HR only see summaries, and we at Screndo never read individual answers.",
    mer: { href: "/sakerhet-och-dataskydd", text: "Security and data protection" },
  },
  {
    q: "Can employees without a computer answer?",
    a: "Yes. The link arrives by text message, or they scan the QR sign. No app and no login are needed.",
  },
  {
    q: "Does Screndo work with our HR system?",
    a: "Yes. You export the employee list from the HR system and upload it to Screndo as an Excel or CSV file. You see what will be added before anything is saved. If you need a direct connection to the HR system, it can be arranged.",
  },
  {
    q: "How often are questions sent, and how many?",
    a: "You choose how often the questions go out: every week, every other week or every four weeks. Each send-out has one question, sometimes together with the eNPS question, and takes less than a minute to answer.",
  },
  {
    q: "Who decides the questions?",
    a: "You decide which questions are asked and can change them at any time. The question bank is based on research on the work environment. When the result in an area is low or has dropped, Screndo suggests more questions in the same area, and questions that follow up your goals. You choose whether a suggested question applies to the next survey only or is added to the rotation. The upcoming questions are shown in advance, and you can swap them.",
  },
  {
    q: "What is anonymous problem reporting?",
    a: "Each workplace gets its own anonymous page and a QR sign to put up, for example in the staff room. Employees can write about a problem there at any time, without logging in. Reports are read only by the person responsible for Screndo at your organisation, never by managers.",
  },
  {
    q: "What do managers and HR see?",
    a: "There are two roles. The person responsible for Screndo at your organisation, usually HR, sees results for the whole organisation, reads the anonymous reports, manages the questions and invites managers. When inviting a manager, the person responsible chooses which departments the manager can see: one, several or all. The manager sees results for those departments, only once at least eight people have answered, and never reads the anonymous reports. No one sees what an individual person has answered.",
    mer: { href: "/sakerhet-och-dataskydd#vem-ser-vad", text: "Roles and access" },
  },
  {
    q: "What does AI do in Screndo?",
    a: "AI summarises free text without quotes, suggests actions and answers questions about your results in Ask Screndo. Managers only get answers about their own departments. It never assesses individual employees, makes no decisions and is not trained on your answers.",
    mer: { href: "/sa-fungerar-screndo#ai", text: "What AI does and does not do" },
  },
  {
    q: "How does Screndo support work environment management?",
    a: "Screndo supports the work under AFS 2023:1 and AFS 2023:2, the Swedish provisions that require employers to regularly examine the work environment and address risks. Screndo makes it easier to examine, act and follow up, and the responsibility for the work environment stays with the employer.",
  },
  {
    q: "Where is the data stored?",
    a: "Answers and personal data are stored in Stockholm. AI summaries are made within the EU. Text messages are sent through a Swedish provider. The sub-processors we use are listed in the data processing agreement you receive as a customer.",
    mer: { href: "/sakerhet-och-dataskydd", text: "Security and data protection" },
  },
  {
    q: "What happens to our data if we leave?",
    a: "When the agreement ends, no more questions go out. Your data is deleted 120 days after the end date, including employee details, answers and results.",
  },
  {
    q: "What does Screndo cost?",
    a: "Screndo has one price per employee and month, and everything is included. Book an intro and we will go through what it means for you.",
    mer: { href: "/en/pricing", text: "What is included" },
  },
  {
    q: "How do we get started?",
    a: "The first step is a short intro where we show Screndo and go through your needs. If you become a customer, we help you all the way: we add employees and departments, set up the first questions with you and make sure everything works before the first send-out.",
    mer: { href: "/book-intro", text: "Book an intro" },
  },
];
