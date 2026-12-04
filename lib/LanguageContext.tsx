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
    // Produkt-panelen: två grupper med fyra punkter var (components/Navbar.tsx)
    navGroupHow: 'Så fungerar det',
    navGroupTrust: 'Trygghet',
    navPulseHead: 'Ta pulsen',
    navPulseText: 'Trender för varje avdelning',
    navFlowHead: 'Från fråga till åtgärd',
    navFlowText: 'Flödet i fem steg',
    navQuestionsHead: 'Frågor som blir bättre',
    navQuestionsText: 'Nya frågor där resultatet sjunker',
    navAskHead: 'Fråga Screndo',
    navAskText: 'Svar utifrån era egna resultat',
    navAnonHead: 'Anonymitet',
    navAnonText: 'Så skyddas den som svarar',
    navSecurityHead: 'Säkerhet och dataskydd',
    navSecurityText: 'Lagring, AI och integritet',
    navRolesHead: 'Roller och behörighet',
    navRolesText: 'Vem som ser vad',
    navFaqHead: 'Vanliga frågor',
    navFaqText: 'Svar på det kunder undrar',
    // Hero
    headline1: 'Engagemang som varar',
    subline: 'Medarbetarna kan enkelt och anonymt säga vad de tycker. Ni får en aktuell bild av läget, förslag på vad ni kan göra och kan se om det hjälpte.',
    // Startsidan under heron (components/HomeSections.tsx), i sidans ordning
    homeInsightHeadline: 'Insikter som gör det lättare att fatta rätt beslut.',
    homeInsightBody: 'Screndo visar hur varje avdelning och hela organisationen har det just nu. Då ser ni var en insats gör skillnad och kan prioritera rätt.',
    homeInsightCulture: 'Små förbättringar som görs löpande blir med tiden en starkare kultur och bättre resultat.',
    homeInsightImageAlt: 'Två kollegor som skrattar tillsammans',
    homeDriveHeadline: 'Driv skapar resultat.',
    homeDriveBody: 'När medarbetarna har driv syns det i resultatet. Gallup har jämfört team med högt och lågt engagemang.',
    homeDrive1Value: '23 %',
    homeDrive1Head: 'högre lönsamhet',
    homeDrive1Text: 'Team med högt engagemang är mer lönsamma än team med lågt engagemang.',
    homeDrive2Value: '18 %',
    homeDrive2Head: 'högre produktivitet',
    homeDrive2Text: 'Mätt i försäljning. Engagerade team får mer gjort.',
    homeDrive3Value: '78 %',
    homeDrive3Head: 'lägre frånvaro',
    homeDrive3Text: 'Där engagemanget är högt är medarbetarna borta från jobbet mindre.',
    homeDriveSource: 'Källa: Gallup, 2024',
    homeDriveConclusion: 'Engagemanget kan förändras på några veckor. Därför lönar det sig att följa det löpande och agera i tid.',
    homeDriveNote: 'Jämförelsen gäller team i den översta och den nedersta fjärdedelen för engagemang, i Gallups Q12-metaanalys 2024.',
    homeBetweenHeadline: 'Det mesta händer mellan undersökningarna.',
    homeBetweenBody: 'Under ett år hinner mycket hända mellan två enkäter.',
    homeBetweenLabel: 'Ett år mellan två årliga enkäter',
    homeBetweenStartHead: 'Årlig enkät',
    homeBetweenStartText: 'En bild av läget en gång om året.',
    homeBetween1Head: 'Stressen ökar i en grupp',
    homeBetween1Text: 'Arbetsbelastningen växer under några veckor.',
    homeBetween2Head: 'Någon funderar på att sluta',
    homeBetween2Text: 'Det märks sällan förrän beslutet är fattat.',
    homeBetween3Head: 'Ett problem i vardagen växer',
    homeBetween3Text: 'Det som skaver lite i början blir större med tiden.',
    homeBetween4Head: 'Det syns i sjukfrånvaron',
    homeBetween4Text: 'Då har det redan kostat tid och pengar.',
    homeBetweenEndHead: 'Nästa årliga enkät',
    homeBetweenEndText: 'Ett år efter den förra.',
    homePulseHeadline: 'Ta pulsen på organisationen.',
    homePulseBody: 'Med löpande pulsmätningar har ni alltid en övergripande bild av läget.',
    homePulse1: 'Se trender för hela organisationen och för varje avdelning.',
    homePulse2: 'Reagera tidigt när engagemanget sjunker och styr om i rätt riktning.',
    homePulse3: 'Gör mer av det som fungerar.',
    homePulse4: 'Ge medarbetarna en kanal där de kan lämna synpunkter.',
    homePulseChartTitle: 'Utveckling över tid',
    homePulseChartOrg: 'Hela organisationen',
    homePulseChartDept: 'Avdelning Norr',
    homePulseChartNotice: 'Tydligheten sjunker i Avdelning Norr',
    homePulseChartAlt: 'Stiliserad bild: en kurva för hela organisationen och en för en avdelning. Avdelningens kurva sjunker en tid och vänder sedan uppåt.',
    homeFlowHeadline: 'Återkoppling som leder till handling.',
    homeFlowBody: 'Screndo är med hela vägen, från frågan till uppföljningen.',
    homeFlow1Head: 'Frågan går ut',
    homeFlow1Text: 'Så ofta ni har valt, kort och enkel att svara på.',
    homeFlow2Head: 'Medarbetarna svarar',
    homeFlow2Badge: 'Ingen app, ingen inloggning',
    homeFlow2Text: 'Via en länk i sms eller mejl, eller via QR-skylt, på några sekunder.',
    homeFlow3Head: 'Ni ser läget',
    homeFlow3Text: 'För varje avdelning och för hela organisationen.',
    homeFlow4Head: 'Ni får förslag',
    homeFlow4Text: 'Screndo föreslår vad som är värt att göra.',
    homeFlow5Head: 'Ni följer upp',
    homeFlow5Text: 'Kommande mätningar visar om det hjälpte.',
    homeQuestionsHeadline: 'Frågor som blir bättre.',
    homeQuestionsBody: 'När en fråga har gått ut läser Screndo av resultatet. Om ett område får lågt resultat eller sjunker, föreslår Screndo fler frågor inom samma område, så att ni förstår vad som ligger bakom. Ni väljer själva om förslagen ska läggas till, och pulsen blir mer träffsäker över tid.',
    homeQuestionsArea: 'Tydlighet',
    homeQuestionsAsked: 'Jag vet vad som ska göras först när det är mycket.',
    homeQuestionsTrend: 'Sjunker',
    homeQuestionsSuggestLabel: 'Föreslagen fråga',
    homeQuestionsSuggest: 'Jag vet vem jag ska fråga när jag behöver hjälp.',
    homeQuestionsOnce: 'Bara nästa mätning',
    homeQuestionsAdd: 'Lägg till löpande',
    homeAskHeadline: 'Fråga Screndo.',
    homeAskBody: 'Ställ frågor om ert läge och få svar utifrån era resultat, med ett konkret förslag på vad ni kan göra. Chefer får svar om sina egna avdelningar.',
    homeAskQ1: 'Vi har personalmöte nästa vecka. Vad borde vi ta upp?',
    homeAskA1: 'Arbetsbelastningen har fått lägre resultat i de senaste mätningarna. Fråga gruppen vad som tar mest tid just nu och vad som skulle göra störst skillnad.',
    homeAskQ2: 'Finns det någon avdelning där engagemanget sjunker?',
    homeAskA2: 'I Avdelning Norr har tydligheten sjunkit två mätningar i rad. Ett förslag är att chefen går igenom prioriteringarna med gruppen.',
    homeAskInput: 'Skriv en fråga',
    homeAskAlt: 'Exempel på en konversation med Fråga Screndo',
    homeFeaturesHeadline: 'Sluta gissa hur medarbetarna har det.',
    homeFeaturesIntro: 'Allt ni behöver för att förstå läget och göra något åt det.',
    footerPrice: 'Pris',
    homeFeatAHead: 'Återkoppling som kommer in löpande',
    homeFeatAText: 'Pulsmätningen sköter sig själv, så att ni alltid har en aktuell bild.',
    homeFeatBHead: 'Läget i hela organisationen',
    homeFeatBText: 'Statistik och analys per avdelning och för hela bolaget.',
    homeFeatCHead: 'eNPS och lojalitet',
    homeFeatCText: 'Hur gärna medarbetarna rekommenderar er, över tid.',
    homeFeatDHead: 'Fråga Screndo',
    homeFeatDText: 'Ställ frågor om era resultat och få svar utifrån er egen data.',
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
    // Product panel: two groups with four items each (components/Navbar.tsx)
    navGroupHow: 'How it works',
    navGroupTrust: 'Trust',
    navPulseHead: 'Take the pulse',
    navPulseText: 'Trends for every department',
    navFlowHead: 'From question to action',
    navFlowText: 'The flow in five steps',
    navQuestionsHead: 'Questions that get better',
    navQuestionsText: 'New questions where results drop',
    navAskHead: 'Ask Screndo',
    navAskText: 'Answers based on your results',
    navAnonHead: 'Anonymity',
    navAnonText: 'How respondents are protected',
    navSecurityHead: 'Security and data protection',
    navSecurityText: 'Storage, AI and privacy',
    navRolesHead: 'Roles and access',
    navRolesText: 'Who sees what',
    navFaqHead: 'FAQ',
    navFaqText: 'Answers to common questions',
    // Hero
    headline1: 'Engagement that lasts',
    subline: 'Employees can say what they think, simply and anonymously. You get a current picture of where things stand, suggestions on what you can do, and can see whether it helped.',
    // Home page below the hero (components/HomeSections.tsx), in page order
    homeInsightHeadline: 'Insights that make it easier to make the right decisions.',
    homeInsightBody: 'Screndo shows how every department and the whole organisation is doing right now. You see where an effort makes a difference and can set the right priorities.',
    homeInsightCulture: 'Small improvements made continuously become a stronger culture and better results over time.',
    homeInsightImageAlt: 'Two colleagues laughing together',
    homeDriveHeadline: 'Drive creates results.',
    homeDriveBody: 'When employees have drive, it shows in the results. Gallup has compared teams with high and low engagement.',
    homeDrive1Value: '23%',
    homeDrive1Head: 'higher profitability',
    homeDrive1Text: 'Teams with high engagement are more profitable than teams with low engagement.',
    homeDrive2Value: '18%',
    homeDrive2Head: 'higher productivity',
    homeDrive2Text: 'Measured in sales. Engaged teams get more done.',
    homeDrive3Value: '78%',
    homeDrive3Head: 'lower absenteeism',
    homeDrive3Text: 'Where engagement is high, employees are away from work less.',
    homeDriveSource: 'Source: Gallup, 2024',
    homeDriveConclusion: 'Engagement can change within a few weeks. That is why it pays to follow it continuously and act in time.',
    homeDriveNote: 'The comparison is between teams in the top and bottom quarter for engagement, in Gallup’s Q12 meta-analysis 2024.',
    homeBetweenHeadline: 'Most things happen between surveys.',
    homeBetweenBody: 'A lot can happen in the year between two surveys.',
    homeBetweenLabel: 'One year between two annual surveys',
    homeBetweenStartHead: 'Annual survey',
    homeBetweenStartText: 'A picture of where things stand once a year.',
    homeBetween1Head: 'Stress builds up in a team',
    homeBetween1Text: 'The workload grows over a few weeks.',
    homeBetween2Head: 'Someone is thinking about leaving',
    homeBetween2Text: 'It rarely shows until the decision is made.',
    homeBetween3Head: 'An everyday problem grows',
    homeBetween3Text: 'Something that chafes a little at first gets bigger over time.',
    homeBetween4Head: 'It shows in sick leave',
    homeBetween4Text: 'By then it has already cost time and money.',
    homeBetweenEndHead: 'Next annual survey',
    homeBetweenEndText: 'One year after the last one.',
    homePulseHeadline: 'Take the pulse of the organisation.',
    homePulseBody: 'With continuous pulse surveys, you always have an overall picture of where things stand.',
    homePulse1: 'See trends for the whole organisation and for every department.',
    homePulse2: 'React early when engagement drops and steer in the right direction.',
    homePulse3: 'Do more of what works.',
    homePulse4: 'Give employees a channel where they can share their views.',
    homePulseChartTitle: 'Progress over time',
    homePulseChartOrg: 'Whole organisation',
    homePulseChartDept: 'Department North',
    homePulseChartNotice: 'Clarity is dropping in Department North',
    homePulseChartAlt: 'Stylised image: one line for the whole organisation and one for a department. The department’s line drops for a while and then turns upwards.',
    homeFlowHeadline: 'Feedback that leads to action.',
    homeFlowBody: 'Screndo is with you all the way, from the question to the follow-up.',
    homeFlow1Head: 'The question goes out',
    homeFlow1Text: 'As often as you have chosen, short and easy to answer.',
    homeFlow2Head: 'Employees answer',
    homeFlow2Badge: 'No app, no login',
    homeFlow2Text: 'Via a link in a text message or email, or via a QR sign, in a few seconds.',
    homeFlow3Head: 'You see where things stand',
    homeFlow3Text: 'For every department and for the whole organisation.',
    homeFlow4Head: 'You get suggestions',
    homeFlow4Text: 'Screndo suggests what is worth doing.',
    homeFlow5Head: 'You follow up',
    homeFlow5Text: 'Coming surveys show whether it helped.',
    homeQuestionsHeadline: 'Questions that get better.',
    homeQuestionsBody: 'When a question has gone out, Screndo reads the result. If an area gets a low result or drops, Screndo suggests more questions in the same area, so that you understand what lies behind it. You choose whether the suggestions are added, and the pulse becomes more accurate over time.',
    homeQuestionsArea: 'Clarity',
    homeQuestionsAsked: 'I know what to do first when there is a lot going on.',
    homeQuestionsTrend: 'Dropping',
    homeQuestionsSuggestLabel: 'Suggested question',
    homeQuestionsSuggest: 'I know who to ask when I need help.',
    homeQuestionsOnce: 'Next survey only',
    homeQuestionsAdd: 'Add to rotation',
    homeAskHeadline: 'Ask Screndo.',
    homeAskBody: 'Ask questions about your situation and get answers based on your results, with a concrete suggestion on what you can do. Managers get answers about their own departments.',
    homeAskQ1: 'We have a staff meeting next week. What should we bring up?',
    homeAskA1: 'Workload has had lower results in the latest surveys. Ask the team what takes the most time right now and what would make the biggest difference.',
    homeAskQ2: 'Is there a department where engagement is dropping?',
    homeAskA2: 'In Department North, clarity has dropped two surveys in a row. One suggestion is that the manager goes through the priorities with the team.',
    homeAskInput: 'Type a question',
    homeAskAlt: 'Example of a conversation with Ask Screndo',
    homeFeaturesHeadline: 'Stop guessing how your employees are doing.',
    homeFeaturesIntro: 'Everything you need to understand where things stand and do something about it.',
    footerPrice: 'Pricing',
    homeFeatAHead: 'Feedback that keeps coming in',
    homeFeatAText: 'The pulse surveys run themselves, so you always have a current picture.',
    homeFeatBHead: 'The whole organisation at a glance',
    homeFeatBText: 'Statistics and analysis by department and across the company.',
    homeFeatCHead: 'eNPS and loyalty',
    homeFeatCText: 'How likely employees are to recommend you, over time.',
    homeFeatDHead: 'Ask Screndo',
    homeFeatDText: 'Ask questions about your results and get answers based on your own data.',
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
