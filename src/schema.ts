import { SITE } from './config';

export const orgId = `${SITE.url}/#organization`;

export const organization = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': orgId,
  name: 'Virtuleverage',
  url: SITE.url,
  logo: `${SITE.url}/icon-512.png`,
  description: 'Comment to Client lead follow up and dedicated virtual assistants for real estate agents.',
  areaServed: 'US',
  knowsAbout: ['Real estate lead follow up', 'Instagram DM automation', 'Transaction coordination', 'Inside sales agents', 'Virtual assistants'],
};

export const website = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE.url}/#website`,
  name: 'Virtuleverage',
  url: SITE.url,
  publisher: { '@id': orgId },
};

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: new URL(it.path, SITE.url).href,
    })),
  };
}

export function faqPage(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}
