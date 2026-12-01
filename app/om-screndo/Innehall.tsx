'use client'

import Image from "next/image";
import { PageHero } from "@/components/PageShell";
import { useLanguage } from "@/lib/LanguageContext";

// Det enda att ta med sig: ett litet bolag i Halmstad som hjälper
// arbetsplatser att samla in återkoppling och göra något av den, också där
// många inte sitter vid en dator.
// Ingen berättelse och inget årtal förrän Benjamin skickar dem.
const TEXT = {
  sv: {
    title: "Om Screndo",
    alt: "Högskolan i Halmstad",
    byggtHead: "Byggt i Halmstad.",
    byggtText:
      "Screndo grundades och utvecklas i Halmstad av Benjamin Palm. Screndo startade på HighFive Innovationsarena vid Högskolan i Halmstad och har nära band till forskningen där.",
    varforHead: "Varför Screndo finns.",
    varforText:
      "De flesta frågar sina medarbetare en gång om året. Screndo finns för att ni ska kunna se läget löpande och göra något av det, även där många inte sitter vid en dator.",
  },
  en: {
    title: "About Screndo",
    alt: "Halmstad University",
    byggtHead: "Built in Halmstad.",
    byggtText:
      "Screndo was founded and is developed in Halmstad by Benjamin Palm. Screndo started at HighFive Innovation Arena at Halmstad University and has close ties to the research there.",
    varforHead: "Why Screndo exists.",
    varforText:
      "Most organisations ask their employees once a year. Screndo exists so that you can see where things stand continuously and act on it, even where many people do not sit at a computer.",
  },
};

export default function Innehall() {
  const { lang } = useLanguage();
  const t = TEXT[lang];
  return (
    <>
      <PageHero title={t.title} />

      <section className="page-section" style={{ paddingTop: 0 }}>
        <div className="home-wrap home-research">
          <div className="home-photo">
            <Image
              src="/hskolan.jpg"
              alt={t.alt}
              fill
              preload
              fetchPriority="high"
              sizes="(max-width: 900px) calc(100vw - 2 * clamp(16px, 5vw, 72px)), min(665px, 46vw)"
              style={{ objectFit: "cover", objectPosition: "50% 50%" }}
            />
          </div>
          <div>
            <h2 className="home-big">{t.byggtHead}</h2>
            <p className="home-lede" style={{ marginTop: "24px" }}>
              {t.byggtText}
            </p>
          </div>
        </div>
      </section>

      <section className="page-section page-center">
        <div className="home-wrap">
          <h2 className="home-big">{t.varforHead}</h2>
          <p className="home-lede">{t.varforText}</p>
        </div>
      </section>
    </>
  );
}
