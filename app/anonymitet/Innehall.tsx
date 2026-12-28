'use client'

import FeaturePage, { type FeatureText } from "@/components/FeaturePage";
import { useLanguage } from "@/lib/LanguageContext";

// Kontrollerat mot plattformen (dashboard-v2) 2026-12-28: gränserna fem,
// åtta och tio (min_anonymitetsgrans, min_fritextgrans), små avdelningar
// (0159), jämförelsen med helheten (differensregeln, 0114 och 0176), svaret
// utan namn (ANONYMITET-EN-MENING.md), rapporterna läses ordagrant av den
// ansvarige (0091), svarsfrekvensen först efter stängning (0202).
const TEXT: Record<"sv" | "en", FeatureText> = {
  sv: {
    title: "Anonymitet",
    sub: "Medarbetarna ska kunna svara ärligt utan att någon ser vem som har svarat. Skyddet är inbyggt i hur Screndo samlar in, sparar och visar svar.",
    rowsHead: "Så skyddas den som svarar",
    rows: [
      {
        head: "Svaren sparas utan namn",
        paras: [
          "Ett svar sparas utan uppgift om vem som lämnade det, och kopplingen mellan svar och den som svarade raderas när mätningen stänger.",
          "Medan mätningen är öppen vet systemet att någon har svarat, så att ingen får en påminnelse i onödan, men aldrig vad svaret var."
        ]
      },
      {
        head: "Små grupper skyddas",
        paras: [
          "Inga resultat visas för grupper med färre än fem svar. I små avdelningar sparas svaren bara för hela organisationen.",
          "Screndo ser också till att en dold avdelning inte går att räkna fram genom att jämföra andra avdelningar med helheten."
        ]
      },
      {
        head: "Egna ord sammanfattas",
        paras: [
          "Det medarbetarna skriver i en mätning visas aldrig ordagrant för chefer eller HR. När minst tio har svarat skriver Screndo en sammanfattning utan citat."
        ]
      },
      {
        head: "Inget visas under mätningen",
        paras: [
          "Resultat och svarsfrekvens visas först när mätningen har stängt, så att det inte går att följa svaren medan de kommer in."
        ]
      },
      {
        head: "Anonyma rapporter",
        paras: [
          "Den som skriver en anonym rapport loggar inte in, och ingen ser vem som skrev. Rapporten läses ordagrant av den som ansvarar för Screndo hos er, aldrig av chefer."
        ]
      }
    ],
    cardsHead: "Vem som ser vad",
    cards: [
      {
        head: "Medarbetaren",
        text: "Väljer själv om den vill svara och kan när som helst sluta få frågor."
      },
      {
        head: "Chefer och HR",
        text: "Ser sammanställningar för grupper, aldrig vad en enskild person har svarat."
      },
      {
        head: "Vi på Screndo",
        text: "Läser aldrig enskilda svar."
      }
    ]
  },
  en: {
    title: "Anonymity",
    sub: "Employees should be able to answer honestly without anyone seeing who has answered. The protection is built into how Screndo collects, stores and shows answers.",
    rowsHead: "How respondents are protected",
    rows: [
      {
        head: "Answers are stored without names",
        paras: [
          "An answer is stored without any record of who gave it, and the link between an answer and the person who gave it is deleted when the survey closes.",
          "While the survey is open, the system knows that someone has answered, so that no one gets an unnecessary reminder, but never what the answer was."
        ]
      },
      {
        head: "Small groups are protected",
        paras: [
          "No results are shown for groups with fewer than five answers. In small departments, answers are stored only for the whole organisation.",
          "Screndo also makes sure that a hidden department cannot be worked out by comparing other departments with the whole."
        ]
      },
      {
        head: "Free text is summarised",
        paras: [
          "What employees write in a survey is never shown word for word to managers or HR. Once at least ten people have answered, Screndo writes a summary without quotes."
        ]
      },
      {
        head: "Nothing is shown during the survey",
        paras: [
          "Results and response rates are shown only once the survey has closed, so that answers cannot be followed as they come in."
        ]
      },
      {
        head: "Anonymous reports",
        paras: [
          "Anyone who writes an anonymous report does so without logging in, and no one sees who wrote it. The report is read word for word by the person responsible for Screndo at your organisation, never by managers."
        ]
      }
    ],
    cardsHead: "Who sees what",
    cards: [
      {
        head: "The employee",
        text: "Chooses whether to answer and can stop receiving questions at any time."
      },
      {
        head: "Managers and HR",
        text: "See summaries for groups, never what an individual person has answered."
      },
      {
        head: "We at Screndo",
        text: "Never read individual answers."
      }
    ]
  }
};

const GRANSER: Record<"sv" | "en", { label: string; items: [number, string][] }> = {
  sv: {
    label: "Så många behöver svara",
    items: [
      [5, "svar behövs minst innan ett resultat visas"],
      [8, "svar behövs minst innan en chef ser resultatet"],
      [10, "svar behövs minst innan fritext sammanfattas"],
    ],
  },
  en: {
    label: "How many people need to answer",
    items: [
      [5, "answers at least before a result is shown"],
      [8, "answers at least before a manager sees the result"],
      [10, "answers at least before free text is summarised"],
    ],
  },
};

function Granser() {
  const { lang } = useLanguage();
  return (
    <ul className="page-limits" aria-label={GRANSER[lang].label}>
      {GRANSER[lang].items.map(([n, text]) => (
        <li key={n}>
          <b>{n}</b> <span>{text}</span>
        </li>
      ))}
    </ul>
  );
}

export default function Innehall() {
  const { lang } = useLanguage();
  return <FeaturePage text={TEXT[lang]} visual={<Granser />} wide more={["Roles", "Security", "Faq"]} />;
}
