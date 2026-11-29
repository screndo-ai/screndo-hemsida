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
    submitErrorMessage: 'Något gick fel. Försök igen om en stund.',
    confirmHeadline: 'Tack för att du hörde av dig.',
    confirmSubline: 'Vi hör av oss inom en arbetsdag.',
    // Navbar
    login: 'Logga in',
    bookIntro: 'Boka intro',
    produkterDropdown: 'Produkter',
    menuLabel: 'Meny',
    // Hero
    headline1: 'Från insikt till handling',
    subline: 'Screndo gör det enkelt för alla medarbetare att säga vad de tycker, löpande och anonymt. Ni får en aktuell bild av läget, förslag på vad ni kan göra och ser om det hjälpte.',
    seeHow: 'Se hur det fungerar',
    videoHeadline: 'Se hur Screndo fungerar',
    // Startsidan under heron
    homeProblemHeadline1: 'Era medarbetare är er viktigaste resurs.',
    homeProblemHeadline2: 'Vet ni vad de tycker just nu?',
    homeProblemPara1: 'De flesta organisationer mäter en gång om året. När resultaten kommer är svaren redan gamla, och viktig feedback har gått förlorad på vägen.',
    homeProblemPara2: 'Rekrytering är dyrt. Omotiverade medarbetare är dyrare.',
    homeTransitionHeadline: 'Lägg tiden på människorna, inte på att mäta dem.',
    homeTransitionImageAlt: 'Två kollegor som skrattar tillsammans',
    homeTransitionBody: 'Screndo sköter mätandet åt er, från frågorna till sammanställningen, så att ni slipper lägga tid på det. Den tiden kan ni lägga på människorna i stället.',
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
    homeChannelsHeadline: 'Alla kan svara, även utan jobbmejl.',
    homeChannelsBody: 'Frågor skickas och besvaras via sms, mejl eller QR\u2011kod. Välj det som passar er bäst.',
    homeChannelSmsHead: 'Sms',
    homeChannelSmsText: 'Frågan kommer direkt i mobilen och fungerar på vilken telefon som helst.',
    homeChannelMailHead: 'Mejl',
    homeChannelMailText: 'Frågan kommer via e\u2011post, och man kan svara både på telefon och dator.',
    homeChannelQrHead: 'QR-kod',
    homeChannelQrText: 'En kod som är enkel att sätta upp och skanna, så att även den som saknar jobbmejl och jobbtelefon kan svara.',
    homeStat1Value: '45\u00a0%',
    homeStat1Text: 'Anställda som fick erkännande av hög kvalitet var 45 procent mindre benägna att ha slutat två år senare.',
    homeStat2Value: '23\u00a0%',
    homeStat2Text: 'Arbetsgrupper med högst engagemang har 23 procent högre lönsamhet än de med lägst.',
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
    navSecurity: 'Säkerhet',
    footerSecurity: 'Säkerhet och dataskydd',
    footerCookies: 'Cookieinställningar',
    footerPrivacy: 'Integritetspolicy',
    homeTrustMore: 'Läs mer om säkerhet och dataskydd',
    homeStatsSource: 'Siffrorna kommer från Gallups studier från 2024 om',
    homeStatsSourceA: 'erkännande',
    homeStatsSourceAnd: 'och',
    homeStatsSourceB: 'engagemang',
    footerHow: 'Så fungerar det',
    footerCompare: 'Puls eller årlig enkät',
    footerFaq: 'Vanliga frågor',
    footerAbout: 'Om Screndo',
    homeReadMore: 'Läs mer om hur Screndo fungerar',
    homeReadMoreOr: 'eller i',
    homeReadMoreFaq: 'vanliga frågor',
    footerCopyright: '© 2026 Screndo · Halmstad',
    // Why it matters section
    whyMattersHeadline: 'Varför det spelar roll',
    whyMattersPara1: 'De flesta organisationer frågar sina medarbetare en gång om året, ibland mer sällan. Den stora undersökningen har sin plats: den ger ledningen en helhetsbild och siffror att följa.',
    whyMattersPara2: 'Men det som påverkar vardagen händer mellan gångerna. Det behövs inte ännu ett HR-system som samlar nyckeltal och gör varje fråga till en punkt på ledningsmötet.',
    whyMattersPara3: 'Screndo finns för det löpande arbetet. Det förenar organisationspsykologi med er egen kontext och det medarbetarna säger just nu, och ger konkreta åtgärder att agera på.',
    whyMattersPara4: 'Har ni redan en undersökning? Ladda upp den, så tar Screndo vid därifrån.',
    // AI-native CTA section
    aiNativeHeadline: 'Du får inte en dashboard. Du får ett förslag.',
    aiNativeSubline: 'Varje rapport avslutas med en konkret åtgärd, grundad i vad dina medarbetare faktiskt svarat, och en kort motivering till varför.',
    aiNativeExtra: 'Och undrar du något, fråga. "Vad bör jag ta upp på medarbetarsamtalen nästa vecka?"',
    // Founded section
    // Auto section
    autoHeadline: 'Lägg tiden där det faktiskt gör skillnad.',
    autoParagraph: 'Screndo sköter frågorna, svaren och analysen. Du får ett förslag, och bestämmer själv vad som görs.',
    autoItem1: 'Ställer frågorna',
    autoItem2: 'Samlar in och analyserar',
    autoItem3: 'Föreslår vad som är värt att göra',
    autoItem4: 'Följer upp om det hjälpte',
    autoFinal: 'Konkret åtgärd, redo att agera på.',
    // Employee view section
    employeeViewHeadline: 'Så ser det ut för medarbetaren',
    employeeViewBody: 'En länk via SMS eller mejl. Veckans kluring, en fråga, ett tryck. Ingen app, ingen inloggning, och svaren visas aldrig för grupper under fem.',
    svarCompanyName: 'Acme AB',
    svarQuestion: 'Känner du att du får tillräckligt med uppskattning för det arbete du gör?',
    svarNeverLabel: 'Inte alls',
    svarAlwaysLabel: 'Absolut',
    svarDisclaimer: 'Anonymt: ingen ser vem som svarade.',
    svarKluringLabel: 'Veckans kluring',
    svarKluringQuestion: 'Vilken metall är vanligast i jordskorpan?',
    svarKluringFacitForst: 'Svaret får du när du svarat.',
    svarKluringFacitSvar: 'Rätt svar: aluminium',
    svarKorKnapp: 'Kör',
    svarTillbaka: 'Tillbaka',
    svarDuValde: 'Du valde 7',
    svarFoljdFraga: 'Vill du skriva några rader om varför?',
    svarFaltPlaceholder: 'Skriv om du vill. Det är frivilligt.',
    svarSkicka: 'Skicka',
    svarHoppaOver: 'Hoppa över',
    svarTypedText: 'Min chef är bra på att ge beröm när något går bra. Men jag önskar att vi fick veta tidigare när planeringen ändras.',
    svarTack: 'Tack för att du svarade.',
    svarTackUnder: 'Din feedback är viktig.',
    svarProblemPrefix: 'Något som inte fungerar? ',
    svarProblemLank: 'Rapportera anonymt',
    // Final CTA section
    finalCtaHeadline: 'Vill du se hur det skulle se ut hos er?',
    finalCtaSubline: 'Trettio minuter, inga förberedelser. Vi tittar på hur ni jobbar med medarbetarfeedback idag och visar hur Screndo skulle fungera hos er.',
    // Hero two-column section
    heroFeatureHeadline: 'Få reda på vad som stör dina medarbetare innan det blir ett problem.',
    heroFeatureParagraph: 'Screndo förbereder kontinuerligt korta, anonyma pulsfrågor åt dina medarbetare, du väljer själv hur ofta de ska gå ut. Frågorna väljs ur ett forskningsbaserat bibliotek inom organisationspsykologi och anpassas efter vad som faktiskt behöver undersökas i just din organisation, du godkänner varje fråga innan den skickas. Svaren analyseras direkt, du behöver aldrig själv tolka rådata eller läsa hundratals fritextsvar. Istället får du konkreta åtgärder att agera på, grundade i vad medarbetarna faktiskt säger, innan det blir ett problem som är svårt att vända. Chatta direkt med Screndo för att diskutera hur du enkelt kan applicera insikterna i praktiken.',
    // Feature section (home page)
    featureHeadline1: 'En fråga i veckan',
    featureHeadline2: 'Svar på en minut.',
    featureParagraph: 'Medarbetare svarar direkt via mobilen. Inga inloggningar, inga långa formulär. Öppna frågor ger utrymme för den som vill berätta mer.',
    // Home page CTA links
    homeCta: 'Se mer om produkten',
    getStartedFree: 'Kom igång gratis',
    // Pulse cards section
    pulseCardsHeadline: 'Mät det som spelar roll',
    pulseCardsSubline: 'Rotera mellan färdiga pulsar eller låt Screndo föreslå nästa utifrån vad som händer.',
    pulses: [
      { name: "Trivsel",          question: "Hur bra trivs du, 1 till 10?" },
      { name: "Arbetsbelastning", question: "Hur hanterbar känns din arbetsbörda?" },
      { name: "Ledarskap",        question: "Hur väl stöttar din närmaste chef dig?" },
      { name: "Teamkänsla",       question: "Hur väl fungerar samarbetet i teamet?" },
      { name: "eNPS",             question: "Skulle du rekommendera oss som arbetsplats?" },
      { name: "Arbetsmiljö",      question: "Hur fungerar din arbetsmiljö för det du ska göra?" },
    ],
    // Product search
    productSearchQuestion: 'Vilka signaler missar vi just nu?',
    productSearchAnswer: 'Ljudnivån har nämnts tre veckor i rad. Trivseln på plan 3 ligger under snittet. Vill du att jag föreslår en åtgärd?',
    sendLabel: 'Skicka',
    // More card (product page)
    moreCardTitle: '+ många fler',
    moreCardSubline: 'Hela biblioteket täcker allt från mening och samarbete till förändringsvilja och fokusro.',
    // CTA (home page)
    ctaHeadline: 'Hör vad din organisation faktiskt säger.',
    ctaButton: 'Boka intro',
    // Product page intro
    whatHeadline: 'De flesta organisationer är fulla av signaler. Nästan inga blir hörda.',
    whatPara1: 'Screndo är en plattform för kontinuerlig people intelligence. Den lyssnar på din organisation genom strukturerad och ostrukturerad data och översätter det till tydlig insikt för HR och ledning.',
    whatPara2: 'Inte ännu en årlig undersökning. Inte en dashboard som ingen öppnar. Ett system som faktiskt fungerar.',
    // Pulse section
    pulseLabel: 'PULSEN',
    pulseHeadline: 'En fråga i veckan. Svar på en minut.',
    pulseParagraph: 'Medarbetare svarar direkt i mobilen. Du ser svarsfrekvensen i realtid och vet exakt hur många som hunnit svara.',
    // Insights section
    insightsLabel: 'INSIKTER',
    insightsHeadline: 'Mönster som annars hade passerat obemärkt.',
    insightsParagraph: 'Screndo läser av vad som sägs över tid och lyfter fram det som faktiskt förändras. Inte fler siffror. Färre, men rätt.',
    // App section
    appLabel: 'APPEN',
    appHeadline: 'Anonymt: ingen ser vem som svarade.',
    appParagraph: 'Medarbetare kan svara på veckans fråga eller lämna en anonym rapport om något som inte fungerar. Ingen ser vem som skrev. Bara den som ansvarar för Screndo hos er läser, inte chefer.',
    // Product CTA
    productCtaHeadline: 'Redo att testa?',
    // Login page
    loginHeadline: 'Logga in',
    emailLabel: 'E-post',
    passwordLabel: 'Lösenord',
    loginButton: 'Logga in',
    noAccount: 'Har du inget konto? Kontakta oss.',
    // Footer
    product: 'Produkt',
    privacy: 'Integritet',
    // Cookie banner
    cookieText: 'Vi använder cookies för att förbättra din upplevelse och mäta trafik.',
    cookieAccept: 'Acceptera',
    cookieDecline: 'Avböj',
    // Unused legacy
    overlayTitle: 'Ett system som lyssnar.',
    overlaySub: 'Screndo översätter din organisation i realtid.',
    gardenText: 'Organisationer är levande.',
    about: 'Om oss',
    careers: 'Karriär',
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
    submitErrorMessage: 'Something went wrong. Please try again shortly.',
    confirmHeadline: 'Thanks for reaching out.',
    confirmSubline: 'We will reach out within one working day.',
    // Navbar
    login: 'Log in',
    bookIntro: 'Book an intro',
    produkterDropdown: 'Products',
    menuLabel: 'Menu',
    // Hero
    headline1: 'From insight to action',
    subline: 'Screndo makes it easy for every employee to say what they think, continuously and anonymously. You get a current picture of where things stand, suggestions on what you can do, and can see whether it helped.',
    seeHow: 'See how it works',
    videoHeadline: 'See how Screndo works',
    // Home page below the hero
    homeProblemHeadline1: 'Your employees are your most important resource.',
    homeProblemHeadline2: 'Do you know what they think right now?',
    homeProblemPara1: 'Most organisations measure once a year. By the time the results arrive, the answers are already old, and important feedback has been lost along the way.',
    homeProblemPara2: 'Recruiting is expensive. Unmotivated employees cost more.',
    homeTransitionHeadline: 'Spend your time on people, not on measuring them.',
    homeTransitionImageAlt: 'Two colleagues laughing together',
    homeTransitionBody: 'Screndo takes care of the measuring for you, from the questions to the summary, so you do not have to spend time on it. You can spend that time on people instead.',
    homeFeaturesHeadline: 'What Screndo does.',
    homeFeaturesIntro: 'From your employees’ feedback to what you do with it.',
    homeFeatAHead: 'Feedback that keeps coming in',
    homeFeatAText: 'The pulse surveys run themselves, so you always have a current picture.',
    homeFeatBHead: 'The whole organisation at a glance',
    homeFeatBText: 'Statistics and analysis by department and across the company.',
    homeFeatCHead: 'eNPS and loyalty',
    homeFeatCText: 'How likely employees are to recommend you, over time.',
    homeFeatDHead: 'AI that helps you understand',
    homeFeatDText: 'Ask about results and get answers based on data and research.',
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
    homeChannelsHeadline: 'Everyone can answer, even without a work email.',
    homeChannelsBody: 'Questions are sent and answered by text message, email or QR code. Choose what suits you best.',
    homeChannelSmsHead: 'Text message',
    homeChannelSmsText: 'The question arrives straight on the phone and works on any phone.',
    homeChannelMailHead: 'Email',
    homeChannelMailText: 'The question arrives by email, and you can answer on both phone and computer.',
    homeChannelQrHead: 'QR code',
    homeChannelQrText: 'A code that is easy to put up and scan, so that even people without a work email or work phone can answer.',
    homeStat1Value: '45%',
    homeStat1Text: 'Employees who received high-quality recognition were 45 percent less likely to have left two years later.',
    homeStat2Value: '23%',
    homeStat2Text: 'Work groups with the highest engagement are 23 percent more profitable than those with the lowest.',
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
    navSecurity: 'Security',
    footerSecurity: 'Security and data protection',
    footerCookies: 'Cookie settings',
    footerPrivacy: 'Privacy policy',
    homeTrustMore: 'Read more about security and data protection',
    homeStatsSource: 'Figures from Gallup studies from 2024 on',
    homeStatsSourceA: 'recognition',
    homeStatsSourceAnd: 'and',
    homeStatsSourceB: 'engagement',
    footerHow: 'How it works',
    footerCompare: 'Pulse or annual survey',
    footerFaq: 'FAQ',
    footerAbout: 'About Screndo',
    homeReadMore: 'Read more about how Screndo works',
    homeReadMoreOr: 'or in the',
    homeReadMoreFaq: 'FAQ',
    footerCopyright: '© 2026 Screndo · Halmstad',
    // Why it matters section
    whyMattersHeadline: 'Why it matters',
    whyMattersPara1: 'Most organizations ask their employees once a year, sometimes even less often. The big survey has its place: it gives leadership a full picture and numbers to track.',
    whyMattersPara2: "But what affects day-to-day work happens in between. What's needed isn't another HR system that collects metrics and turns every question into an agenda item for the leadership meeting.",
    whyMattersPara3: "Screndo exists for the ongoing work. It combines organizational psychology with your own context and what employees are saying right now, and turns it into concrete actions to act on.",
    whyMattersPara4: 'Already have a survey? Upload it, and Screndo picks up from there.',
    // AI-native CTA section
    aiNativeHeadline: "You don't get a dashboard. You get a recommendation.",
    aiNativeSubline: 'Every report ends with a concrete action, grounded in what your employees actually said, and a short explanation of why.',
    aiNativeExtra: 'And if you wonder about something, just ask. "What should I bring up in next week\'s one-on-ones?"',
    // Founded section
    // Auto section
    autoHeadline: 'Spend your time where it actually makes a difference.',
    autoParagraph: 'Screndo handles the questions, the responses and the analysis. You get a suggestion, and decide for yourself what gets done.',
    autoItem1: 'Asks the questions',
    autoItem2: 'Collects and analyses',
    autoItem3: "Suggests what's worth doing",
    autoItem4: 'Follows up on whether it helped',
    autoFinal: 'Concrete action, ready to act on.',
    // Employee view section
    employeeViewHeadline: "This is what it looks like for the employee",
    employeeViewBody: 'A link by text or email. The weekly brain teaser, one question, one tap. No app, no login, and responses are never shown for groups under five.',
    svarCompanyName: 'Acme AB',
    svarQuestion: 'Do you feel you get enough appreciation for the work you do?',
    svarNeverLabel: 'Not at all',
    svarAlwaysLabel: 'Absolutely',
    svarDisclaimer: 'Anonymous: no one sees who answered.',
    svarKluringLabel: 'Weekly brain teaser',
    svarKluringQuestion: "Which metal is most common in the Earth's crust?",
    svarKluringFacitForst: "You'll get the answer after you respond.",
    svarKluringFacitSvar: 'Correct answer: aluminium',
    svarKorKnapp: 'Start',
    svarTillbaka: 'Back',
    svarDuValde: 'You chose 7',
    svarFoljdFraga: 'Would you like to write a few lines about why?',
    svarFaltPlaceholder: "Write if you want. It's optional.",
    svarSkicka: 'Send',
    svarHoppaOver: 'Skip',
    svarTypedText: 'My manager is good at giving praise when things go well. But I wish we found out earlier when the schedule changes.',
    svarTack: 'Thanks for responding.',
    svarTackUnder: 'Your feedback matters.',
    svarProblemPrefix: 'Something not working? ',
    svarProblemLank: 'Report anonymously',
    // Final CTA section
    finalCtaHeadline: 'Want to see what it would look like for you?',
    finalCtaSubline: "Thirty minutes, no prep. We'll look at how you handle employee feedback today and show you how Screndo would work for you.",
    // Hero two-column section
    heroFeatureHeadline: 'Find out what is bothering your employees before it becomes a problem.',
    heroFeatureParagraph: 'Screndo continuously prepares short, anonymous pulse questions for your employees, and you decide how often they go out. Questions are selected from a research-based library in organizational psychology and tailored to what actually needs to be explored in your organization; you approve each question before it is sent. Answers are analyzed instantly, so you never have to interpret raw data or read through hundreds of free-text responses. Instead, you get concrete actions to take, grounded in what employees are actually saying, before it becomes a problem that is hard to reverse. Chat directly with Screndo to discuss how you can easily put the insights into practice.',
    // Feature section (home page)
    featureHeadline1: 'One question a week',
    featureHeadline2: 'Answered in a minute.',
    featureParagraph: 'People answer straight from their phone. No logins, no long forms. Open questions leave room for those who want to say more.',
    // Home page CTA links
    homeCta: 'Learn more',
    getStartedFree: 'Get started for free',
    // Pulse cards section
    pulseCardsHeadline: 'Measure what matters',
    pulseCardsSubline: "Rotate between ready-made pulses or let Screndo suggest the next one based on what's happening.",
    pulses: [
      { name: "Wellbeing",        question: "How would you rate your wellbeing, 1 to 10?" },
      { name: "Workload",         question: "How manageable is your workload right now?" },
      { name: "Leadership",       question: "How well does your manager support you?" },
      { name: "Team spirit",      question: "How well does collaboration work in the team?" },
      { name: "eNPS",             question: "Would you recommend us as a workplace?" },
      { name: "Work environment", question: "How well does your work environment support your work?" },
    ],
    // Product search
    productSearchQuestion: 'What signals are we missing right now?',
    productSearchAnswer: 'The noise level has been mentioned three weeks in a row. Wellbeing on floor 3 is below average. Would you like me to suggest an action?',
    sendLabel: 'Send',
    // More card (product page)
    moreCardTitle: '+ many more',
    moreCardSubline: 'The full library covers everything from meaning and collaboration to change readiness and focus time.',
    // CTA (home page)
    ctaHeadline: 'Hear what your organization is actually saying.',
    ctaButton: 'Book an intro',
    // Product page intro
    whatHeadline: 'Most organizations are full of signal. Almost none of it gets heard.',
    whatPara1: 'Screndo is a continuous people intelligence platform. It listens to your organization through structured and unstructured data and translates that into clear insight for HR and leadership.',
    whatPara2: 'Not another annual survey. Not a dashboard nobody opens. A system that actually works.',
    // Pulse section
    pulseLabel: 'THE PULSE',
    pulseHeadline: 'One question a week. Answered in a minute.',
    pulseParagraph: 'People answer straight from their phone. You see the response rate in real time and know exactly how many have replied.',
    // Insights section
    insightsLabel: 'INSIGHTS',
    insightsHeadline: 'Patterns that would otherwise go unnoticed.',
    insightsParagraph: 'Screndo reads what is said over time and surfaces what is actually changing. Not more numbers. Fewer, but the right ones.',
    // App section
    appLabel: 'THE APP',
    appHeadline: 'Anonymous: no one sees who answered.',
    appParagraph: 'People can answer the weekly question or leave an anonymous report about something that is not working. No one sees who wrote it. Only the person responsible for Screndo at your organisation reads it, not managers.',
    // Product CTA
    productCtaHeadline: 'Ready to try it?',
    // Login page
    loginHeadline: 'Log in',
    emailLabel: 'Email',
    passwordLabel: 'Password',
    loginButton: 'Log in',
    noAccount: 'No account? Get in touch.',
    // Footer
    product: 'Product',
    privacy: 'Privacy',
    // Cookie banner
    cookieText: 'We use cookies to improve your experience and measure traffic.',
    cookieAccept: 'Accept',
    cookieDecline: 'Decline',
    // Unused legacy
    overlayTitle: 'A system that listens.',
    overlaySub: 'Screndo translates your organization in real time.',
    gardenText: 'Organizations are living things.',
    about: 'About',
    careers: 'Careers',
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
    // Titel och description följer språkvalet. Servern skriver varje sidas
    // svenska titel och beskrivning (lib/seo.ts, det som sökmotorer och
    // delningskort ser). På engelska byts de här mot sidans engelska, om
    // den har någon; annars, och på svenska, gäller sidans egna. Next kan
    // skriva in sin <title> efter den här effekten, så en observatör på
    // <head> lägger tillbaka rätt titel om den skrivs över.
    const page = PAGES[pathname as PagePath]
    if (!page) return
    const metaTitle = lang === 'en' && page.titleEn ? page.titleEn : page.title
    const metaDescription = lang === 'en' && page.descriptionEn ? page.descriptionEn : page.description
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
