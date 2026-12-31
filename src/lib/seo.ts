import type { Metadata } from 'next';

export const SITE_URL = 'https://www.kampsportstadion.se';

/** Every public page. The sitemap is built from this list. */
export const PAGES = [
  '/',
  '/klasser',
  '/schema',
  '/medlemskap',
  '/pt',
  '/foretag',
  '/sociala-projekt',
  '/kontakt',
  '/thaiboxning',
  '/bjj',
  '/mma',
  '/kampsportsfys',
  '/barn',
  '/ungdom',
  '/npf',
  '/barnkalas',
  '/nyborjare',
  '/en/',
  '/en/classes',
  '/en/membership',
  '/en/contact',
] as const;

export type PagePath = (typeof PAGES)[number];
export type Locale = 'sv' | 'en';

/** Pages that exist in both languages, Swedish first. */
export const TRANSLATIONS: [PagePath, PagePath][] = [
  ['/', '/en/'],
  ['/klasser', '/en/classes'],
  ['/medlemskap', '/en/membership'],
  ['/kontakt', '/en/contact'],
];

/** Title, canonical address and link preview for one page. */
export function pageMetadata({
  path,
  title,
  description,
}: {
  path: PagePath;
  title: string;
  description: string;
}): Metadata {
  const fullTitle = `${title} | Kampsportstadion`;
  const english = path.startsWith('/en/');
  const pair = TRANSLATIONS.find((p) => p.includes(path));
  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: `${SITE_URL}${path}`,
      languages: pair && {
        sv: `${SITE_URL}${pair[0]}`,
        en: `${SITE_URL}${pair[1]}`,
        'x-default': `${SITE_URL}${pair[0]}`,
      },
    },
    openGraph: {
      title: fullTitle,
      description,
      url: `${SITE_URL}${path}`,
      siteName: 'Kampsportstadion',
      locale: english ? 'en_GB' : 'sv_SE',
      type: 'website',
      images: [{ url: '/og.jpg', width: 1200, height: 630, alt: english ? 'Thai boxing at Kampsportstadion' : 'Thaiboxningsträning på Kampsportstadion' }],
    },
    twitter: { card: 'summary_large_image' },
  };
}

// Opening hours and founding year are left out on purpose: the site gives
// different opening hours in different places, and 1912 is the stadium's year.
export const CLUB_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'SportsClub',
  name: 'Kampsportstadion',
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/og.jpg`,
  email: 'info@kampsportstadion.se',
  telephone: '+46766082803',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Lidingövägen 1',
    postalCode: '114 33',
    addressLocality: 'Stockholm',
    addressCountry: 'SE',
  },
  hasMap: 'https://goo.gl/maps/5ipnHxJKXbrAHLBw6',
  sameAs: [
    'https://instagram.com/kampsportstadion',
    'https://facebook.com/kampsportstadion',
  ],
  parentOrganization: { '@type': 'SportsOrganization', name: 'Djurgårdens IF' },
};
