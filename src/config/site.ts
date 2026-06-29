export const siteConfig = {
  name: 'FitLab',
  logo: '/transparent-image.png',
  favicon: '/fitlabikona.svg',
  tagline: 'Tvoje fitko. Tvoja forma.',
  description:
    'Moderné fitness centrum FitLab — kvalitné vybavenie, profesionálni tréneri a príjemné prostredie pre tvoj tréning.',
  url: 'https://fitlab.sk',
  locale: 'sk_SK',
  language: 'sk',

  contact: {
    email: 'info@fitlab.sk',
    phone: '+421 900 000 000',
    address: {
      street: 'Fitná 1',
      city: 'Bratislava',
      zip: '811 01',
      country: 'Slovensko',
    },
  },

  openingHours: [
    { days: 'Pondelok – Piatok', hours: '06:00 – 22:00' },
    { days: 'Sobota', hours: '08:00 – 20:00' },
    { days: 'Nedeľa', hours: '08:00 – 18:00' },
  ],

  externalLinks: {
    booking: 'https://example.com/rezervacia',
    membership: 'https://example.com/clenstvo',
    instagram: 'https://instagram.com/fitlab',
    facebook: 'https://facebook.com/fitlab',
    googleMaps: 'https://maps.google.com/?q=Fitná+1+Bratislava',
    googleBusiness: 'https://g.page/fitlab',
  },

  form: {
    web3formsAccessKey: 'YOUR_WEB3FORMS_ACCESS_KEY',
  },

  analytics: {
    plausibleDomain: '',
  },
} as const;

export const navLinks = [
  { href: '/', label: 'Domov' },
  { href: '/o-nas', label: 'O nás' },
  { href: '/cennik', label: 'Cenník' },
  { href: '/treneri', label: 'Tréneri' },
  { href: '/rozvrh', label: 'Rozvrh' },
  { href: '/galeria', label: 'Galéria' },
  { href: '/kontakt', label: 'Kontakt' },
] as const;
