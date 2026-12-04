import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HomeSections from "@/components/HomeSections";
import Faq from "@/components/Faq";
import { FAQ } from "@/lib/faq";
import SiteFooter from "@/components/SiteFooter";
import JsonLd from "@/components/JsonLd";
import { faqJsonLd, pageMetadata, softwareJsonLd } from "@/lib/seo";

// Titel, beskrivning, kanonisk adress, Open Graph och Twitter (lib/seo.ts).
// Delningsbilden public/og-image.png är 1200x630.
export const metadata = pageMetadata("/");

export default function Home() {
  return (
    <div style={{ background: "var(--page-bg)", minHeight: "100vh" }}>
      <JsonLd data={[softwareJsonLd, faqJsonLd(FAQ)]} />
      <Navbar />
      <main>
        <Hero />
        <HomeSections />
        {/* 11. Vanliga frågor, mellan forskningen och avslutningen i sidfoten (12) */}
        <div className="home">
          <Faq />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
