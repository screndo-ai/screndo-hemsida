import PageShell, { PageHero } from "@/components/PageShell";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/pulsmatning-eller-medarbetarenkat");

// Det enda att ta med sig: enkäten ger helheten en gång om året,
// pulsmätningen visar vad som händer däremellan. De går att kombinera.

const ENKAT = "Årlig medarbetarenkät";
const PULS = "Pulsmätning";

const RADER = [
  { vad: "Hur ofta", enkat: "En gång om året.", puls: "Löpande, till exempel varje vecka eller var fjärde vecka." },
  { vad: "Omfattning", enkat: "Många frågor vid ett tillfälle.", puls: "Några få frågor åt gången." },
  { vad: "Bra på", enkat: "En bred bild som går att jämföra år för år.", puls: "Att visa utvecklingen och om en åtgärd hjälper." },
  { vad: "Missar", enkat: "Det som händer mellan gångerna.", puls: "Djupet vid ett enskilt tillfälle." },
  { vad: "Kräver", enkat: "Tid att fylla i en lång enkät.", puls: "Att någon följer resultaten och agerar." },
];

export default function PulsmatningEllerEnkat() {
  return (
    <PageShell path="/pulsmatning-eller-medarbetarenkat">
      <PageHero title="Pulsmätning eller årlig enkät?" sub="Båda har sin plats. Så skiljer de sig åt." />

      <section className="page-section" style={{ paddingTop: 0 }} aria-label="Jämförelse">
        <div className="home-wrap">
          <div className="cmp" role="table" aria-label="Årlig medarbetarenkät jämförd med pulsmätning" style={{ marginTop: 0 }}>
            <div className="cmp-row cmp-head" role="row">
              <span role="columnheader">
                <span className="sr-only">Fråga</span>
              </span>
              <span role="columnheader">{ENKAT}</span>
              <span role="columnheader">{PULS}</span>
            </div>
            {RADER.map((r) => (
              <div className="cmp-row" role="row" key={r.vad}>
                <span className="cmp-label" role="rowheader">
                  {r.vad}
                </span>
                <span className="cmp-cell" role="cell">
                  <span className="cmp-cell-name">{ENKAT}</span>
                  {r.enkat}
                </span>
                <span className="cmp-cell" role="cell">
                  <span className="cmp-cell-name">{PULS}</span>
                  {r.puls}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section page-center">
        <div className="home-wrap">
          <h2 className="home-big">Ni behöver inte välja.</h2>
          <p className="home-lede">Enkäten ger helheten en gång om året. Pulsmätningen visar vad som händer däremellan.</p>
        </div>
      </section>
    </PageShell>
  );
}
