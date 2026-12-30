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
] as const;

/** Title, canonical address and link preview for one page. */
export function pageMetadata({
  path,
  title,
  description,
}: {
  path: (typeof PAGES)[number];
  title: string;
  description: string;
}): Metadata {
  const fullTitle = `${title} | Kampsportstadion`;
  return {
    title: fullTitle,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: 'Kampsportstadion',
      locale: 'sv_SE',
      type: 'website',
      images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'Thaiboxningsträning på Kampsportstadion' }],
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
  legalName: 'Djurgårdens IF Kampsportsförening',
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
