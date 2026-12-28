'use client'

import FeaturePage, { type FeatureText } from "@/components/FeaturePage";
import TrustList from "@/components/TrustList";
import { useLanguage } from "@/lib/LanguageContext";

// Varje påstående är kontrollerat mot plattformen (dashboard-v2) 2026-12-28:
// REGIONER-OCH-LAGRING.md (databasen i Stockholm, AI-tjänsten i någon av EU:s
// regioner), LAGRINGSTIDER.md (tre år, tolv månader, 120 dagar), KONTON.md
// (inloggningen) och informationssidan för medarbetare (app/info/[orgslug]).
// Inga leverantörsnamn; den fullständiga listan står i biträdesavtalet. Skriv
// aldrig att all data finns i Sverige eller inom EU. Ankarna #anonymitet och
// #vem-ser-vad finns kvar för gamla länkar.
const TEXT: Record<"sv" | "en", FeatureText> = {
  sv: {
    title: "Säkerhet och dataskydd",
    sub: "Screndo är ett litet bolag från Halmstad med höga krav på integritet. Här ser ni var uppgifterna finns, hur AI används och hur länge något sparas.",
    rowsHead: "Så hanterar vi era uppgifter",
    rows: [
      {
        head: "Var uppgifterna finns",
        paras: [
          "Databasen med svar och personuppgifter ligger i Stockholm, och AI-tjänsten körs inom EU. Sms skickas via en svensk leverantör.",
          "Vilka underbiträden vi använder, och var de behandlar uppgifter, står i personuppgiftsbiträdesavtalet."
        ]
      },
      {
        head: "Så används AI",
        paras: [
          "AI sammanfattar fritext utan citat, föreslår åtgärder och svarar på frågor om era resultat. Den arbetar med anonyma svar och sammanställda resultat.",
          "AI:n bedömer aldrig enskilda medarbetare, fattar inga beslut och tränas inte på era svar."
        ]
      },
      {
        head: "Avtal och ansvar",
        paras: [
          "Ni är personuppgiftsansvariga och Screndo är ert personuppgiftsbiträde. Personuppgiftsbiträdesavtalet och listan över underbiträden ingår."
        ]
      },
      {
        head: "Hur länge uppgifter sparas",
        paras: [
          "Svar och anonyma rapporter raderas efter tre år, och samtal i Fråga Screndo efter tolv månader. När avtalet avslutas raderas er data 120 dagar efter avslutet."
        ]
      },
      {
        head: "Inloggning",
        paras: [
          "Bara den som är inbjuden kan logga in, med en engångskod i mejlet. Chefer ser de avdelningar de har fått tillgång till."
        ]
      },
      {
        head: "Information till medarbetarna",
        paras: [
          "Medarbetarna kan läsa hur deras uppgifter behandlas på en egen sida, som är länkad från sidan där de svarar. Där står också att det är frivilligt att svara."
        ]
      }
    ],
    cardsHead: "Så skyddas den som svarar",
    cards: [
      {
        head: "Inga resultat för små grupper",
        text: "Resultat visas först när minst fem har svarat, och fritext sammanfattas först när minst tio har svarat.",
        id: "anonymitet"
      },
      {
        head: "Tydliga roller",
        text: "Chefer ser sina egna avdelningar, först när minst åtta har svarat, och läser aldrig de anonyma rapporterna.",
        id: "vem-ser-vad"
      },
      {
        head: "Ingen bedömning av individer",
        text: "Screndo visar läget för grupper. Ingen hos er eller hos oss ser vad en enskild person har svarat."
      }
    ]
  },
  en: {
    title: "Security and data protection",
    sub: "Screndo is a small company from Halmstad with high standards for privacy. Here you can see where the data is, how AI is used and how long things are kept.",
    rowsHead: "How we handle your data",
    rows: [
      {
        head: "Where the data is",
        paras: [
          "The database with answers and personal data is in Stockholm, and the AI service runs within the EU. Text messages are sent through a Swedish provider.",
          "The sub-processors we use, and where they process data, are listed in the data processing agreement."
        ]
      },
      {
        head: "How AI is used",
        paras: [
          "AI summarises free text without quotes, suggests actions and answers questions about your results. It works with anonymous answers and aggregated results.",
          "The AI never assesses individual employees, makes no decisions and is not trained on your answers."
        ]
      },
      {
        head: "Agreement and responsibility",
        paras: [
          "You are the data controller and Screndo is your data processor. The data processing agreement and the list of sub-processors are included."
        ]
      },
      {
        head: "How long data is kept",
        paras: [
          "Answers and anonymous reports are deleted after three years, and conversations in Ask Screndo after twelve months. When the agreement ends, your data is deleted 120 days after the end date."
        ]
      },
      {
        head: "Logging in",
        paras: [
          "Only people who have been invited can log in, with a one-time code sent by email. Managers see the departments they have been given access to."
        ]
      },
      {
        head: "Information for employees",
        paras: [
          "Employees can read how their data is processed on a separate page, which is linked from the page where they answer. It also says that answering is voluntary."
        ]
      }
    ],
    cardsHead: "How respondents are protected",
    cards: [
      {
        head: "No results for small groups",
        text: "Results are shown only once at least five people have answered, and free text is summarised only once at least ten have.",
        id: "anonymitet"
      },
      {
        head: "Clear roles",
        text: "Managers see their own departments, only once at least eight people have answered, and never read the anonymous reports.",
        id: "vem-ser-vad"
      },
      {
        head: "No assessment of individuals",
        text: "Screndo shows how groups are doing. No one at your organisation or at Screndo sees what an individual person has answered."
      }
    ]
  }
};

export default function Innehall() {
  const { lang } = useLanguage();
  return <FeaturePage text={TEXT[lang]} visual={<div className="home-smart-card"><TrustList /></div>} more={["Anon", "Roles", "Faq"]} />;
}
