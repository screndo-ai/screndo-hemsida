'use client'

import { FaqList } from "@/components/Faq";
import { MoreLinks } from "@/components/FeaturePage";
import { PageHero } from "@/components/PageShell";
import { FAQ, FAQ_EN, FAQ_GRUPPER, FAQ_MER, FAQ_MER_EN } from "@/lib/faq";
import { useLanguage } from "@/lib/LanguageContext";

const TEXT = {
  sv: { title: "Vanliga frågor", sub: "Svar om hur Screndo fungerar, hur anonymiteten skyddas och hur ni kommer igång." },
  en: { title: "Frequently asked questions", sub: "Answers about how Screndo works, how anonymity is protected and how you get started." },
};

// Alla frågor i fyra grupper: samma frågor som på startsidan, och några till.
export default function Innehall() {
  const { lang, t } = useLanguage();
  const alla = lang === "en" ? [...FAQ_EN, ...FAQ_MER_EN] : [...FAQ, ...FAQ_MER];
  return (
    <>
      <PageHero
        title={TEXT[lang].title}
        sub={TEXT[lang].sub}
        action={<a href="/book-intro" className="hero-cta">{t.bookIntro}</a>}
      />
      <div className="page-section" style={{ paddingTop: 0 }}>
        <div className="home-wrap">
          {FAQ_GRUPPER.map((g) => (
            <section key={g.key} className="faq-group" aria-labelledby={`fragor-${g.key}`}>
              <h2 className="home-mid" id={`fragor-${g.key}`}>{g[lang]}</h2>
              <FaqList items={alla.filter((f) => f.grupp === g.key)} />
            </section>
          ))}
        </div>
      </div>
      <MoreLinks more={["Pulse", "Anon", "Security"]} />
    </>
  );
}
