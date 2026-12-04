'use client'

import { createContext, useContext, useEffect, useSyncExternalStore } from 'react'
import { usePathname } from 'next/navigation'
import { PAGES, type PagePath } from '@/lib/seo'

type Lang = 'sv' | 'en'

const translations = {
  sv: {
    // Privacy
    privacyHeadline: 'Integritetspolicy',
    lastUpdated: 'Uppdaterad i november 2026.',
    collectTitle: 'Vad vi samlar in',
    collectText: 'Vi samlar in den information du anger när du bokar ett intro: namn, jobbmejl, företagsnamn, jobbtitel och antal anställda.',
    whyTitle: 'Varför vi samlar in den',
    whyText: 'Vi använder informationen enbart för att kontakta dig om Screndo och förbereda vårt introduktionsmöte. Vi säljer inte din data och lämnar inte ut den till andra än de leverantörer som beskrivs nedan.',
    vendorsTitle: 'Vilka som hjälper oss',
    vendorsText: 'Vi använder några leverantörer för att driva webbplatsen och ta emot din förfrågan: en tjänst för drift av webbplatsen, en e-posttjänst som skickar bokningen till oss och, om du godkänner cookies, en tjänst för besöksstatistik. För Screndos plattform står den fullständiga listan över underbiträden i personuppgiftsbiträdesavtalet som kunder får.',
    keepTitle: 'Hur länge vi sparar den',
    keepText: 'Vi sparar din information så länge det behövs för att upprätthålla vår affärsrelation. Du kan begära radering när som helst.',
    rightsTitle: 'Dina rättigheter',
    rightsText: 'Enligt GDPR har du rätt att få tillgång till, korrigera eller radera dina personuppgifter. Kontakta oss via vår hemsida.',
    // Book intro form
    pageHeadline: 'Boka intro',
    pageSubline: 'Boka en kort introduktion, så visar vi hur det fungerar. Vi hör av oss inom en arbetsdag.',
    workEmail: 'Jobbmejl',
    firstName: 'Förnamn',
    lastName: 'Efternamn',
    companyName: 'Företagsnamn',
    jobTitle: 'Jobbtitel',
    companySize: 'Hur många är ni ungefär?',
    selectPlaceholder: 'Välj...',
    size1: '0-49',
    size2: '50-149',
    size3: '150-299',
    size4: '300-499',
    size5: '500+',
    textareaLabel: 'Något du vill att vi vet innan vi ses?',
    submitButton: 'Skicka förfrågan',
    submitButtonLoading: 'Skickar...',
    validationError: 'Fyll i det här obligatoriska fältet.',
    emailError: 'Skriv en giltig mejladress.',
    submitErrorMessage: 'Något gick fel. Försök igen om en stund.',
    confirmHeadline: 'Tack för att du hörde av dig.',
    confirmSubline: 'Vi hör av oss inom en arbetsdag.',
    // Navbar
    login: 'Logga in',
    homeLink: 'Screndo, till startsidan',
    bookIntro: 'Boka intro',
    navMain: 'Huvudmeny',
    navProduct: 'Produkt',
    navPrice: 'Pris',
    navMenuOpen: 'Öppna menyn',
    navMenuClose: 'Stäng menyn',
    navLanguage: 'Språk',
    navHowHead: 'Så fungerar det',
    navHowText: 'Från fråga till åtgärd, steg för steg.',
    navAnonHead: 'Anonymitet',
    navAnonText: 'Så skyddas den som svarar.',
    navAiHead: 'AI och data',
    navAiText: 'Var svaren lagras och hur AI används.',
    navFaqHead: 'Vanliga frågor',
    navFaqText: 'Svar på det som kunder ofta undrar.',
    homeActionHeadline: 'Återkoppling som leder till handling.',
    homeActionBody: 'Det många saknar i dagens verktyg är att det händer något efter mätningen. Screndo följer med hela vägen, från svaren till uppföljningen.',
    homeAction1Head: 'Se läget',
    homeAction1Text: 'Resultat per avdelning och för hela organisationen, löpande.',
    homeAction2Head: 'Få förslag',
    homeAction2Text: 'Screndo föreslår vad som är värt att göra utifrån svaren.',
    homeAction3Head: 'Följ upp',
    homeAction3Text: 'En uppföljningsfråga i nästa utskick visar om åtgärden hjälpte.',
    homeEngHeadline: 'Engagerade medarbetare.',
    homeEngBody: 'Engagemang syns i resultatet, och chefen gör stor skillnad. Därför behöver varje chef veta hur gruppen har det.',
    homeEng1Value: '12 %',
    homeEng1Text: 'av medarbetarna i Europa är engagerade i sitt arbete.',
    homeEng2Value: '23 %',
    homeEng2Text: 'högre lönsamhet i team med högt engagemang jämfört med team med lågt engagemang.',
    homeEng3Value: '70 %',
    homeEng3Text: 'av skillnaden i engagemang mellan olika team beror på chefen.',
    homeEngSource: 'Källa: Gallup.',
    homeEngSourceA: 'State of the Global Workplace 2026',
    homeEngSourceB: 'Q12-metaanalysen 2024',
    homeEngSourceC: 'om chefens betydelse, 2026',
    homePriceHeadline: 'Pris',
    homePriceSub: 'Ett pris per anställd och månad. Allt ingår.',
    homePrice1: 'Anonyma pulsmätningar',
    homePrice2: 'Utskick via sms, mejl och QR',
    homePrice3: 'Anonym rapportering via QR-skylt',
    homePrice4: 'Alla användare för HR och chefer',
    homePrice5: 'AI-stöd med förslag på åtgärder',
    homePrice6: 'Uppföljning av åtgärder',
    homePrice7: 'eNPS',
    homePrice8: 'Uppladdning av tidigare undersökningar',
    homePrice9: 'Support via mejl',
    homePrice10: 'Personuppgiftsbiträdesavtal',
    homePriceListLabel: 'Det här ingår',
    // Hero
    headline1: 'Från insikt till handling',
    subline: 'Screndo gör det enkelt för alla medarbetare att säga vad de tycker, löpande och anonymt. Ni får en aktuell bild av läget, förslag på vad ni kan göra och ser om det hjälpte.',
    // Startsidan under heron
    homeTransitionImageAlt: 'Två kollegor som skrattar tillsammans',
    homeFeaturesHeadline: 'Det här gör Screndo.',
    homeFeaturesIntro: 'Från medarbetarnas återkoppling till det ni gör med den.',
    homeFeatAHead: 'Återkoppling som kommer in löpande',
    homeFeatAText: 'Pulsmätningen sköter sig själv, så att ni alltid har en aktuell bild.',
    homeFeatBHead: 'Läget i hela organisationen',
    homeFeatBText: 'Statistik och analys per avdelning och för hela bolaget.',
    homeFeatCHead: 'eNPS och lojalitet',
    homeFeatCText: 'Hur gärna medarbetarna rekommenderar er, över tid.',
    homeFeatDHead: 'AI som hjälper er förstå',
    homeFeatDText: 'Fråga om era resultat och få svar grundade i er egen data.',
    homeFeatEHead: 'Frågor som blir bättre över tid',
    homeFeatEText: 'Screndo föreslår nya frågor där ni behöver förstå mer.',
    homeFeatFHead: 'Från resultat till åtgärd',
    homeFeatFText: 'Konkreta förslag på vad som är värt att göra, och uppföljning av dem.',
    homeFeatGHead: 'Utveckling över tid',
    homeFeatGText: 'Se om det blir bättre efter en förändring, utan att vänta ett år.',
    homeFeatHHead: 'Anonymt',
    homeFeatHText: 'Ingen ser vem som svarade, och fritexten sammanfattas utan citat.',
    homeFeatIHead: 'Anonym rapportering',
    homeFeatIText: 'Bara den som ansvarar för Screndo hos er läser, inte chefer.',
    homeChannelsHeadline: 'Ingen app, ingen inloggning.',
    homeChannelsBody: 'Medarbetarna svarar via sms, mejl eller QR‑skylt, och det tar några sekunder. Alla kan svara, även den som saknar jobbmejl.',
    homeChannelSmsHead: 'Sms',
    homeChannelSmsText: 'Frågan kommer direkt i mobilen och fungerar på vilken telefon som helst.',
    homeChannelMailHead: 'Mejl',
    homeChannelMailText: 'Frågan kommer via e\u2011post, och man kan svara både på telefon och dator.',
    homeChannelQrHead: 'QR-skylt',
    homeChannelQrText: 'En skylt som är enkel att sätta upp och skanna, så att även den som saknar jobbmejl och jobbtelefon kan svara.',
    homeResearchHeadline: 'Byggt på forskning om hur feedback blir drivkraft.',
    homeResearchBody: 'Frågorna bygger på etablerad forskning om arbetsmiljö. Screndo startade på HighFive Innovationsarena vid Högskolan i Halmstad och har nära band till forskningen där.',
    homeResearchImageAlt: 'Högskolan i Halmstad',
    homeTrustHeadline: 'Ett litet bolag från Halmstad. Höga krav på integritet.',
    homeTrust1Title: 'Ingen ser vem som svarade',
    homeTrust1Text: 'Kopplingen mellan svar och den som svarade raderas när mätningen stänger.',
    homeTrust2Title: 'Inga resultat för små grupper',
    homeTrust2Text: 'Resultat visas först när minst fem har svarat, och fritext först när minst tio har svarat.',
    homeTrust3Title: 'Lagring inom EU',
    homeTrust3Text: 'Svar och personuppgifter lagras i Stockholm, och AI-sammanfattningar görs inom EU.',
    homeTrust4Title: 'Ingen bedömning av individer',
    homeTrust4Text: 'Screndo visar läget för grupper och fattar inga beslut om enskilda.',
    homeTrust5Title: 'AI tränas inte på era svar',
    homeTrust5Text: 'Svaren används aldrig för att träna AI-modeller.',
    homeCtaHeadline: 'Vill ni se hur det skulle fungera hos er?',
    homeCtaBody: 'Boka en kort introduktion, så visar vi hur det fungerar.',
    footerContact: 'Kontakt',
    footerProduct: 'Produkt',
    footerCompany: 'Bolaget',
    footerLegal: 'Juridik',
    footerBook: 'Boka ett intro',
    footerSecurity: 'Säkerhet och dataskydd',
    footerCookies: 'Cookieinställningar',
    footerPrivacy: 'Integritetspolicy',
    homeTrustMore: 'Läs mer om säkerhet och dataskydd',
    footerHow: 'Så fungerar det',
    footerCompare: 'Puls eller årlig enkät',
    footerFaq: 'Vanliga frågor',
    footerAbout: 'Om Screndo',
    homeReadMore: 'Läs mer om hur Screndo fungerar',
    homeReadMoreOr: 'eller i',
    homeReadMoreFaq: 'vanliga frågor',
    footerCopyright: '© 2026 Screndo · Halmstad',
    // Login page
    loginHeadline: 'Logga in',
    emailLabel: 'E-post',
    passwordLabel: 'Lösenord',
    loginButton: 'Logga in',
    noAccount: 'Har du inget konto? Kontakta oss.',
    // Cookie banner
    cookieText: 'Vi använder cookies för att förbättra din upplevelse och mäta trafik.',
    cookieAccept: 'Acceptera',
    cookieDecline: 'Avböj',
  },
  en: {
    // Privacy
    privacyHeadline: 'Privacy Policy',
    lastUpdated: 'Updated in November 2026.',
    collectTitle: 'What we collect',
    collectText: 'We collect the information you provide when booking an intro: name, work email, company name, job title, and company size.',
    whyTitle: 'Why we collect it',
    whyText: 'We use this information solely to contact you about Screndo and prepare for our introductory meeting. We do not sell your data and do not share it with anyone other than the providers described below.',
    vendorsTitle: 'Who helps us',
    vendorsText: 'We use a few providers to run the website and receive your request: a service that runs the website, an email service that sends the booking to us and, if you accept cookies, a service for visitor statistics. For the Screndo platform, the full list of sub-processors is in the data processing agreement that customers receive.',
    keepTitle: 'How long we keep it',
    keepText: 'We retain your information for as long as necessary to maintain our business relationship. You can request deletion at any time.',
    rightsTitle: 'Your rights',
    rightsText: 'Under GDPR, you have the right to access, correct, or delete your personal data. Contact us via our website.',
    // Book intro form
    pageHeadline: 'Book an intro',
    pageSubline: 'Book a short introduction and we will show you how it works. We will reach out within one working day.',
    workEmail: 'Work email',
    firstName: 'First name',
    lastName: 'Last name',
    companyName: 'Company name',
    jobTitle: 'Job title',
    companySize: 'Roughly how many are you?',
    selectPlaceholder: 'Select...',
    size1: '0-49',
    size2: '50-149',
    size3: '150-299',
    size4: '300-499',
    size5: '500+',
    textareaLabel: 'Anything you want us to know before we meet?',
    submitButton: 'Send request',
    submitButtonLoading: 'Sending...',
    validationError: 'Please complete this required field.',
    emailError: 'Please enter a valid email address.',
    submitErrorMessage: 'Something went wrong. Please try again shortly.',
    confirmHeadline: 'Thanks for reaching out.',
    confirmSubline: 'We will reach out within one working day.',
    // Navbar
    login: 'Log in',
    homeLink: 'Screndo, to the home page',
    bookIntro: 'Book an intro',
    navMain: 'Main menu',
    navProduct: 'Product',
    navPrice: 'Pricing',
    navMenuOpen: 'Open menu',
    navMenuClose: 'Close menu',
    navLanguage: 'Language',
    navHowHead: 'How it works',
    navHowText: 'From question to action, step by step.',
    navAnonHead: 'Anonymity',
    navAnonText: 'How the people who answer are protected.',
    navAiHead: 'AI and data',
    navAiText: 'Where answers are stored and how AI is used.',
    navFaqHead: 'FAQ',
    navFaqText: 'Answers to what customers often ask.',
    homeActionHeadline: 'Feedback that leads to action.',
    homeActionBody: 'What many of today’s tools lack is that something happens after the survey. Screndo stays with you all the way, from the answers to the follow-up.',
    homeAction1Head: 'See where things stand',
    homeAction1Text: 'Results by department and for the whole organisation, continuously.',
    homeAction2Head: 'Get suggestions',
    homeAction2Text: 'Screndo suggests what is worth doing based on the answers.',
    homeAction3Head: 'Follow up',
    homeAction3Text: 'A follow-up question in the next send-out shows whether the action helped.',
    homeEngHeadline: 'Engaged employees.',
    homeEngBody: 'Engagement shows in the results, and the manager makes a big difference. That is why every manager needs to know how their team is doing.',
    homeEng1Value: '12%',
    homeEng1Text: 'of employees in Europe are engaged in their work.',
    homeEng2Value: '23%',
    homeEng2Text: 'higher profitability in teams with high engagement compared with teams with low engagement.',
    homeEng3Value: '70%',
    homeEng3Text: 'of the difference in engagement between teams comes down to the manager.',
    homeEngSource: 'Source: Gallup.',
    homeEngSourceA: 'State of the Global Workplace 2026',
    homeEngSourceB: 'Q12 meta-analysis 2024',
    homeEngSourceC: 'on the role of the manager, 2026',
    homePriceHeadline: 'Pricing',
    homePriceSub: 'One price per employee and month. Everything is included.',
    homePrice1: 'Anonymous pulse surveys',
    homePrice2: 'Send-outs by text message, email and QR',
    homePrice3: 'Anonymous reporting via QR sign',
    homePrice4: 'All users for HR and managers',
    homePrice5: 'AI support with suggested actions',
    homePrice6: 'Follow-up of actions',
    homePrice7: 'eNPS',
    homePrice8: 'Upload of previous surveys',
    homePrice9: 'Support by email',
    homePrice10: 'Data processing agreement',
    homePriceListLabel: 'What is included',
    // Hero
    headline1: 'From insight to action',
    subline: 'Screndo makes it easy for every employee to say what they think, continuously and anonymously. You get a current picture of where things stand, suggestions on what you can do, and can see whether it helped.',
    // Home page below the hero
    homeTransitionImageAlt: 'Two colleagues laughing together',
    homeFeaturesHeadline: 'What Screndo does.',
    homeFeaturesIntro: 'From your employees’ feedback to what you do with it.',
    homeFeatAHead: 'Feedback that keeps coming in',
    homeFeatAText: 'The pulse surveys run themselves, so you always have a current picture.',
    homeFeatBHead: 'The whole organisation at a glance',
    homeFeatBText: 'Statistics and analysis by department and across the company.',
    homeFeatCHead: 'eNPS and loyalty',
    homeFeatCText: 'How likely employees are to recommend you, over time.',
    homeFeatDHead: 'AI that helps you understand',
    homeFeatDText: 'Ask about your results and get answers based on your own data.',
    homeFeatEHead: 'Questions that get better over time',
    homeFeatEText: 'Screndo suggests new questions where you need to understand more.',
    homeFeatFHead: 'From results to action',
    homeFeatFText: 'Concrete suggestions on what is worth doing, and follow-up on them.',
    homeFeatGHead: 'Progress over time',
    homeFeatGText: 'See if things improve after a change, without waiting a year.',
    homeFeatHHead: 'Anonymous',
    homeFeatHText: 'No one sees who answered, and free text is summarised without quotes.',
    homeFeatIHead: 'Anonymous reporting',
    homeFeatIText: 'Only the person responsible for Screndo at your organisation reads it, not managers.',
    homeChannelsHeadline: 'No app, no login.',
    homeChannelsBody: 'Employees answer by text message, email or QR sign, and it takes a few seconds. Everyone can answer, even people without a work email.',
    homeChannelSmsHead: 'Text message',
    homeChannelSmsText: 'The question arrives straight on the phone and works on any phone.',
    homeChannelMailHead: 'Email',
    homeChannelMailText: 'The question arrives by email, and you can answer on both phone and computer.',
    homeChannelQrHead: 'QR sign',
    homeChannelQrText: 'A sign that is easy to put up and scan, so that even people without a work email or work phone can answer.',
    homeResearchHeadline: 'Built on research into how feedback becomes a driving force.',
    homeResearchBody: 'The questions are based on established research on the work environment. Screndo started at HighFive Innovation Arena at Halmstad University and has close ties to the research there.',
    homeResearchImageAlt: 'Halmstad University',
    homeTrustHeadline: 'A small company from Halmstad. High standards for privacy.',
    homeTrust1Title: 'No one sees who answered',
    homeTrust1Text: 'The link between an answer and the person who gave it is deleted when the survey closes.',
    homeTrust2Title: 'No results from small groups',
    homeTrust2Text: 'Results are shown only once at least five people have answered, and free text only once at least ten have.',
    homeTrust3Title: 'Storage within the EU',
    homeTrust3Text: 'Answers and personal data are stored in Stockholm, and AI summaries are made within the EU.',
    homeTrust4Title: 'No assessment of individuals',
    homeTrust4Text: 'Screndo shows how groups are doing and makes no decisions about individuals.',
    homeTrust5Title: 'AI is not trained on your answers',
    homeTrust5Text: 'Answers are never used to train AI models.',
    homeCtaHeadline: 'Want to see how it would work for you?',
    homeCtaBody: 'Book a short introduction and we will show you how it works.',
    footerContact: 'Contact',
    footerProduct: 'Product',
    footerCompany: 'Company',
    footerLegal: 'Legal',
    footerBook: 'Book an intro',
    footerSecurity: 'Security and data protection',
    footerCookies: 'Cookie settings',
    footerPrivacy: 'Privacy policy',
    homeTrustMore: 'Read more about security and data protection',
    footerHow: 'How it works',
    footerCompare: 'Pulse or annual survey',
    footerFaq: 'FAQ',
    footerAbout: 'About Screndo',
    homeReadMore: 'Read more about how Screndo works',
    homeReadMoreOr: 'or in the',
    homeReadMoreFaq: 'FAQ',
    footerCopyright: '© 2026 Screndo · Halmstad',
    // Login page
    loginHeadline: 'Log in',
    emailLabel: 'Email',
    passwordLabel: 'Password',
    loginButton: 'Log in',
    noAccount: 'No account? Get in touch.',
    // Cookie banner
    cookieText: 'We use cookies to improve your experience and measure traffic.',
    cookieAccept: 'Accept',
    cookieDecline: 'Decline',
  },
}

type Translations = typeof translations.sv

const LanguageContext = createContext<{
  lang: Lang
  t: Translations
  setLanguage: (l: Lang) => void
}>({
  lang: 'sv',
  t: translations.sv,
  setLanguage: () => {},
})

// Språkvalet sparas i localStorage och läses som en extern källa
// (useSyncExternalStore): servern och den första renderingen är svenska,
// sedan byts språket direkt om besökaren har valt engelska tidigare.
const LANG_KEY = 'screndo-lang'
const LANG_EVENT = 'screndo-lang-change'

function subscribeLang(onChange: () => void) {
  window.addEventListener('storage', onChange)
  window.addEventListener(LANG_EVENT, onChange)
  return () => {
    window.removeEventListener('storage', onChange)
    window.removeEventListener(LANG_EVENT, onChange)
  }
}

function readLang(): Lang {
  try {
    return localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'sv'
  } catch {
    return 'sv'
  }
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(subscribeLang, readLang, (): Lang => 'sv')
  const pathname = usePathname()

  useEffect(() => {
    document.documentElement.lang = lang
    // Skriptet i layout.tsx döljer sidan för den som har valt engelska tills
    // den engelska texten är på plats, så att svenskan inte blinkar förbi.
    // Den första renderingen efter laddningen är svensk (som servern), så
    // sidan visas först när språket stämmer med valet.
    if (lang === readLang()) document.documentElement.removeAttribute('data-lang-wait')
    // Titel och description följer språkvalet. Servern skriver varje sidas
    // svenska titel och beskrivning (lib/seo.ts, det som sökmotorer och
    // delningskort ser). På engelska byts de här mot sidans engelska. Next
    // kan skriva in sin <title> efter den här effekten, så en observatör på
    // <head> lägger tillbaka rätt titel om den skrivs över.
    const page = PAGES[pathname as PagePath]
    if (!page) return
    const metaTitle = lang === 'en' ? page.titleEn : page.title
    const metaDescription = lang === 'en' ? page.descriptionEn : page.description
    const apply = () => {
      if (document.title !== metaTitle) document.title = metaTitle
      const desc = document.querySelector('meta[name="description"]')
      if (desc && desc.getAttribute('content') !== metaDescription) desc.setAttribute('content', metaDescription)
    }
    apply()
    const observer = new MutationObserver(apply)
    observer.observe(document.head, { childList: true, subtree: true, characterData: true, attributes: true })
    return () => observer.disconnect()
  }, [lang, pathname])

  function setLanguage(l: Lang) {
    try {
      localStorage.setItem(LANG_KEY, l)
    } catch {}
    window.dispatchEvent(new Event(LANG_EVENT))
  }

  return (
    <LanguageContext.Provider value={{ lang, t: translations[lang], setLanguage }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  return useContext(LanguageContext)
}
