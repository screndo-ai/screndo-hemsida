# Screndos hemsida

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4. `npm run dev` startar på localhost:3000.

## Riktning

- Screndo är en plattform för att löpande samla in anonym feedback från medarbetare, följa upp den och se till att den leder till åtgärder. Det är det vi säljer.
- Pulsmätning är det främsta sättet att samla in, och ordet får gärna finnas med när vi beskriver hur det fungerar. Skriv aldrig att Screndo "är pulsmätning" eller "pulsmätning för arbetsplatser", och beskriv aldrig Screndo som ett verktyg för att skicka ut frågor.
- Sloganen är "Engagemang som varar" (engelska "Engagement that lasts") och är huvudrubrik i heron. Sidtiteln är "Screndo | Från pulsmätning och anonym feedback till åtgärd". AI-assistenten heter "Fråga Screndo" ("Ask Screndo"), aldrig Copilot. Säg "avdelning" som i plattformen.
- Plattformen består av pulsmätning via sms, mejl eller QR-skylt, anonym problemrapportering via QR-skylt, AI-sammanfattningar, förslag på åtgärder och uppföljning av om åtgärden hjälpte.
- Startsidans ingress är "Screndo mäter engagemang och eNPS löpande, fångar tidiga signaler per avdelning och föreslår vad ni kan göra, innan det syns i sjukfrånvaron och i resultatet."
- Undersidorna finns främst för att Google och AI-tjänster ska förstå Screndo. Folk landar ändå där från Google, så de ska se lika bra ut som startsidan: samma komponenter (`components/PageShell.tsx`), samma klasser (`home-*`, `page-*` i `app/globals.css`), symmetri och luft. Sidorna i Produkt-menyn (`components/FeaturePage.tsx`) förklarar funktionen mer utförligt än startsidan; övriga har korta texter.
- Jämförelsen med årlig enkät får finnas, men texterna ska visa varför Screndo är bättre än andra alternativ.
- Detaljer som främst är till för AI (långa förklaringar) hör hemma i JSON-LD (`lib/seo.ts`), `public/llms.txt` och vanliga frågor, inte som långa texter på sidorna.

## Regler för alla texter

- Svenska, enkel och rak ton. Inga tankstreck, inga superlativ, inga korta klämmiga rader.
- Inga meningar av typen "inte X utan Y". Inget mönster med "Etikett: text" (till exempel "Anonymt: ingen ser vem som svarade").
- Bara sådant som stämmer i plattformen i dag (dashboard-v2, bara läsning).
- Om arbetsmiljöregler: Screndo "stödjer" arbetet enligt AFS 2023:1 och AFS 2023:2, aldrig "uppfyller".
- Skriv aldrig att all data finns i Sverige eller bara inom EU. Databasen ligger i Stockholm och AI-tjänsten körs "inom EU", aldrig "i Stockholm". AI:n läser de anonyma fritextsvaren, så skriv "anonyma svar och sammanställda resultat". Inga märken som "GDPR-ready" och inga GDPR- eller EU-loggor.
- Nämn inga leverantörer (databas, AI-tjänst, sms, mejl, hosting). Beskriv dem som kategorier och hänvisa till personuppgiftsbiträdesavtalet.
- Nämn inga belopp, avtalsvillkor, gratismånader eller när vi tar in kunder. Prismodellen (ett pris per anställd och månad, allt ingår) får stå på prissidan `/pris` (engelska `/en/pricing`, samma `app/pris/Innehall.tsx`). Nämn inte att AI bygger produkten. Visa inget organisationsnummer.
- Nämn inga branscher eller segment. Texten ska passa alla organisationer.
- Prata aldrig om vad andra verktyg saknar eller gör sämre, och skriv inte "många saknar". Beskriv kundens situation och vad Screndo gör. Kopiera aldrig formuleringar från konkurrenters sajter.
- Utskicksfrekvensen är löpande och väljs av kunden. Skriv aldrig bara "varje vecka".

## Ändringar

- Pusha aldrig förrän Benjamin skriver "pusha".
- Menyn (`components/Navbar.tsx`) är en svävande rad: logga till vänster, Produkt (panel i två grupper, Så fungerar det och Trygghet, med en egen sida för varje punkt) och Pris (egen sida `/pris`) i mitten, SV/EN, Logga in och Boka intro till höger. Under 900 px fäller en meny ut. Undersidorna länkas också från sidfoten. Logga in går till plattformen, `LOGIN_URL` i `lib/seo.ts`, och `/login` skickas vidare dit.
- Vanliga frågor ligger på startsidan (`components/Faq.tsx`, ankare `#vanliga-fragor`) och på `/vanliga-fragor`, som har några frågor till. Texterna står i `lib/faq.ts` på svenska och engelska, och de svenska ger FAQPage i JSON-LD bara på `/vanliga-fragor`. `/product` skickas med 301 till Så fungerar det.
- Titlar och beskrivningar för varje sida står i `PAGES` i `lib/seo.ts` på båda språken; sitemap.xml byggs därifrån.
- Hela sidan finns på engelska. Svenska är förval och det som servern skriver; EN byts i webbläsaren och sparas i localStorage (`lib/LanguageContext.tsx`). Undersidornas texter står i `Innehall.tsx` bredvid varje `page.tsx`, övriga i `LanguageContext.tsx`. Ändras en svensk text ska den engelska ändras likadant, med samma regler.
