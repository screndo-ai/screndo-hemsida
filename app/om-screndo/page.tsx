import Image from "next/image";
import PageShell, { PageHero } from "@/components/PageShell";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/om-screndo");

// Det enda att ta med sig: ett litet bolag i Halmstad som hjälper
// arbetsplatser att samla in återkoppling och göra något av den, också där
// många inte sitter vid en dator.
// Ingen berättelse och inget årtal förrän Benjamin skickar dem.
export default function OmScrendo() {
  return (
    <PageShell path="/om-screndo">
      <PageHero title="Om Screndo" />

      <section className="page-section" style={{ paddingTop: 0 }}>
        <div className="home-wrap home-research">
          <div className="home-photo">
            <Image
              src="/hskolan.jpg"
              alt="Högskolan i Halmstad"
              fill
              preload
              fetchPriority="high"
              sizes="(max-width: 900px) calc(100vw - 2 * clamp(16px, 5vw, 72px)), min(665px, 46vw)"
              style={{ objectFit: "cover", objectPosition: "50% 50%" }}
            />
          </div>
          <div>
            <h2 className="home-big">Byggt i Halmstad.</h2>
            <p className="home-lede" style={{ marginTop: "24px" }}>
              Screndo grundades och utvecklas i Halmstad av Benjamin Palm. Screndo startade på HighFive Innovationsarena
              vid Högskolan i Halmstad och har nära band till forskningen där.
            </p>
          </div>
        </div>
      </section>

      <section className="page-section page-center">
        <div className="home-wrap">
          <h2 className="home-big">Varför Screndo finns.</h2>
          <p className="home-lede">
            De flesta frågar sina medarbetare en gång om året. Screndo finns för att ni ska kunna se läget löpande och
            göra något av det, även där många inte sitter vid en dator.
          </p>
        </div>
      </section>
    </PageShell>
  );
}
