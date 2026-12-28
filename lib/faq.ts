// Vanliga frågor på svenska och engelska. FAQ visas på startsidan (ankare
// #vanliga-fragor). Sidan /vanliga-fragor visar samma frågor och FAQ_MER,
// indelade i grupper (FAQ_GRUPPER). De svenska listorna ger FAQPage i JSON-LD
// på /vanliga-fragor, och bara där, eftersom Google vill ha en fråga märkt på
// en sida. Länken under ett svar är inte en del av svaret.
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

export type FaqGrupp = "om" | "svar" | "trygghet" | "start";
export type FaqItem = { grupp: FaqGrupp; q: string; a: string; mer?: { href: string; text: string } };

export const FAQ: FaqItem[] = [
  {
    grupp: "om",
    q: "Vad är Screndo?",
    a: "Screndo är en plattform för att löpande samla in anonym återkoppling från medarbetarna, följa upp den och se till att den leder till åtgärder. Återkopplingen kommer in genom pulsmätning via sms, mejl eller QR-skylt och genom anonym problemrapportering. Screndo sammanfattar resultaten och föreslår åtgärder, och sedan ser ni om åtgärden hjälpte.",
    mer: { href: "/sa-fungerar-screndo", text: "Så fungerar det" },
  },
  {
    grupp: "om",
    q: "Hur skiljer sig Screndo från en årlig medarbetarundersökning?",
    a: "En årlig enkät ger en bred bild vid ett tillfälle. Screndo följer läget löpande, så ni ser förändringar när de händer och kan följa upp en åtgärd vid nästa mätning. Till det kommer anonym problemrapportering, sammanfattningar av fritext och förslag på åtgärder, så att resultaten leder till något. Många använder båda.",
    mer: { href: "/pulsmatning-eller-medarbetarenkat", text: "Puls eller årlig enkät" },
  },
  {
    grupp: "om",
    q: "Kan vi använda Screndo ihop med vår årliga enkät?",
    a: "Ja. Ni kan ladda upp rapporten från en tidigare undersökning. Screndo sammanfattar den och tar med den när ni ställer frågor om era resultat, så att det nya går att jämföra med det ni redan vet.",
  },
  {
    grupp: "trygghet",
    q: "Hur skyddas anonymiteten?",
    a: "Anonymiteten skyddas på flera sätt. Resultat visas aldrig för grupper med färre än fem svar, och fritext sammanfattas först när minst tio har svarat. Inga resultat visas förrän mätningen är stängd. Svaren sparas utan namn, chefer och HR ser bara sammanställningar, och vi på Screndo läser aldrig enskilda svar.",
    mer: { href: "/anonymitet", text: "Anonymitet" },
  },
  {
    grupp: "svar",
    q: "Kan medarbetare utan dator svara?",
    a: "Ja. Länken kommer via sms, eller så skannar man QR-skylten. Det behövs ingen app och ingen inloggning.",
  },
  {
    grupp: "start",
    q: "Fungerar Screndo med vårt HR-system?",
    a: "Ja. Ni tar ut anställdlistan från HR-systemet och laddar upp den i Screndo som en Excel- eller CSV-fil. Ni ser vad som läggs in innan något sparas. Behöver ni en direkt koppling till HR-systemet kan den ordnas.",
  },
  {
    grupp: "svar",
    q: "Hur ofta skickas frågor, och hur många?",
    a: "Ni väljer hur ofta frågorna går ut: varje vecka, varannan vecka eller var fjärde vecka. Varje utskick har en fråga, ibland tillsammans med eNPS-frågan, och tar under en minut att svara på.",
    mer: { href: "/ta-pulsen", text: "Ta pulsen" },
  },
  {
    grupp: "svar",
    q: "Vem bestämmer frågorna?",
    a: "Ni bestämmer vilka frågor som ställs och kan ändra dem när som helst. Frågebanken bygger på forskning om arbetsmiljö. När resultatet i ett område är lågt eller har sjunkit föreslår Screndo fler frågor inom samma område, och frågor som följer upp era mål. Ni väljer om en föreslagen fråga ska gälla nästa mätning eller läggas till löpande. De kommande frågorna syns i förväg, och ni kan byta ut dem.",
    mer: { href: "/fragor-som-blir-battre", text: "Frågor som blir bättre" },
  },
  {
    grupp: "svar",
    q: "Vad är anonym problemrapportering?",
    a: "Varje arbetsplats får en egen anonym sida och en QR-skylt att sätta upp, till exempel i personalrummet. Där kan medarbetare skriva om ett problem när som helst, utan inloggning. Rapporterna läses bara av den som ansvarar för Screndo hos er, aldrig av chefer.",
  },
  {
    grupp: "trygghet",
    q: "Vad ser chefer och HR?",
    a: "Det finns två roller. Den som ansvarar för Screndo hos er, oftast HR, ser resultaten för hela organisationen, läser de anonyma rapporterna, sköter frågorna och bjuder in chefer. Vid inbjudan väljer den ansvarige vilka avdelningar chefen får se: en, flera eller alla. Chefen ser resultat för de avdelningarna, först när minst åtta har svarat, och läser aldrig de anonyma rapporterna. Ingen ser vad en enskild person har svarat.",
    mer: { href: "/roller-och-behorighet", text: "Roller och behörighet" },
  },
  {
    grupp: "trygghet",
    q: "Vad gör AI i Screndo?",
    a: "AI sammanfattar fritext utan citat, föreslår åtgärder och svarar på frågor om era resultat i Fråga Screndo. Chefer får bara svar om sina egna avdelningar. AI:n bedömer aldrig enskilda medarbetare, fattar inga beslut och tränas inte på era svar.",
    mer: { href: "/sa-fungerar-screndo#ai", text: "Vad AI gör och inte gör" },
  },
  {
    grupp: "om",
    q: "Hur stödjer Screndo arbetsmiljöarbetet?",
    a: "Screndo stödjer arbetet enligt AFS 2023:1 och AFS 2023:2, som kräver att arbetsgivaren regelbundet undersöker arbetsmiljön och åtgärdar risker. Screndo gör det enklare att undersöka, åtgärda och följa upp, men ansvaret för arbetsmiljön ligger kvar hos arbetsgivaren.",
  },
  {
    grupp: "trygghet",
    q: "Var lagras datan?",
    a: "Databasen med svar och personuppgifter ligger i Stockholm, och AI-tjänsten körs inom EU. Sms skickas via en svensk leverantör. Vilka underbiträden vi använder, och var de behandlar uppgifter, står i personuppgiftsbiträdesavtalet som ni får som kund.",
    mer: { href: "/sakerhet-och-dataskydd", text: "Säkerhet och dataskydd" },
  },
  {
    grupp: "trygghet",
    q: "Vad händer med vår data om vi slutar?",
    a: "När avtalet avslutas går inga fler frågor ut. Er data raderas 120 dagar efter avslutet, både medarbetarnas uppgifter, svaren och resultaten.",
  },
  {
    grupp: "start",
    q: "Vad kostar Screndo?",
    a: "Screndo har ett pris per anställd och månad, och allt ingår. Boka ett intro så går vi igenom vad det blir för er.",
    mer: { href: "/pris", text: "Det här ingår" },
  },
  {
    grupp: "start",
    q: "Hur kommer vi igång?",
    a: "Första steget är ett kort intro där vi visar Screndo och går igenom era behov. Blir ni kunder hjälper vi er hela vägen: vi lägger in medarbetare och avdelningar, sätter upp de första frågorna med er och ser till att allt fungerar innan första utskicket.",
    mer: { href: "/book-intro", text: "Boka ett intro" },
  },
];

export const FAQ_EN: FaqItem[] = [
  {
    grupp: "om",
    q: "What is Screndo?",
    a: "Screndo is a platform for continuously collecting anonymous feedback from employees, following it up and making sure it leads to action. Feedback comes in through pulse surveys by text message, email or QR sign, and through anonymous problem reporting. Screndo summarises the results and suggests actions, and then you see whether the action helped.",
    mer: { href: "/sa-fungerar-screndo", text: "How it works" },
  },
  {
    grupp: "om",
    q: "How is Screndo different from an annual employee survey?",
    a: "An annual survey gives a broad picture at one point in time. Screndo follows how things are going continuously, so you see changes as they happen and can follow up an action at the next survey. On top of that come anonymous problem reporting, summaries of free text and suggested actions, so that the results lead somewhere. Many use both.",
    mer: { href: "/pulsmatning-eller-medarbetarenkat", text: "Pulse or annual survey" },
  },
  {
    grupp: "om",
    q: "Can we use Screndo together with our annual survey?",
    a: "Yes. You can upload the report from an earlier survey. Screndo summarises it and includes it when you ask questions about your results, so that what is new can be compared with what you already know.",
  },
  {
    grupp: "trygghet",
    q: "How is anonymity protected?",
    a: "Anonymity is protected in several ways. Results are never shown for groups with fewer than five answers, and free text is summarised only once at least ten have answered. No results are shown until the survey has closed. Answers are stored without names, managers and HR only see summaries, and we at Screndo never read individual answers.",
    mer: { href: "/anonymitet", text: "Anonymity" },
  },
  {
    grupp: "svar",
    q: "Can employees without a computer answer?",
    a: "Yes. The link arrives by text message, or they scan the QR sign. No app and no login are needed.",
  },
  {
    grupp: "start",
    q: "Does Screndo work with our HR system?",
    a: "Yes. You export the employee list from the HR system and upload it to Screndo as an Excel or CSV file. You see what will be added before anything is saved. If you need a direct connection to the HR system, it can be arranged.",
  },
  {
    grupp: "svar",
    q: "How often are questions sent, and how many?",
    a: "You choose how often the questions go out: every week, every other week or every four weeks. Each send-out has one question, sometimes together with the eNPS question, and takes less than a minute to answer.",
    mer: { href: "/ta-pulsen", text: "Take the pulse" },
  },
  {
    grupp: "svar",
    q: "Who decides the questions?",
    a: "You decide which questions are asked and can change them at any time. The question bank is based on research on the work environment. When the result in an area is low or has dropped, Screndo suggests more questions in the same area, and questions that follow up your goals. You choose whether a suggested question applies to the next survey only or is added to the rotation. The upcoming questions are shown in advance, and you can swap them.",
    mer: { href: "/fragor-som-blir-battre", text: "Questions that get better" },
  },
  {
    grupp: "svar",
    q: "What is anonymous problem reporting?",
    a: "Each workplace gets its own anonymous page and a QR sign to put up, for example in the staff room. Employees can write about a problem there at any time, without logging in. Reports are read only by the person responsible for Screndo at your organisation, never by managers.",
  },
  {
    grupp: "trygghet",
    q: "What do managers and HR see?",
    a: "There are two roles. The person responsible for Screndo at your organisation, usually HR, sees results for the whole organisation, reads the anonymous reports, manages the questions and invites managers. When inviting a manager, the person responsible chooses which departments the manager can see: one, several or all. The manager sees results for those departments, only once at least eight people have answered, and never reads the anonymous reports. No one sees what an individual person has answered.",
    mer: { href: "/roller-och-behorighet", text: "Roles and access" },
  },
  {
    grupp: "trygghet",
    q: "What does AI do in Screndo?",
    a: "AI summarises free text without quotes, suggests actions and answers questions about your results in Ask Screndo. Managers only get answers about their own departments. It never assesses individual employees, makes no decisions and is not trained on your answers.",
    mer: { href: "/sa-fungerar-screndo#ai", text: "What AI does and does not do" },
  },
  {
    grupp: "om",
    q: "How does Screndo support work environment management?",
    a: "Screndo supports the work under AFS 2023:1 and AFS 2023:2, the Swedish provisions that require employers to regularly examine the work environment and address risks. Screndo makes it easier to examine, act and follow up, and the responsibility for the work environment stays with the employer.",
  },
  {
    grupp: "trygghet",
    q: "Where is the data stored?",
    a: "The database with answers and personal data is in Stockholm, and the AI service runs within the EU. Text messages are sent through a Swedish provider. The sub-processors we use, and where they process data, are listed in the data processing agreement you receive as a customer.",
    mer: { href: "/sakerhet-och-dataskydd", text: "Security and data protection" },
  },
  {
    grupp: "trygghet",
    q: "What happens to our data if we leave?",
    a: "When the agreement ends, no more questions go out. Your data is deleted 120 days after the end date, including employee details, answers and results.",
  },
  {
    grupp: "start",
    q: "What does Screndo cost?",
    a: "Screndo has one price per employee and month, and everything is included. Book an intro and we will go through what it means for you.",
    mer: { href: "/en/pricing", text: "What is included" },
  },
  {
    grupp: "start",
    q: "How do we get started?",
    a: "The first step is a short intro where we show Screndo and go through your needs. If you become a customer, we help you all the way: we add employees and departments, set up the first questions with you and make sure everything works before the first send-out.",
    mer: { href: "/book-intro", text: "Book an intro" },
  },
];

export const FAQ_GRUPPER: { key: FaqGrupp; sv: string; en: string }[] = [
  { key: "om", sv: "Om Screndo", en: "About Screndo" },
  { key: "svar", sv: "Frågor, svar och resultat", en: "Questions, answers and results" },
  { key: "trygghet", sv: "Anonymitet och dataskydd", en: "Anonymity and data protection" },
  { key: "start", sv: "Pris och uppstart", en: "Pricing and getting started" },
];

// Bara på /vanliga-fragor. Kontrollerat mot plattformen 2026-12-28:
// frivilligheten och lagringstiderna (app/info/[orgslug], LAGRINGSTIDER.md),
// eNPS-skalan (enps_svar, 0 till 10), egna frågor (Frågebatteriet), mål
// (app/fokus), små avdelningar (0159), inloggningen (KONTON.md).
export const FAQ_MER: FaqItem[] = [
  {
    grupp: "om",
    q: "Vad är eNPS?",
    a: "eNPS visar hur gärna medarbetarna rekommenderar er som arbetsplats, på en skala från 0 till 10. Frågan följer med i vissa av utskicken, och ni ser hur resultatet utvecklas över tid.",
  },
  {
    grupp: "svar",
    q: "Är det frivilligt att svara?",
    a: "Ja. Medarbetarna väljer själva om de vill svara, och kan när som helst sluta få frågor med en länk på sidan där de svarar.",
  },
  {
    grupp: "svar",
    q: "Kan vi skriva egna frågor?",
    a: "Ja. Ni kan välja frågor ur frågebanken och skriva egna.",
  },
  {
    grupp: "svar",
    q: "Hur ser vi om en åtgärd hjälpte?",
    a: "Ni sätter ett mål för ett område, i en avdelning eller i hela organisationen. Screndo ställer en uppföljande fråga i kommande utskick, och målet visar om resultatet har förbättrats sedan ni började.",
    mer: { href: "/fran-fraga-till-atgard", text: "Från fråga till åtgärd" },
  },
  {
    grupp: "trygghet",
    q: "Vad händer med svaren i små avdelningar?",
    a: "Inga resultat visas för grupper med färre än fem svar. I små avdelningar sparas svaren bara för hela organisationen, så att de räknas med utan att avdelningen pekas ut.",
    mer: { href: "/anonymitet", text: "Anonymitet" },
  },
  {
    grupp: "trygghet",
    q: "Hur länge sparas svaren?",
    a: "Svar och anonyma rapporter raderas efter tre år. När avtalet avslutas raderas all er data 120 dagar efter avslutet.",
  },
  {
    grupp: "trygghet",
    q: "Hur loggar man in?",
    a: "Den som ansvarar för Screndo och chefer loggar in med en engångskod i mejlet. Bara den som är inbjuden kan logga in. Medarbetarna svarar utan inloggning.",
  },
];

export const FAQ_MER_EN: FaqItem[] = [
  {
    grupp: "om",
    q: "What is eNPS?",
    a: "eNPS shows how likely employees are to recommend you as a workplace, on a scale from 0 to 10. The question is included in some of the send-outs, and you see how the result develops over time.",
  },
  {
    grupp: "svar",
    q: "Is it voluntary to answer?",
    a: "Yes. Employees choose whether they want to answer, and can stop receiving questions at any time through a link on the page where they answer.",
  },
  {
    grupp: "svar",
    q: "Can we write our own questions?",
    a: "Yes. You can choose questions from the question bank and write your own.",
  },
  {
    grupp: "svar",
    q: "How do we see whether an action helped?",
    a: "You set a goal for an area, in a department or in the whole organisation. Screndo asks a follow-up question in coming send-outs, and the goal shows whether the result has improved since you started.",
    mer: { href: "/fran-fraga-till-atgard", text: "From question to action" },
  },
  {
    grupp: "trygghet",
    q: "What happens to answers in small departments?",
    a: "No results are shown for groups with fewer than five answers. In small departments, answers are stored only for the whole organisation, so that they count without pointing out the department.",
    mer: { href: "/anonymitet", text: "Anonymity" },
  },
  {
    grupp: "trygghet",
    q: "How long are answers kept?",
    a: "Answers and anonymous reports are deleted after three years. When the agreement ends, all your data is deleted 120 days after the end date.",
  },
  {
    grupp: "trygghet",
    q: "How do you log in?",
    a: "The person responsible for Screndo and managers log in with a one-time code sent by email. Only people who have been invited can log in. Employees answer without logging in.",
  },
];
