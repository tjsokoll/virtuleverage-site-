// Builds vercel.json from scripts/redirects.csv plus pattern and vanity rules.
// Run: node scripts/build-vercel-json.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const SITEMAP = '/sitemap-index.xml';
const rows = readFileSync(new URL('./redirects.csv', import.meta.url), 'utf8')
  .trim().split('\n').slice(1).map((l) => l.split(','));

const redirects = rows.map(([source, destination, code]) => ({
  source,
  destination: destination === '/sitemap.xml' ? SITEMAP : destination,
  permanent: code.trim() === '301',
}));

// WordPress patterns from the redirect map (wildcards).
redirects.push(
  { source: '/sitemap.xml', destination: SITEMAP, permanent: true },
  { source: '/:path*/feed/', destination: '/', permanent: true },
  { source: '/wp-json/:path*', destination: '/', permanent: true },
  { source: '/wp-admin/:path*', destination: '/', permanent: true },
  { source: '/wp-content/uploads/:path*', destination: '/', permanent: true },
);

// Vanity links. 302 so the destination tool can change later.
redirects.push(
  { source: '/start/', destination: 'https://kl1tk8iluo9.typeform.com/to/uP6HflDt', permanent: false },
  { source: '/book/', destination: 'https://calendly.com/nica-virtuleverage/demo-comment-to-client', permanent: false },
);

const config = {
  $schema: 'https://openapi.vercel.sh/vercel.json',
  framework: 'astro',
  trailingSlash: true,
  redirects,
  headers: [
    {
      source: '/(.*)',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
      ],
    },
    {
      source: '/_astro/(.*)',
      headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
    },
  ],
};

writeFileSync(new URL('../vercel.json', import.meta.url), JSON.stringify(config, null, 2) + '\n');
console.log(`vercel.json written with ${redirects.length} redirects`);
