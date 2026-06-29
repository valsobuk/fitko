export interface AboutStat {
  value: string;
  label: string;
  icon: string;
}

export interface TimelineStep {
  year: string;
  title: string;
  description: string;
}

export interface Machine {
  name: string;
  brand: string;
  description: string;
  icon: string;
}

export const aboutStats: AboutStat[] = [
  { value: '500+', label: 'Spokojných členov', icon: 'users' },
  { value: '1200 m²', label: 'Tréningového priestoru', icon: 'target' },
  { value: '50+', label: 'Profesionálnych strojov', icon: 'dumbbell' },
  { value: '4', label: 'Certifikovaných trénerov', icon: 'star' },
  { value: '15+', label: 'Skupinových lekcií týždenne', icon: 'calendar' },
  { value: '7', label: 'Dní v týždni otvorené', icon: 'clock' },
];

export const originStory = {
  intro:
    'FitLab sa zrodilo z frustrácie s preplnenými fitkami a zastaraným vybavením. Chceli sme miesto, kde je dostatok priestoru, moderné stroje a ľudia, ktorí ťa poznajú menom.',
  body: [
    'V roku 2019 sme otvorili prvú verziu FitLab v menšom priestore s jasnou víziou — fitko, ktoré nevyzerá ako továreň na členstvá, ale ako komunita.',
    'Postupne sme rozširovali posilňovňu, pridali skupinovú sálu a investovali do prémiových strojov od svetových značiek. Dnes je FitLab jedným z najmodernejších fitness centier v regióne.',
    'Naším cieľom zostáva rovnaký: pomôcť každému členovi cítiť sa dobre, trénovať bezpečne a vidieť výsledky.',
  ],
  founded: '2019',
};

export const timeline: TimelineStep[] = [
  {
    year: '2019',
    title: 'Založenie FitLab',
    description: 'Otvorili sme prvé fitko s 300 m² a tímom dvoch trénerov. Cieľ bol jasný — kvalita pred kvantitou.',
  },
  {
    year: '2021',
    title: 'Rozšírenie posilňovne',
    description: 'Pridali sme novú zónu voľných činiek a investovali do strojov Technogym a Life Fitness.',
  },
  {
    year: '2023',
    title: 'Skupinová sála a lekcie',
    description: 'Spustili sme skupinové lekcie — HIIT, jóga, spinning. Tím trénerov narástol na štyroch.',
  },
  {
    year: '2025',
    title: 'Kompletná modernizácia',
    description: 'Renovácia celého priestoru, nová kardio zóna, funkčná časť a smart recepcia pre členov.',
  },
];

export const machines: Machine[] = [
  {
    name: 'Posilňovňa — stroje',
    brand: 'Technogym',
    description: 'Izolované stroje na prsné svaly, chrbát, nohy a ramená. Ergonomický dizajn a plynulý pohyb.',
    icon: 'dumbbell',
  },
  {
    name: 'Voľné činky',
    brand: 'Eleiko',
    description: 'Olympijské činky, adjustable benchy a power racky pre silový tréning na najvyššej úrovni.',
    icon: 'target',
  },
  {
    name: 'Kardio zóna',
    brand: 'Life Fitness',
    description: 'Bežecké pásy, bicykle, vesláky a eliptické trenažéry s integrovanou TV a USB nabíjaním.',
    icon: 'zap',
  },
  {
    name: 'Funkčná zóna',
    brand: 'Rogue Fitness',
    description: 'Kettlebelly, battle rope, slam balls, boxy a priestor pre HIIT a cross tréning.',
    icon: 'star',
  },
  {
    name: 'Leg press & smith',
    brand: 'Hammer Strength',
    description: 'Profesionálne stroje pre nohy a compound cviky. Obľúbené medzi pokročilými aj začínajúcimi.',
    icon: 'dumbbell',
  },
  {
    name: 'Mobilita & regenerácia',
    brand: 'TriggerPoint',
    description: 'Foam rollery, masážne pištole a stretching zóna pre regeneráciu po tréningu.',
    icon: 'heart',
  },
];
