# virtuleverage.com

Astro static site, deployed on Vercel.

## Run locally

```
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs dist/
```

## Deploy on Vercel

Import this repo in Vercel. It detects Astro. No build settings to change.

Environment variables (Vercel > Settings > Environment Variables):

| Name | Purpose |
| --- | --- |
| `PUBLIC_GA4_ID` | GA4 measurement ID. GA4 stays off while empty or `G-XXXXXXXXXX`. |
| `PUBLIC_PLAYBOOK_FORM_ACTION` | Endpoint for the C2C playbook form. Until set, the form says signup opens soon. |

## Where things live

- `src/config.ts`: Calendly, Typeform, Meta pixel ID, nav.
- `src/schema.ts`: JSON-LD helpers (Organization, WebSite, Breadcrumbs, FAQ).
- `src/layouts/Base.astro`: head tags, canonical, OG, pixel, GA4, CTA click tracking.
- `src/pages/`: one file per page.
- `scripts/redirects.csv`: the 301 map. Edit it, then run `node scripts/build-vercel-json.mjs` to regenerate `vercel.json`.

## Before launch

Search the code for `VERIFY`, `LOGO`, and `PLAYBOOK_FORM`.
