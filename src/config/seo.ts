import { siteConfig } from './site';

export interface PageSEO {
  title: string;
  description: string;
  path: string;
  image?: string;
}

export function getPageSEO(page: PageSEO) {
  const title = page.title.includes(siteConfig.name)
    ? page.title
    : `${page.title} | ${siteConfig.name}`;
  const description = page.description || siteConfig.description;
  const canonical = new URL(page.path, siteConfig.url).href;
  const image = page.image
    ? new URL(page.image, siteConfig.url).href
    : new URL(siteConfig.logo, siteConfig.url).href;

  return { title, description, canonical, image };
}

export function getLocalBusinessSchema() {
  const { contact, openingHours, url, name, description } = siteConfig;

  return {
    '@context': 'https://schema.org',
    '@type': 'HealthClub',
    name,
    description,
    url,
    image: `${url}${siteConfig.logo}`,
    telephone: contact.phone,
    email: contact.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: contact.address.street,
      addressLocality: contact.address.city,
      postalCode: contact.address.zip,
      addressCountry: 'SK',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '06:00',
        closes: '22:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Saturday',
        opens: '08:00',
        closes: '20:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Sunday',
        opens: '08:00',
        closes: '18:00',
      },
    ],
    sameAs: [
      siteConfig.externalLinks.instagram,
      siteConfig.externalLinks.facebook,
      siteConfig.externalLinks.googleBusiness,
    ],
    priceRange: '€€',
  };
}
