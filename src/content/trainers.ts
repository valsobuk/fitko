export interface Trainer {
  id: string;
  name: string;
  role: string;
  specialization: string;
  bio: string;
  image: string;
}

export const trainers: Trainer[] = [
  {
    id: 'martin',
    name: 'Martin Kováč',
    role: 'Hlavný tréner',
    specialization: 'Silový tréning, hypertrofia',
    bio: '10 rokov skúseností s prípravou rekreačných aj pokročilých športovcov.',
    image: '/images/trainers/george-dagerotip-mYaf3lj2Vs8-unsplash.jpg',
  },
  {
    id: 'petra',
    name: 'Petra Nováková',
    role: 'Fitness trénerka',
    specialization: 'Funkčný tréning, skupinové lekcie',
    bio: 'Vedie HIIT a mobility lekcie. Dôraz na správnu techniku a dlhodobú udržateľnosť.',
    image: '/images/trainers/taylor-daugherty-h1jFtAgDJbI-unsplash.jpg',
  },
  {
    id: 'jakub',
    name: 'Jakub Horváth',
    role: 'Osobný tréner',
    specialization: 'Chudnutie, kondícia',
    bio: 'Pomáha klientom dosiahnuť ciele kombináciou tréningu, stravy a motivácie.',
    image: '/images/trainers/samuel-girven-Ppua0I4VjqE-unsplash.jpg',
  },
  {
    id: 'lucia',
    name: 'Lucia Bartošová',
    role: 'Trénerka',
    specialization: 'Jóga, strečing, regenerácia',
    bio: 'Zameriava sa na mobilitu, regeneráciu a prevenciu zranení po náročnom tréningu.',
    image: '/images/trainers/julia-rekamie-Z72YujnOrlY-unsplash.jpg',
  },
];
