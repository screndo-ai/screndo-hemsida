'use client'

import FeaturePage, { type FeatureText } from "@/components/FeaturePage";
import { useLanguage } from "@/lib/LanguageContext";

// Kontrollerat mot plattformen (dashboard-v2) 2026-12-28: rollerna
// ansvarig och chef (0014), fler än en ansvarig (0111), avdelningarna väljs vid
// inbjudan (app/installningar/chefer), chefen från åtta svar, inloggning med kod
// i mejlet och bara för inbjudna (KONTON.md, MFA.md), rapporterna bara för den
// ansvarige (0091).
const TEXT: Record<"sv" | "en", FeatureText> = {
  sv: {
    title: "Roller och behörighet",
    sub: "Den som ansvarar för Screndo hos er ser hela organisationen. Chefer ser de avdelningar de har fått tillgång till.",
    rowsHead: "Så fungerar rollerna",
    rows: [
      {
        head: "Den som ansvarar för Screndo hos er",
        paras: [
          "Det är oftast HR, och det kan finnas fler än en. Den ansvarige ser resultaten för hela organisationen, sköter frågorna, läser de anonyma rapporterna och bjuder in chefer."
        ]
      },
      {
        head: "Chefer",
        paras: [
          "En chef bjuds in av den ansvarige, som väljer om chefen ska se en, flera eller alla avdelningar. Chefen ser resultat först när minst åtta har svarat. Det är valfritt att bjuda in chefer."
        ]
      },
      {
        head: "Medarbetare",
        paras: [
          "Medarbetare har inget konto. De svarar via en länk eller en QR-skylt och kan lämna anonyma rapporter utan att logga in."
        ]
      },
      {
        head: "Inloggning",
        paras: [
          "Bara den som är inbjuden kan logga in. Inloggningen sker med en engångskod i mejlet, så det finns inget lösenord att komma ihåg."
        ]
      },
      {
        head: "Vi på Screndo",
        paras: [
          "Vi hjälper er att komma igång och svarar på frågor. Vi läser aldrig enskilda svar."
        ]
      }
    ]
  },
  en: {
    title: "Roles and access",
    sub: "The person responsible for Screndo at your organisation sees everything at organisation level. Managers see the departments they have been given access to.",
    rowsHead: "How the roles work",
    rows: [
      {
        head: "The person responsible for Screndo at your organisation",
        paras: [
          "This is usually HR, and there can be more than one. The person responsible sees results for the whole organisation, manages the questions, reads the anonymous reports and invites managers."
        ]
      },
      {
        head: "Managers",
        paras: [
          "A manager is invited by the person responsible, who chooses whether the manager can see one, several or all departments. The manager sees results only once at least eight people have answered. Inviting managers is optional."
        ]
      },
      {
        head: "Employees",
        paras: [
          "Employees have no account. They answer through a link or a QR sign and can submit anonymous reports without logging in."
        ]
      },
      {
        head: "Logging in",
        paras: [
          "Only people who have been invited can log in. You log in with a one-time code sent by email, so there is no password to remember."
        ]
      },
      {
        head: "We at Screndo",
        paras: [
          "We help you get started and answer your questions. We never read individual answers."
        ]
      }
    ]
  }
};

type Rad = { vad: string; ansvarig: string; chef: string };
const TABELL: Record<"sv" | "en", { namn: string; vad: string; ansvarig: string; chef: string; rader: Rad[] }> = {
  sv: {
    namn: "Vad den ansvarige och chefer kan se och göra",
    vad: "Del av Screndo",
    ansvarig: "Ansvarig för Screndo",
    chef: "Chef",
    rader: [
      { vad: "Resultat", ansvarig: "Hela organisationen och alla avdelningar", chef: "De avdelningar chefen har tillgång till" },
      { vad: "Fråga Screndo", ansvarig: "Svar om hela organisationen", chef: "Svar om de egna avdelningarna" },
      { vad: "Anonyma rapporter", ansvarig: "Läser rapporterna", chef: "Har inte tillgång" },
      { vad: "Frågor och utskick", ansvarig: "Väljer frågor och hur ofta de går ut", chef: "Har inte tillgång" },
      { vad: "Användare", ansvarig: "Bjuder in chefer och väljer avdelningar", chef: "Har inte tillgång" },
      { vad: "Vad en enskild person har svarat", ansvarig: "Visas aldrig", chef: "Visas aldrig" },
    ],
  },
  en: {
    namn: "What the person responsible and managers can see and do",
    vad: "Part of Screndo",
    ansvarig: "Responsible for Screndo",
    chef: "Manager",
    rader: [
      { vad: "Results", ansvarig: "The whole organisation and all departments", chef: "The departments the manager has access to" },
      { vad: "Ask Screndo", ansvarig: "Answers about the whole organisation", chef: "Answers about their own departments" },
      { vad: "Anonymous reports", ansvarig: "Reads the reports", chef: "No access" },
      { vad: "Questions and send-outs", ansvarig: "Chooses questions and how often they go out", chef: "No access" },
      { vad: "Users", ansvarig: "Invites managers and chooses departments", chef: "No access" },
      { vad: "What an individual has answered", ansvarig: "Never shown", chef: "Never shown" },
    ],
  },
};

// Samma tabell som på Puls eller årlig enkät (cmp-*).
function Tabell() {
  const { lang } = useLanguage();
  const t = TABELL[lang];
  return (
    <div className="cmp" role="table" aria-label={t.namn} style={{ marginTop: 0 }}>
      <div className="cmp-row cmp-head" role="row">
        <span role="columnheader">
          <span className="sr-only">{t.vad}</span>
        </span>
        <span role="columnheader">{t.ansvarig}</span>
        <span role="columnheader">{t.chef}</span>
      </div>
      {t.rader.map((r) => (
        <div className="cmp-row" role="row" key={r.vad}>
          <span className="cmp-label" role="rowheader">{r.vad}</span>
          <span className="cmp-cell" role="cell">
            <span className="cmp-cell-name">{t.ansvarig}</span>
            {r.ansvarig}
          </span>
          <span className="cmp-cell" role="cell">
            <span className="cmp-cell-name">{t.chef}</span>
            {r.chef}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function Innehall() {
  const { lang } = useLanguage();
  return <FeaturePage text={TEXT[lang]} visual={<Tabell />} wide more={["Anon", "Security", "Ask"]} />;
}
