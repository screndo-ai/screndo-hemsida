'use client'

import { PageHero } from "@/components/PageShell";
import { useLanguage } from "@/lib/LanguageContext";

// Det enda att ta med sig: enkäten ger helheten en gång om året,
// pulsmätningen visar vad som händer däremellan. De går att kombinera.

type Rad = { vad: string; enkat: string; puls: string };

const TEXT: Record<"sv" | "en", {
  title: string;
  sub: string;
  sektion: string;
  tabell: string;
  fraga: string;
  enkat: string;
  puls: string;
  rader: Rad[];
  slutHead: string;
  slutText: string;
}> = {
  sv: {
    title: "Pulsmätning eller årlig enkät?",
    sub: "Båda har sin plats. Så skiljer de sig åt.",
    sektion: "Jämförelse",
    tabell: "Årlig medarbetarenkät jämförd med pulsmätning",
    fraga: "Fråga",
    enkat: "Årlig medarbetarenkät",
    puls: "Pulsmätning",
    rader: [
      { vad: "Hur ofta", enkat: "En gång om året.", puls: "Löpande, till exempel varje vecka eller var fjärde vecka." },
      { vad: "Omfattning", enkat: "Många frågor vid ett tillfälle.", puls: "Några få frågor åt gången." },
      { vad: "Bra på", enkat: "En bred bild som går att jämföra år för år.", puls: "Att visa utvecklingen och om en åtgärd hjälper." },
      { vad: "Missar", enkat: "Det som händer mellan gångerna.", puls: "Djupet vid ett enskilt tillfälle." },
      { vad: "Kräver", enkat: "Tid att fylla i en lång enkät.", puls: "Att någon följer resultaten och agerar." },
    ],
    slutHead: "Ni behöver inte välja.",
    slutText: "Enkäten ger helheten en gång om året. Pulsmätningen visar vad som händer däremellan.",
  },
  en: {
    title: "Pulse surveys or an annual survey?",
    sub: "Both have their place. This is how they differ.",
    sektion: "Comparison",
    tabell: "Annual employee survey compared with pulse surveys",
    fraga: "Question",
    enkat: "Annual employee survey",
    puls: "Pulse surveys",
    rader: [
      { vad: "How often", enkat: "Once a year.", puls: "Continuously, for example every week or every four weeks." },
      { vad: "Scope", enkat: "Many questions at one time.", puls: "A few questions at a time." },
      { vad: "Good at", enkat: "A broad picture that can be compared year on year.", puls: "Showing the trend and whether an action helps." },
      { vad: "Misses", enkat: "What happens between surveys.", puls: "The depth of a single occasion." },
      { vad: "Requires", enkat: "Time to fill in a long survey.", puls: "Someone who follows the results and acts on them." },
    ],
    slutHead: "You do not have to choose.",
    slutText: "The survey gives the full picture once a year. Pulse surveys show what happens in between.",
  },
};

export default function Innehall() {
  const { lang } = useLanguage();
  const t = TEXT[lang];
  return (
    <>
      <PageHero title={t.title} sub={t.sub} />

      <section className="page-section" style={{ paddingTop: 0 }} aria-label={t.sektion}>
        <div className="home-wrap">
          <div className="cmp" role="table" aria-label={t.tabell} style={{ marginTop: 0 }}>
            <div className="cmp-row cmp-head" role="row">
              <span role="columnheader">
                <span className="sr-only">{t.fraga}</span>
              </span>
              <span role="columnheader">{t.enkat}</span>
              <span role="columnheader">{t.puls}</span>
            </div>
            {t.rader.map((r, i) => (
              <div className="cmp-row" role="row" key={i}>
                <span className="cmp-label" role="rowheader">
                  {r.vad}
                </span>
                <span className="cmp-cell" role="cell">
                  <span className="cmp-cell-name">{t.enkat}</span>
                  {r.enkat}
                </span>
                <span className="cmp-cell" role="cell">
                  <span className="cmp-cell-name">{t.puls}</span>
                  {r.puls}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section page-center">
        <div className="home-wrap">
          <h2 className="home-big">{t.slutHead}</h2>
          <p className="home-lede">{t.slutText}</p>
        </div>
      </section>
    </>
  );
}
