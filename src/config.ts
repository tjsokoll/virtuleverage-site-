// Single source of truth for links and IDs used across the site.
export const CTA_LABEL = 'Book a Strategy Call';
export const CTA_SHORT = 'Book a Call';

export const SITE = {
  name: 'Virtuleverage',
  url: 'https://virtuleverage.com',
  tagline: 'Lead follow up and AI supported virtual assistants for real estate agents',
  metaPixelId: '269399138729012',
  // Set PUBLIC_GA4_ID in Vercel. GA4 does not load while it is empty or the placeholder.
  ga4Id: import.meta.env.PUBLIC_GA4_ID ?? '',
  playbookFormAction: import.meta.env.PUBLIC_PLAYBOOK_FORM_ACTION ?? '',
};

export const LINKS = {
  // One booking link for every CTA. Calendly handles routing (add a "what do you need help with" question there).
  call: 'https://calendly.com/nica-virtuleverage/demo-comment-to-client',
  getStarted: 'https://kl1tk8iluo9.typeform.com/to/uP6HflDt',
};

export const NAV = [
  { href: '/comment-to-client/', label: 'Comment to Client' },
  { href: '/services/', label: 'VA Services' },
  { href: '/about/', label: 'About' },
];

export const CONTACT = {
  email: 'info@virtuleverage.com',
  phone: '562-362-4607',
  phoneHref: 'tel:+15623624607',
};
