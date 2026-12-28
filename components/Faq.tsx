'use client'

import Link from "next/link";
import { useLanguage } from "@/lib/LanguageContext";
import { FAQ, FAQ_EN, type FaqItem } from "@/lib/faq";

// Utfällbara frågor. Raderna är <details>, så hela den svenska texten finns
// i HTML:en från servern; på engelska byts listan i webbläsaren.
export function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="faq">
      {items.map((f, i) => (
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
  );
}

// Vanliga frågor på startsidan (ankare #vanliga-fragor). Texterna står i
// lib/faq.ts. Sidan /vanliga-fragor visar samma frågor i grupper, och fler.
export default function Faq() {
  const { lang } = useLanguage();
  return (
    <section className="home-section home-faq" id="vanliga-fragor" aria-labelledby="vanliga-fragor-rubrik">
      <div className="home-wrap">
        <h2 className="home-big" id="vanliga-fragor-rubrik">
          {lang === "en" ? "Frequently asked questions" : "Vanliga frågor"}
        </h2>
        <FaqList items={lang === "en" ? FAQ_EN : FAQ} />
      </div>
    </section>
  );
}
