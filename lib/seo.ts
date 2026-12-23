import type { Metadata } from "next";

// Allt som rör sökmotorer och delningskort på ett ställe: adressen, varje
// sidas titel och beskrivning, och den strukturerade datan (JSON-LD).
//
// Titlarna och beskrivningarna används både av servern (metadata i varje
// sida) och av LanguageContext, som byter till engelska i webbläsaren när
// besökaren har valt EN. Alla sidor har båda språken.

export const SITE_URL = "https://www.screndo.com";
export const SITE_NAME = "Screndo";
export const LINKEDIN_URL = "https://www.linkedin.com/company/screndo";
export const OG_IMAGE = { url: "/og-image.png", width: 1200, height: 630, alt: "Screndo. Från insikt till handling" };

export type PagePath =
  | "/"
  | "/sa-fungerar-screndo"
  | "/pulsmatning-eller-medarbetarenkat"
  | "/sakerhet-och-dataskydd"
  | "/om-screndo"
  | "/book-intro"
  | "/privacy"
  | "/pris"
  | "/en/pricing";

type PageMeta = {
  title: string;
  description: string;
  // Namnet i brödsmulorna (BreadcrumbList), samma som i menyn och sidfoten.
  name: string;
  titleEn: string;
  descriptionEn: string;
  // Hur ofta sidan brukar ändras och hur viktig den är, för sitemap.xml.
  changeFrequency: "weekly" | "monthly" | "yearly";
  priority: number;
};

// Titel "Sidnamn | Screndo" och en egen beskrivning på 120 till 160 tecken
// per sida. Samma text går till og:title och og:description (pageMetadata).
export const PAGES: Record<PagePath, PageMeta> = {
  "/": {
    name: "Start",
    title: "Screndo | Från pulsmätning och anonym feedback till åtgärd",
    description:
      "Följ arbetsmiljön mellan medarbetarundersökningarna med pulsmätning, eNPS och anonym feedback. Svensk plattform, utvecklad i Halmstad.",
    titleEn: "Screndo | From pulse surveys and anonymous feedback to action",
    descriptionEn:
      "Follow the work environment between employee surveys with pulse surveys, eNPS and anonymous feedback. Swedish platform, developed in Halmstad.",
    changeFrequency: "monthly",
    priority: 1,
  },
  "/sa-fungerar-screndo": {
    name: "Så fungerar det",
    title: "Så fungerar det | Screndo",
    description:
      "Screndo samlar in anonym återkoppling, följer upp den och hjälper er att åtgärda. Så hänger pulsmätning, anonyma rapporter och förslag på åtgärder ihop.",
    titleEn: "How it works | Screndo",
    descriptionEn:
      "Screndo collects anonymous feedback, follows it up and helps you act on it. How pulse surveys, anonymous reports and suggested actions fit together.",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  "/pulsmatning-eller-medarbetarenkat": {
    name: "Puls eller årlig enkät",
    title: "Puls eller årlig enkät | Screndo",
    description:
      "Så skiljer sig löpande pulsmätning från den årliga medarbetarenkäten, vad var och en fångar och vad Screndo lägger till. Många använder båda.",
    titleEn: "Pulse or annual survey | Screndo",
    descriptionEn:
      "How continuous pulse surveys differ from the annual employee survey, what each one captures and what Screndo adds. Many organisations use both.",
    changeFrequency: "yearly",
    priority: 0.8,
  },
  "/sakerhet-och-dataskydd": {
    name: "Säkerhet och dataskydd",
    title: "Säkerhet och dataskydd | Screndo",
    description:
      "Så skyddar Screndo anonymiteten och era uppgifter: inga resultat för små grupper, var datan lagras, vem som ser vad och att AI inte tränas på svaren.",
    titleEn: "Security and data protection | Screndo",
    descriptionEn:
      "How Screndo protects anonymity and your data: no results for small groups, where data is stored, who sees what and that AI is not trained on answers.",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  "/pris": {
    name: "Pris",
    title: "Pris | Screndo",
    description:
      "Screndo har ett pris per anställd och månad, och allt ingår: pulsmätningar, anonym rapportering, AI-stöd, uppföljning av åtgärder och support.",
    titleEn: "Pricing | Screndo",
    descriptionEn:
      "Screndo has one price per employee and month, and everything is included: pulse surveys, anonymous reporting, AI support, follow-up of actions and support.",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  // Den engelska prissidan har en egen adress. Titeln och beskrivningen är
  // engelska oavsett språkval.
  "/en/pricing": {
    name: "Pricing",
    title: "Pricing | Screndo",
    description:
      "Screndo has one price per employee and month, and everything is included: pulse surveys, anonymous reporting, AI support, follow-up of actions and support.",
    titleEn: "Pricing | Screndo",
    descriptionEn:
      "Screndo has one price per employee and month, and everything is included: pulse surveys, anonymous reporting, AI support, follow-up of actions and support.",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  "/om-screndo": {
    name: "Om oss",
    title: "Om oss | Screndo",
    description:
      "Screndo grundades i Halmstad av Benjamin Palm och startade på HighFive Innovationsarena vid Högskolan i Halmstad. Läs varför Screndo finns.",
    titleEn: "About us | Screndo",
    descriptionEn:
      "Screndo was founded in Halmstad by Benjamin Palm and started at HighFive Innovation Arena at Halmstad University. Read why Screndo exists.",
    changeFrequency: "yearly",
    priority: 0.6,
  },
  "/book-intro": {
    name: "Boka ett intro",
    title: "Boka ett intro | Screndo",
    description:
      "Boka ett kort intro med Screndo. Vi visar hur plattformen fungerar, går igenom era behov och hör av oss inom en arbetsdag efter er förfrågan.",
    titleEn: "Book an intro | Screndo",
    descriptionEn:
      "Book a short intro with Screndo. We show you how the platform works, go through your needs and get back to you within one working day of your request.",
    changeFrequency: "yearly",
    priority: 0.7,
  },
  "/privacy": {
    name: "Integritetspolicy",
    title: "Integritetspolicy | Screndo",
    description:
      "Så hanterar Screndo de personuppgifter du lämnar när du bokar ett intro, vilka slags leverantörer som hjälper oss och dina rättigheter enligt GDPR.",
    titleEn: "Privacy policy | Screndo",
    descriptionEn:
      "How Screndo handles the personal data you give when you book an intro, what kinds of providers help us, and your rights under GDPR.",
    changeFrequency: "yearly",
    priority: 0.3,
  },
};

// Metadata för en sida: titel, beskrivning, kanonisk adress, Open Graph
// och Twitter. Next slår inte ihop openGraph med layoutens, så varje sida
// får hela uppsättningen, bilden inräknad.
// Sidor med en svensk och en engelsk adress pekar på varandra (hreflang).
const LANGUAGE_PAIRS: Partial<Record<PagePath, { sv: PagePath; en: PagePath }>> = {
  "/pris": { sv: "/pris", en: "/en/pricing" },
  "/en/pricing": { sv: "/pris", en: "/en/pricing" },
};

export function pageMetadata(path: PagePath): Metadata {
  const p = PAGES[path];
  const pair = LANGUAGE_PAIRS[path];
  const english = path.startsWith("/en/");
  return {
    title: p.title,
    description: p.description,
    alternates: {
      canonical: path,
      ...(pair && { languages: { "sv-SE": pair.sv, en: pair.en, "x-default": pair.sv } }),
    },
    openGraph: {
      title: p.title,
      description: p.description,
      url: path,
      siteName: SITE_NAME,
      locale: english ? "en_GB" : "sv_SE",
      type: "website",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: p.title,
      description: p.description,
      images: [OG_IMAGE.url],
    },
  };
}

// ---------------------------------------------------------------------
// Strukturerad data (JSON-LD)
// ---------------------------------------------------------------------

const ORG_ID = `${SITE_URL}/#organisation`;

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORG_ID,
  name: SITE_NAME,
  url: SITE_URL,
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/logo2.png`,
    width: 3000,
    height: 1000,
  },
  description:
    "Screndo är en plattform för att löpande samla in anonym återkoppling från medarbetare, följa upp den och se till att den leder till åtgärder. Återkopplingen kommer in genom pulsmätning via sms, mejl eller QR-skylt och genom anonym problemrapportering. Screndo sammanfattar resultaten, föreslår åtgärder och visar om de hjälpte.",
  foundingLocation: {
    "@type": "Place",
    name: "Halmstad",
    address: { "@type": "PostalAddress", addressLocality: "Halmstad", addressCountry: "SE" },
  },
  address: { "@type": "PostalAddress", addressLocality: "Halmstad", addressCountry: "SE" },
  slogan: "Engagemang som varar",
  founder: { "@type": "Person", name: "Benjamin Palm" },
  areaServed: { "@type": "Country", name: "Sverige" },
  sameAs: [LINKEDIN_URL],
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#webbplats`,
  name: SITE_NAME,
  alternateName: PAGES["/"].title,
  url: SITE_URL,
  inLanguage: "sv-SE",
  publisher: { "@id": ORG_ID },
};

export const softwareJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: SITE_NAME,
  url: SITE_URL,
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "Anonym medarbetarfeedback och uppföljning",
  operatingSystem: "Webbläsare",
  inLanguage: "sv-SE",
  description:
    "Screndo samlar anonym återkoppling från alla medarbetare, även dem utan dator, och visar var ni behöver agera och om åtgärden hjälper. Återkopplingen samlas in löpande genom pulsmätning via sms, mejl eller QR-skylt, och kunden väljer hur ofta. Inga resultat visas för grupper med färre än fem svar.",
  featureList: [
    "Löpande pulsmätning via sms, mejl eller QR-skylt, varje vecka, varannan vecka eller var fjärde vecka",
    "Ingen app och ingen inloggning för medarbetarna",
    "Anonyma svar, inga resultat för grupper med färre än fem svar och fritext först vid tio svar",
    "Anonym problemrapportering via en egen sida och QR-skylt, som bara den som ansvarar för Screndo hos kunden läser",
    "AI-sammanfattningar av fritext utan citat",
    "Förslag på åtgärder och mål som följs upp i kommande mätningar",
    "Förslag på fler frågor när resultatet i ett område är lågt eller sjunker",
    "Fråga Screndo, en AI-assistent som svarar på frågor om resultaten",
    "Utveckling över tid per avdelning och för hela organisationen",
    "eNPS",
  ],
  provider: { "@id": ORG_ID },
};

export function breadcrumbJsonLd(path: PagePath) {
  const items = [{ name: PAGES["/"].name, path: "/" as PagePath }];
  if (path !== "/") items.push({ name: PAGES[path].name, path });
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE_URL}${it.path === "/" ? "" : it.path}`,
    })),
  };
}

export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
