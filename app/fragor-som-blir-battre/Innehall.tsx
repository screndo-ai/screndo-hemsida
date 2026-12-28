'use client'

import FeaturePage, { type FeatureText } from "@/components/FeaturePage";
import { QuestionMock, R } from "@/components/ProductVisuals";
import { useLanguage } from "@/lib/LanguageContext";

// Kontrollerat mot plattformen (dashboard-v2) 2026-12-28: förslagen är
// en fast regel (fragebatteriets_forslag, 0122 och 0149, mål i 0149), frågebanken
// (0150, 0152), egna frågor under Frågebatteriet.
const TEXT: Record<"sv" | "en", FeatureText> = {
  sv: {
    title: "Frågor som blir bättre",
    sub: "Screndo föreslår fler frågor där resultatet är lågt eller sjunker, så att ni förstår vad som ligger bakom. Ni väljer vilka som används.",
    rowsHead: "Så utvecklas frågorna",
    rows: [
      {
        head: "En frågebank som bygger på forskning",
        paras: [
          "Frågorna i frågebanken bygger på forskning om arbetsmiljö. De är korta, lätta att förstå och indelade i sex områden, från arbetsbelastning till meningsfullhet. Ni kan också skriva egna frågor."
        ]
      },
      {
        head: "Förslag där ni behöver förstå mer",
        paras: [
          "När en mätning har stängt läser Screndo av resultatet. Är det lågt eller har det sjunkit får ni förslag på fler frågor inom samma område.",
          "Har ni satt ett mål kan ni också få förslag på frågor som följer upp det."
        ]
      },
      {
        head: "Ni bestämmer",
        paras: [
          "En föreslagen fråga kan gälla bara nästa mätning eller läggas till löpande. Det är den som ansvarar för Screndo hos er som väljer."
        ]
      },
      {
        head: "Ni ser frågorna i förväg",
        paras: [
          "De kommande frågorna visas innan de går ut, och ni kan byta ut dem när som helst."
        ]
      }
    ],
    cardsHead: "Det här ger det er",
    cards: [
      {
        head: "Tydligare orsaker",
        text: "Ett lågt resultat visar att något behöver ses över. Fler frågor inom området hjälper er att förstå vad det är."
      },
      {
        head: "Fortsatt korta utskick",
        text: "Medarbetarna får en fråga åt gången, även när ni lägger till fler frågor."
      },
      {
        head: "Frågor som passar er",
        text: "Med tiden handlar frågorna om det som är aktuellt hos er."
      }
    ]
  },
  en: {
    title: "Questions that get better",
    sub: "Screndo suggests more questions where the result is low or dropping, so that you understand what lies behind it. You choose which ones are used.",
    rowsHead: "How the questions develop",
    rows: [
      {
        head: "A question bank based on research",
        paras: [
          "The questions in the question bank are based on research on the work environment. They are short, easy to understand and divided into six areas, from workload to meaningfulness. You can also write your own questions."
        ]
      },
      {
        head: "Suggestions where you need to understand more",
        paras: [
          "When a survey has closed, Screndo reads the result. If it is low or has dropped, you get suggestions for more questions in the same area.",
          "If you have set a goal, you can also get suggestions for questions that follow it up."
        ]
      },
      {
        head: "You decide",
        paras: [
          "A suggested question can apply to the next survey only or be added to the rotation. The person responsible for Screndo at your organisation chooses."
        ]
      },
      {
        head: "You see the questions in advance",
        paras: [
          "The upcoming questions are shown before they go out, and you can swap them at any time."
        ]
      }
    ],
    cardsHead: "What it gives you",
    cards: [
      {
        head: "Clearer causes",
        text: "A low result shows that something needs attention. More questions in the area help you understand what it is."
      },
      {
        head: "Send-outs stay short",
        text: "Employees get one question at a time, even when you add more questions."
      },
      {
        head: "Questions that suit you",
        text: "Over time, the questions cover what is relevant to your organisation."
      }
    ]
  }
};

export default function Innehall() {
  const { lang } = useLanguage();
  return <FeaturePage text={TEXT[lang]} visual={<R className="home-smart-card" variant="fade"><QuestionMock /></R>} more={["Pulse", "Flow", "Ask"]} />;
}
