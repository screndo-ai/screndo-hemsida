'use client'

import FeaturePage, { type FeatureText } from "@/components/FeaturePage";
import { FlowSteps } from "@/components/ProductVisuals";
import { useLanguage } from "@/lib/LanguageContext";

// Kontrollerat mot plattformen (dashboard-v2) 2026-12-28: mätningen
// stänger när perioden är slut (LAGRINGSTIDER.md), lägesbilden med åtgärd
// (lib/ai/lage.ts), Föreslå åtgärd och Mål (app/fokus, lib/v2/mallagen.ts),
// rapporternas teman (lib/ai/teman.ts).
const TEXT: Record<"sv" | "en", FeatureText> = {
  sv: {
    title: "Från fråga till åtgärd",
    sub: "Screndo är med från att frågan går ut tills ni ser om åtgärden hjälpte. Så går det till, steg för steg.",
    rowsHead: "Det här händer i varje steg",
    rows: [
      {
        head: "Medarbetarna svarar",
        paras: [
          "Frågan kommer via sms eller mejl, eller finns på en QR-skylt på arbetsplatsen. Den som vill kan också skriva något med egna ord.",
          "Mätningen är öppen fram till nästa utskick. Resultatet visas när den har stängt."
        ]
      },
      {
        head: "Ni ser läget",
        paras: [
          "Resultatet visas per avdelning och för hela organisationen, bredvid resultatet från förra gången samma område mättes. När tillräckligt många har svarat skriver Screndo också en kort sammanfattning."
        ]
      },
      {
        head: "Ni får ett förslag",
        paras: [
          "Till sammanfattningen hör ett förslag på vad som är rimligt att börja med. När ni sätter ett mål kan ni också be Screndo föreslå en åtgärd. Förslaget går att ändra, och ni bestämmer vad som ska göras."
        ]
      },
      {
        head: "Ni sätter ett mål",
        paras: [
          "Ett mål gäller ett område, i en avdelning eller i hela organisationen, och har ett målvärde och en tidsram. Då är det tydligt vad ni vill förbättra och till när."
        ]
      },
      {
        head: "Ni följer upp",
        paras: [
          "Screndo ställer en uppföljande fråga i kommande utskick. Målet visar om resultatet har förbättrats, är oförändrat eller har försämrats sedan ni började."
        ]
      }
    ],
    cardsHead: "Medarbetarna kan höra av sig när som helst",
    cards: [
      {
        head: "Anonym rapportering",
        text: "Varje arbetsplats får en egen sida och en QR-skylt. Där kan medarbetare skriva om ett problem eller om något som fungerar bra, utan att logga in."
      },
      {
        head: "Rätt person läser",
        text: "Rapporterna läses av den som ansvarar för Screndo hos er, aldrig av chefer."
      },
      {
        head: "Återkommande ämnen",
        text: "När det finns tillräckligt många rapporter sammanfattar Screndo vad som återkommer och vad som är nytt."
      }
    ]
  },
  en: {
    title: "From question to action",
    sub: "Screndo is with you from the moment the question goes out until you see whether the action helped. This is how it works, step by step.",
    rowsHead: "What happens in each step",
    rows: [
      {
        head: "Employees answer",
        paras: [
          "The question arrives by text message or email, or is on a QR sign at the workplace. Those who want to can also write something in their own words.",
          "The survey stays open until the next send-out. The result is shown once it has closed."
        ]
      },
      {
        head: "You see where things stand",
        paras: [
          "Results are shown for each department and for the whole organisation, next to the result from the last time the same area was measured. Once enough people have answered, Screndo also writes a short summary."
        ]
      },
      {
        head: "You get a suggestion",
        paras: [
          "The summary comes with a suggestion on what is reasonable to start with. When you set a goal, you can also ask Screndo to suggest an action. The suggestion can be edited, and you decide what to do."
        ]
      },
      {
        head: "You set a goal",
        paras: [
          "A goal covers one area, in a department or in the whole organisation, and has a target value and a time frame. That makes it clear what you want to improve and by when."
        ]
      },
      {
        head: "You follow up",
        paras: [
          "Screndo asks a follow-up question in coming send-outs. The goal shows whether the result has improved, is unchanged or has declined since you started."
        ]
      }
    ],
    cardsHead: "Employees can speak up at any time",
    cards: [
      {
        head: "Anonymous reporting",
        text: "Each workplace gets its own page and a QR sign. Employees can write about a problem, or about something that works well, without logging in."
      },
      {
        head: "The right person reads it",
        text: "Reports are read by the person responsible for Screndo at your organisation, never by managers."
      },
      {
        head: "Recurring topics",
        text: "Once there are enough reports, Screndo summarises what keeps coming up and what is new."
      }
    ]
  }
};

export default function Innehall() {
  const { lang } = useLanguage();
  return <FeaturePage text={TEXT[lang]} visual={<FlowSteps />} wide more={["Pulse", "Ask", "Questions"]} />;
}
