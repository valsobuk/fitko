export interface Feature {
  title: string;
  description: string;
  icon: string;
}

export const features: Feature[] = [
  {
    title: 'Moderné vybavenie',
    description: 'Nové stroje, voľné činky a kardio zóna pre efektívny tréning.',
    icon: 'dumbbell',
  },
  {
    title: 'Profesionálni tréneri',
    description: 'Skúsený tím, ktorý ti pomôže dosiahnuť tvoje ciele bezpečne.',
    icon: 'users',
  },
  {
    title: 'Skupinové lekcie',
    description: 'HIIT, jóga, spinning a ďalšie — motivácia v skupine.',
    icon: 'calendar',
  },
  {
    title: 'Flexibilné členstvo',
    description: 'Vyber si balík podľa svojich potrieb. Bez zbytočných viazaností.',
    icon: 'card',
  },
];

export interface Value {
  title: string;
  description: string;
  icon: string;
}

export const values: Value[] = [
  {
    title: 'Kvalita',
    description: 'Dbáme na čistotu, servis a stav nášho vybavenia každý deň.',
    icon: 'star',
  },
  {
    title: 'Komunita',
    description: 'FitLab je miesto, kde sa cítiš dobre — či už trénuješ sám alebo v skupine.',
    icon: 'heart',
  },
  {
    title: 'Výsledky',
    description: 'Pomôžeme ti nastaviť plán, ktorý funguje dlhodobo, nie len na chvíľu.',
    icon: 'target',
  },
];
