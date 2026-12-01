'use client'

import Link from "next/link";
import { useLanguage } from "@/lib/LanguageContext";
import { FAQ, FAQ_EN } from "@/lib/faq";

// Vanliga frågor på startsidan (ankare #vanliga-fragor). Texterna står i
// lib/faq.ts. Raderna är <details>, så hela den svenska texten finns i
// HTML:en från servern; på engelska byts listan i webbläsaren.
export default function Faq() {
  const { lang } = useLanguage();
  const list = lang === "en" ? FAQ_EN : FAQ;
  return (
    <section className="home-section home-faq" id="vanliga-fragor" aria-labelledby="vanliga-fragor-rubrik">
      <div className="home-wrap">
        <h2 className="home-big" id="vanliga-fragor-rubrik">
          {lang === "en" ? "Frequently asked questions" : "Vanliga frågor"}
        </h2>
        <div className="faq">
          {list.map((f, i) => (
            <details key={i} className="faq-item">
              <summary>
                <h3>{f.q}</h3>
                <span className="faq-icon" aria-hidden="true" />
              </summary>
              <div className="faq-a">
                <p>{f.a}</p>
                {f.mer && <Link href={f.mer.href}>{f.mer.text}</Link>}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
