export interface MembershipPlan {
  id: 'monthly' | 'quarterly' | 'yearly';
  name: string;
  price: number;
  periodLabel: string;
  pricePerMonth: number;
  description: string;
  savings?: string;
  highlighted?: boolean;
}

export interface Discount {
  id: 'student' | 'ztp';
  name: string;
  percent: number;
  description: string;
}

export const sharedFeatures = [
  'Neobmedzený vstup počas otváracích hodín',
  'Posilňovňa a kardio zóna',
  'Šatne, sprchy a skrinky',
  'Wi-Fi zdarma',
  'Prístup k skupinovým lekciám',
];

export const membershipPlans: MembershipPlan[] = [
  {
    id: 'monthly',
    name: 'Mesačné',
    price: 49,
    periodLabel: '1 mesiac',
    pricePerMonth: 49,
    description: 'Flexibilné — platíš mesiac po mesiaci bez dlhodobej viazanosti.',
  },
  {
    id: 'quarterly',
    name: '3-mesačné',
    price: 129,
    periodLabel: '3 mesiace',
    pricePerMonth: 43,
    description: 'Najobľúbenejšia voľba — lepšia cena pri 3-mesačnom záväzku.',
    savings: 'Ušetríš 18 € oproti mesačnému',
    highlighted: true,
  },
  {
    id: 'yearly',
    name: 'Ročné',
    price: 449,
    periodLabel: '12 mesiacov',
    pricePerMonth: 37.42,
    description: 'Najvýhodnejšie — maximálna úspora pri ročnom členstve.',
    savings: 'Ušetríš 139 € oproti mesačnému',
  },
];

export const oneTimeEntry = {
  name: 'Jednorazový vstup',
  price: 12,
  description: 'Jednorazový vstup do fitka bez členstva. Ideálne na vyskúšanie alebo občasný tréning.',
};

export const registrationFee = {
  name: 'Registračný poplatok',
  price: 10,
  description: 'Jednorazový poplatok pri prvom zakúpení členstva. Pri predĺžení sa neplatí znova.',
};

export const discounts: Discount[] = [
  {
    id: 'student',
    name: 'Študentská zľava',
    percent: 15,
    description: 'Platí pre študentov denného štúdia s platným preukazom. Overenie pri registrácii.',
  },
  {
    id: 'ztp',
    name: 'ZŤP zľava',
    percent: 20,
    description: 'Platí pre držiteľov preukazu ZŤP alebo ZŤP/S. Overenie pri registrácii.',
  },
];

export const membershipFAQ = [
  {
    question: 'Ako funguje jednorazový vstup?',
    answer:
      'Jednorazový vstup stojí 12 € a platí na jeden deň počas otváracích hodín. Nevyžaduje členstvo ani registráciu vopred — stačí prísť na recepciu.',
  },
  {
    question: 'Ako uplatním študentskú alebo ZŤP zľavu?',
    answer:
      'Zľavu uplatníš pri registrácii alebo objednávke členstva. Priprav si platný študentský preukaz alebo preukaz ZŤP. Zľavy sa nevzájomne sčítavajú — uplatní sa vyššia.',
  },
  {
    question: 'Čo je registračný poplatok?',
    answer:
      'Pri prvom zakúpení členstva sa platí jednorazový registračný poplatok 10 €. Pri predĺžení alebo zmene typu členstva sa už neúčtuje.',
  },
  {
    question: 'Môžem členstvo kedykoľvek zrušiť?',
    answer:
      'Mesačné členstvo môžeš zrušiť s 30-dňovou výpovednou lehotou. Pri 3-mesačnom a ročnom členstve platí doba, na ktorú si sa zaviazal.',
  },
  {
    question: 'Kde dokončím objednávku členstva?',
    answer:
      'Objednávku dokončíš v našom online systéme. Klikni na „Objednať členstvo“ a prejdeš na externú stránku.',
  },
];

/** @deprecated Use membershipPlans — kept for type compat during migration */
export type Membership = MembershipPlan;
export const memberships = membershipPlans;
