'use client'

import { createContext, useContext, useEffect, useSyncExternalStore } from 'react'
import { usePathname, useRouter } from 'next/navigation'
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
    navAiHead: 'Säkerhet och dataskydd',
    navAiText: 'Lagring, AI, anonymitet och vem som ser vad.',
    navFaqHead: 'Vanliga frågor',
    navFaqText: 'Svar på det som kunder ofta undrar.',
    // Hero
    headline1: 'Från pulsmätning till åtgärd',
    subline: 'Medarbetarna säger enkelt och anonymt vad de tycker. Ni får en aktuell bild av läget, förslag på vad ni kan göra och ser om det hjälpte.',
    // Startsidan under heron
    homeValueHeadline: 'Insikter som gör det lättare att fatta rätt beslut.',
    homeValueBody: 'Screndo visar hur varje team och hela organisationen har det just nu. Då ser ni var en insats gör skillnad och kan prioritera rätt.',
    homeValueCulture: 'Små förbättringar som görs löpande växer med tiden till en starkare kultur och bättre resultat.',
    homeValueImageAlt: 'Två kollegor som skrattar tillsammans',
    homeGallupHeadline: 'Engagerade team presterar bättre.',
    homeGallup1Value: '23 %',
    homeGallup1Text: 'högre lönsamhet',
    homeGallup2Value: '18 %',
    homeGallup2Text: 'högre produktivitet i försäljningen',
    homeGallup3Value: '78 %',
    homeGallup3Text: 'lägre frånvaro',
    homeGallupNote: 'Team med högt engagemang jämfört med team med lågt engagemang.',
    homeGallupSource: 'Källa: Gallup, Q12-metaanalysen 2024.',
    homeSituationHeadline: 'Det mesta händer mellan undersökningarna.',
    homeSituationBody: 'När det syns i sjukfrånvaron eller i en uppsägning har det redan kostat tid och pengar.',
    homeSituation1Head: 'Stressen ökar i en grupp',
    homeSituation1Text: 'Arbetsbelastningen växer under några veckor, och ingen hinner säga något.',
    homeSituation2Head: 'Någon funderar på att sluta',
    homeSituation2Text: 'Det märks sällan utåt förrän beslutet redan är fattat.',
    homeSituation3Head: 'Ett problem i vardagen växer',
    homeSituation3Text: 'Något som skaver lite i början blir större när ingen tar tag i det.',
    homeFlowHeadline: 'Återkoppling som leder till handling.',
    homeFlowBody: 'Screndo är med hela vägen, från frågan till uppföljningen.',
    homeFlow1Head: 'Frågan går ut',
    homeFlow1Text: 'Så ofta ni har valt, kort och enkel att svara på.',
    homeFlow2Head: 'Medarbetarna svarar',
    homeFlow2Badge: 'Ingen app, ingen inloggning',
    homeFlow2Text: 'Via sms, mejl, länk eller QR-skylt, på några sekunder.',
    homeFlow3Head: 'Ni ser läget',
    homeFlow3Text: 'För varje team och för hela organisationen.',
    homeFlow4Head: 'Ni får förslag',
    homeFlow4Text: 'Screndo föreslår vad som är värt att göra.',
    homeFlow5Head: 'Ni följer upp',
    homeFlow5Text: 'Kommande mätningar visar om det hjälpte.',
    footerPrice: 'Pris',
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
    homeResearchHeadline: 'Byggt på forskning om hur feedback blir drivkraft.',
    homeResearchBody: 'Frågorna bygger på etablerad forskning om arbetsmiljö. Screndo startade på HighFive Innovationsarena vid Högskolan i Halmstad och har nära band till forskningen där.',
    homeResearchImageAlt: 'Högskolan i Halmstad',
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
    navAiHead: 'Security and data protection',
    navAiText: 'Storage, AI, anonymity and who sees what.',
    navFaqHead: 'FAQ',
    navFaqText: 'Answers to what customers often ask.',
    // Hero
    headline1: 'From pulse survey to action',
    subline: 'Employees say what they think, simply and anonymously. You get a current picture of where things stand, suggestions on what you can do, and can see whether it helped.',
    // Home page below the hero
    homeValueHeadline: 'Insights that make it easier to make the right decisions.',
    homeValueBody: 'Screndo shows how every team and the whole organisation is doing right now. You see where an effort makes a difference and can set the right priorities.',
    homeValueCulture: 'Small improvements made continuously grow over time into a stronger culture and better results.',
    homeValueImageAlt: 'Two colleagues laughing together',
    homeGallupHeadline: 'Engaged teams perform better.',
    homeGallup1Value: '23%',
    homeGallup1Text: 'higher profitability',
    homeGallup2Value: '18%',
    homeGallup2Text: 'higher productivity in sales',
    homeGallup3Value: '78%',
    homeGallup3Text: 'lower absenteeism',
    homeGallupNote: 'Teams with high engagement compared with teams with low engagement.',
    homeGallupSource: 'Source: Gallup, Q12 meta-analysis 2024.',
    homeSituationHeadline: 'Most things happen between surveys.',
    homeSituationBody: 'By the time it shows in sick leave or a resignation, it has already cost time and money.',
    homeSituation1Head: 'Stress builds up in a team',
    homeSituation1Text: 'The workload grows over a few weeks, and no one has time to say anything.',
    homeSituation2Head: 'Someone is thinking about leaving',
    homeSituation2Text: 'It rarely shows until the decision has already been made.',
    homeSituation3Head: 'An everyday problem grows',
    homeSituation3Text: 'Something that chafes a little at first gets bigger when no one deals with it.',
    homeFlowHeadline: 'Feedback that leads to action.',
    homeFlowBody: 'Screndo is with you all the way, from the question to the follow-up.',
    homeFlow1Head: 'The question goes out',
    homeFlow1Text: 'As often as you have chosen, short and easy to answer.',
    homeFlow2Head: 'Employees answer',
    homeFlow2Badge: 'No app, no login',
    homeFlow2Text: 'By text message, email, link or QR sign, in a few seconds.',
    homeFlow3Head: 'You see where things stand',
    homeFlow3Text: 'For every team and for the whole organisation.',
    homeFlow4Head: 'You get suggestions',
    homeFlow4Text: 'Screndo suggests what is worth doing.',
    homeFlow5Head: 'You follow up',
    homeFlow5Text: 'Coming surveys show whether it helped.',
    footerPrice: 'Pricing',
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
    homeResearchHeadline: 'Built on research into how feedback becomes a driving force.',
    homeResearchBody: 'The questions are based on established research on the work environment. Screndo started at HighFive Innovation Arena at Halmstad University and has close ties to the research there.',
    homeResearchImageAlt: 'Halmstad University',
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

// Sidor som har en egen engelsk adress. Där bestämmer adressen språket
// (även på servern), och språkvalet byter till den andra adressen.
export const EN_ROUTES: Record<string, string> = { '/pris': '/en/pricing' }
const SV_ROUTES: Record<string, string> = Object.fromEntries(
  Object.entries(EN_ROUTES).map(([sv, en]) => [en, sv]),
)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const stored = useSyncExternalStore(subscribeLang, readLang, (): Lang => 'sv')
  const pathname = usePathname()
  const router = useRouter()
  const forced: Lang | null = pathname in SV_ROUTES ? 'en' : null
  const lang = forced ?? stored

  useEffect(() => {
    document.documentElement.lang = lang
    // Skriptet i layout.tsx döljer sidan för den som har valt engelska tills
    // den engelska texten är på plats, så att svenskan inte blinkar förbi.
    // Den första renderingen efter laddningen är svensk (som servern), så
    // sidan visas först när språket stämmer med valet.
    if (lang === readLang() || forced) document.documentElement.removeAttribute('data-lang-wait')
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
  }, [lang, pathname, forced])

  function setLanguage(l: Lang) {
    try {
      localStorage.setItem(LANG_KEY, l)
    } catch {}
    window.dispatchEvent(new Event(LANG_EVENT))
    const target = l === 'en' ? EN_ROUTES[pathname] : SV_ROUTES[pathname]
    if (target) router.push(target)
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
