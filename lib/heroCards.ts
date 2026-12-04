// Bilderna i raden under heron på startsidan, i visningsordning (flytta
// ett helt objekt för att byta plats). Raden har ingen text sedan december
// 2026: rollerna nämnde yrken och branscher, och sidan ska passa alla
// organisationer. alt beskriver personen på bilden för skärmläsare.

export type HeroCard = {
  src: string
  width: number
  height: number
  sv: { alt: string }
  en: { alt: string }
}

export const heroCards: HeroCard[] = [
  {
    src: '/brandi1.jpg',
    width: 1105,
    height: 1423,
    sv: {
      alt: 'Kvinna med glasögon och mörk kavaj mot ljusblå bakgrund.',
    },
    en: {
      alt: 'Woman with glasses and a dark blazer against a light blue background.',
    },
  },
  {
    src: '/brandi2.jpg',
    width: 1023,
    height: 1317,
    sv: {
      alt: 'Man i grå tröja som blickar åt sidan mot ljus bakgrund.',
    },
    en: {
      alt: 'Man in a grey sweater looking to the side against a light background.',
    },
  },
  {
    src: '/brandi3.jpg',
    width: 997,
    height: 1284,
    sv: {
      alt: 'Kvinna i mörkgrön tröja med hakan i handen mot ljusblå bakgrund.',
    },
    en: {
      alt: 'Woman in a dark green sweater resting her chin on her hand against a light blue background.',
    },
  },
  {
    src: '/brandi4.jpg',
    width: 1105,
    height: 1423,
    sv: {
      alt: 'Gråhårig man i vit t-shirt mot mörkblå bakgrund.',
    },
    en: {
      alt: 'Grey-haired man in a white T-shirt against a dark blue background.',
    },
  },
  {
    src: '/brandi6.jpg',
    width: 1105,
    height: 1423,
    sv: {
      alt: 'Blond man i mörk tröja mot ljusgrå bakgrund.',
    },
    en: {
      alt: 'Blond man in a dark sweater against a light grey background.',
    },
  },
  {
    src: '/brandi8.jpg',
    width: 1105,
    height: 1423,
    sv: {
      alt: 'Kvinna med uppsatt brunt hår i blå arbetsjacka mot blå bakgrund.',
    },
    en: {
      alt: 'Woman with brown hair tied up, in a blue work jacket against a blue background.',
    },
  },
  {
    src: '/brandi5.jpg',
    width: 1105,
    height: 1423,
    sv: {
      alt: 'Man med mörkt, lockigt hår i svart tröja mot ljusblå bakgrund.',
    },
    en: {
      alt: 'Man with dark, wavy hair in a black sweater against a light blue background.',
    },
  },
  {
    src: '/brandi7.jpg',
    width: 1105,
    height: 1423,
    sv: {
      alt: 'Kvinna med uppsatt blont hår i mörk skjorta mot mörkblå bakgrund.',
    },
    en: {
      alt: 'Woman with blonde hair tied up, in a dark shirt against a dark blue background.',
    },
  },
]
