import type { Metadata } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import { LanguageProvider } from "@/lib/LanguageContext";
import CookieConsent from "@/components/CookieConsent";
import SmoothScroll from "@/components/SmoothScroll";
import JsonLd from "@/components/JsonLd";
import { OG_IMAGE, PAGES, SITE_NAME, SITE_URL, organizationJsonLd, websiteJsonLd } from "@/lib/seo";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Rubriktypsnitt för hela sidan (brödtext förblir Inter ovan). Smalare
// bokstäver än Inter vid samma vikt, vilket är varför det används här
// i stället — se .font-heading i globals.css för vikt/spårning/radhöjd.
const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  // Bas för relativa adresser i metadata, t.ex. delningsbilden /og-image.png
  // och de kanoniska adresserna.
  metadataBase: new URL(SITE_URL),
  // Startsidans titel och beskrivning som standard. Varje sida sätter sina
  // egna via pageMetadata() i lib/seo.ts.
  title: PAGES["/"].title,
  description: PAGES["/"].description,
  applicationName: SITE_NAME,
  // Nedskalade kopior av nyfavicon.png (2048x2048, 350 kB), som annars
  // hämtades med hög prioritet på varje sida.
  icons: {
    icon: [{ url: "/favicon-192.png", sizes: "192x192", type: "image/png" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  robots: { googleBot: { noimageindex: true } },
  verification: { google: "mjIBIF1f28mY21N6YttL9-o8HC1i2-qgGnmNgpQjRio" },
  openGraph: {
    title: PAGES["/"].title,
    description: PAGES["/"].description,
    url: "/",
    siteName: SITE_NAME,
    locale: "sv_SE",
    type: "website",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGES["/"].title,
    description: PAGES["/"].description,
    images: [OG_IMAGE.url],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // suppressHydrationWarning: skriptet nedan sätter data-consent på <html>
    // innan React tar över, och det ska inte räknas som en avvikelse.
    <html lang="sv" className="dark" suppressHydrationWarning>
      <head>
        {/* Före första ritningen: döljer cookiebannern om besökaren redan
            har gjort ett val (CookieConsent.tsx), och döljer sidan en stund
            för den som har valt engelska, tills den engelska texten är på
            plats (LanguageContext.tsx; globals.css visar den ändå efter
            högst 1,2 sekunder). */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var d=document.documentElement;if(localStorage.getItem('cookie_consent'))d.setAttribute('data-consent','');if(location.pathname.indexOf('/en/')===0){d.lang='en'}else if(localStorage.getItem('screndo-lang')==='en'){d.lang='en';d.setAttribute('data-lang-wait','')}}catch(e){}",
          }}
        />
      </head>
      <body className={`${inter.variable} ${interTight.variable} ${inter.className}`} style={{ background: "var(--page-bg)", color: "var(--ink)", margin: 0 }}>
        {/* Vem Screndo är, på varje sida (Organization och WebSite). */}
        <JsonLd data={[organizationJsonLd, websiteJsonLd]} />
        <SmoothScroll />
        <LanguageProvider>
          {children}
          <CookieConsent />
        </LanguageProvider>
      </body>
    </html>
  );
}
