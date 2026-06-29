export interface ScheduleEntry {
  time: string;
  monday: string;
  tuesday: string;
  wednesday: string;
  thursday: string;
  friday: string;
  saturday: string;
  sunday: string;
}

export const scheduleDays = [
  'Pondelok',
  'Utorok',
  'Streda',
  'Štvrtok',
  'Piatok',
  'Sobota',
  'Nedeľa',
] as const;

export const schedule: ScheduleEntry[] = [
  {
    time: '07:00',
    monday: 'HIIT',
    tuesday: 'Jóga',
    wednesday: 'HIIT',
    thursday: 'Mobilita',
    friday: 'HIIT',
    saturday: 'Bootcamp',
    sunday: '—',
  },
  {
    time: '09:00',
    monday: 'Spinning',
    tuesday: 'Pilates',
    wednesday: 'Spinning',
    thursday: 'Pilates',
    friday: 'Spinning',
    saturday: 'Jóga',
    sunday: 'Jóga',
  },
  {
    time: '12:00',
    monday: 'Mobilita',
    tuesday: '—',
    wednesday: 'Mobilita',
    thursday: '—',
    friday: 'Mobilita',
    saturday: '—',
    sunday: '—',
  },
  {
    time: '17:00',
    monday: 'Bootcamp',
    tuesday: 'HIIT',
    wednesday: 'Bootcamp',
    thursday: 'HIIT',
    friday: 'Bootcamp',
    saturday: '—',
    sunday: '—',
  },
  {
    time: '19:00',
    monday: 'Silový tréning',
    tuesday: 'Spinning',
    wednesday: 'Silový tréning',
    thursday: 'Spinning',
    friday: 'Silový tréning',
    saturday: 'HIIT',
    sunday: '—',
  },
];
