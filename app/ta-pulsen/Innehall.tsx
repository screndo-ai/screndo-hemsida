'use client'

import FeaturePage, { type FeatureText } from "@/components/FeaturePage";
import { TrendChart } from "@/components/ProductVisuals";
import { useLanguage } from "@/lib/LanguageContext";

// Kontrollerat mot plattformen (dashboard-v2) 2026-12-28: en fråga per
// utskick (0036), frekvenserna och de sex områdena (data/v2/puls.ts), skalan 0
// till 100 och när resultat visas (lib/ai/chattsvar.ts, KARTA.md).
const TEXT: Record<"sv" | "en", FeatureText> = {
  sv: {
    title: "Ta pulsen på organisationen",
    sub: "Med löpande pulsmätning och eNPS följer ni hur varje avdelning och hela organisationen har det, och ser förändringar medan de går att påverka.",
    rowsHead: "Så fungerar pulsmätningen",
    rows: [
      {
        head: "En fråga åt gången",
        paras: [
          "Varje utskick har en fråga, ibland tillsammans med eNPS-frågan, och tar under en minut att svara på. Medarbetarna öppnar den via en länk i sms eller mejl, eller genom att skanna en QR-skylt.",
          "Det behövs ingen app och ingen inloggning, så även den som arbetar utan dator kan svara."
        ]
      },
      {
        head: "Ni väljer hur ofta",
        paras: [
          "Frågorna går ut varje vecka, varannan vecka eller var fjärde vecka. När schemat är satt sköts utskicken automatiskt, och ni kan pausa dem när ni behöver."
        ]
      },
      {
        head: "Sex områden som påverkar arbetsdagen",
        paras: [
          "Frågorna handlar om arbetsbelastning, ledarskap, trygghet, erkännande, tydlighet och meningsfullhet. Frågebanken bygger på forskning om arbetsmiljö.",
          "Resultatet visas på en skala från 0 till 100, så att samma område går att jämföra från gång till gång."
        ]
      },
      {
        head: "eNPS över tid",
        paras: [
          "eNPS visar hur gärna medarbetarna rekommenderar er som arbetsplats. Frågan följer med i vissa av utskicken, och ni ser hur svaret utvecklas."
        ]
      }
    ],
    cardsHead: "Det här ser ni",
    cards: [
      {
        head: "Utveckling över tid",
        text: "Följ hela organisationen och jämför med en avdelning i taget."
      },
      {
        head: "När något sjunker",
        text: "Startsidan i Screndo visar när ett område sjunker i en avdelning, så att ni kan agera tidigt."
      },
      {
        head: "Vad som ligger bakom",
        text: "Medarbetarna kan skriva med egna ord. När tillräckligt många har svarat sammanfattar Screndo det utan citat."
      }
    ]
  },
  en: {
    title: "Take the pulse of the organisation",
    sub: "With continuous pulse surveys and eNPS, you follow how every department and the whole organisation is doing, and see changes while they can still be influenced.",
    rowsHead: "How the pulse surveys work",
    rows: [
      {
        head: "One question at a time",
        paras: [
          "Each send-out has one question, sometimes together with the eNPS question, and takes less than a minute to answer. Employees open it through a link in a text message or email, or by scanning a QR sign.",
          "No app and no login are needed, so people who work without a computer can answer too."
        ]
      },
      {
        head: "You choose how often",
        paras: [
          "The questions go out every week, every other week or every four weeks. Once the schedule is set, the send-outs run automatically, and you can pause them when you need to."
        ]
      },
      {
        head: "Six areas that shape the working day",
        paras: [
          "The questions cover workload, leadership, safety, recognition, clarity and meaningfulness. The question bank is based on research on the work environment.",
          "Results are shown on a scale from 0 to 100, so that the same area can be compared from one time to the next."
        ]
      },
      {
        head: "eNPS over time",
        paras: [
          "eNPS shows how likely employees are to recommend you as a workplace. The question is included in some of the send-outs, and you see how the result develops."
        ]
      }
    ],
    cardsHead: "What you see",
    cards: [
      {
        head: "Progress over time",
        text: "Follow the whole organisation and compare it with one department at a time."
      },
      {
        head: "When something drops",
        text: "The start page in Screndo shows when an area drops in a department, so that you can act early."
      },
      {
        head: "What lies behind it",
        text: "Employees can write in their own words. Once enough people have answered, Screndo summarises it without quotes."
      }
    ]
  }
};

export default function Innehall() {
  const { lang } = useLanguage();
  return <FeaturePage text={TEXT[lang]} visual={<TrendChart />} more={["Flow", "Questions", "Anon"]} />;
}
