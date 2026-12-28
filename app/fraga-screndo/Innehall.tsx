'use client'

import FeaturePage, { type FeatureText } from "@/components/FeaturePage";
import { ChatMock, R } from "@/components/ProductVisuals";
import { useLanguage } from "@/lib/LanguageContext";

// Kontrollerat mot plattformen (dashboard-v2) 2026-12-28: underlaget och
// reglerna (lib/ai/chattsvar.ts, lib/ai/underlag.ts), sifferspärren och
// citatspärren (lib/ai/sparrar.ts), chefens avdelningar (chattunderlag, 0176),
// tidigare undersökningar bara för den ansvarige (0175).
const TEXT: Record<"sv" | "en", FeatureText> = {
  sv: {
    title: "Fråga Screndo",
    sub: "En AI-assistent som svarar på frågor om era resultat och avslutar med ett konkret förslag på vad ni kan göra.",
    rowsHead: "Så fungerar Fråga Screndo",
    rows: [
      {
        head: "Svar utifrån era egna resultat",
        paras: [
          "Ni skriver en fråga med egna ord. Svaret bygger på era senaste mätningar, era mål och sammanfattningarna av det medarbetarna har skrivit.",
          "Den som ansvarar för Screndo hos er kan ladda upp tidigare medarbetarundersökningar, som då tas med som bakgrund."
        ]
      },
      {
        head: "Siffrorna kontrolleras",
        paras: [
          "Innan ett svar visas kontrollerar Screndo att siffrorna i det finns i era resultat. Har för få svarat i en avdelning får ni veta att frågan inte går att besvara."
        ]
      },
      {
        head: "Chefer får svar om sina egna avdelningar",
        paras: [
          "En chef får svar om de avdelningar som chefen har tillgång till. Den som ansvarar för Screndo får svar om hela organisationen."
        ]
      },
      {
        head: "Anonymiteten gäller även här",
        paras: [
          "Svaren citerar aldrig vad någon har skrivit, och samma gränser gäller som i resten av Screndo. AI:n bedömer aldrig enskilda medarbetare, fattar inga beslut och tränas inte på era svar."
        ]
      }
    ],
    cardsHead: "Exempel på vad ni kan fråga",
    cards: [
      {
        head: "Vad borde vi ta upp på nästa personalmöte?",
        text: "Ni får ett ämne utifrån de senaste mätningarna och ett förslag på vad ni kan fråga gruppen."
      },
      {
        head: "Finns det någon avdelning där engagemanget sjunker?",
        text: "Ni får veta var resultatet har gått ned och vad ni kan börja med."
      },
      {
        head: "Har vårt mål gett resultat?",
        text: "Ni får veta hur det går med målet, med resultatet före och nu."
      }
    ]
  },
  en: {
    title: "Ask Screndo",
    sub: "An AI assistant that answers questions about your results and ends with a concrete suggestion on what you can do.",
    rowsHead: "How Ask Screndo works",
    rows: [
      {
        head: "Answers based on your own results",
        paras: [
          "You type a question in your own words. The answer is based on your latest surveys, your goals and the summaries of what employees have written.",
          "The person responsible for Screndo at your organisation can upload earlier employee surveys, which are then included as background."
        ]
      },
      {
        head: "The figures are checked",
        paras: [
          "Before an answer is shown, Screndo checks that the figures in it exist in your results. If too few people have answered in a department, you are told that the question cannot be answered."
        ]
      },
      {
        head: "Managers get answers about their own departments",
        paras: [
          "A manager gets answers about the departments the manager has access to. The person responsible for Screndo gets answers about the whole organisation."
        ]
      },
      {
        head: "Anonymity applies here too",
        paras: [
          "The answers never quote what someone has written, and the same limits apply as in the rest of Screndo. The AI never assesses individual employees, makes no decisions and is not trained on your answers."
        ]
      }
    ],
    cardsHead: "Examples of what you can ask",
    cards: [
      {
        head: "What should we bring up at the next staff meeting?",
        text: "You get a topic based on the latest surveys and a suggestion on what to ask the team."
      },
      {
        head: "Is there a department where engagement is dropping?",
        text: "You find out where the result has gone down and what you can start with."
      },
      {
        head: "Has our goal led to results?",
        text: "You find out how the goal is going, with the result before and now."
      }
    ]
  }
};

export default function Innehall() {
  const { lang } = useLanguage();
  return <FeaturePage text={TEXT[lang]} visual={<R className="home-smart-card" variant="fade"><ChatMock /></R>} more={["Flow", "Questions", "Security"]} />;
}
