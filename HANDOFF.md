# Virtuleverage.com developer handoff

Static Astro site that replaces the WordPress site at virtuleverage.com. It deploys on Vercel. The repo is `tjsokoll/virtuleverage-site-` (the name ends in a dash). PR 1 (`claude/project-thread-uqtvr4` into `main`) holds all of the work.

## Run it

Use Node 20 or later. It was built and tested on Node 22.

```
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/ (12 pages plus the sitemap)
npm run preview  # serve dist/ locally
```

## Deploy

1. Import the repo in Vercel. It detects Astro on its own, so leave the build settings as they are.
2. Add the environment variables listed below.
3. Merge PR 1 into `main`. Vercel then deploys production from `main`.
4. Cut over DNS for virtuleverage.com. Email is on Google Workspace, so keep the MX records.
5. Submit `https://virtuleverage.com/sitemap-index.xml` in Google Search Console.

## Environment variables

Set these in Vercel under Settings > Environment Variables. `.env.example` shows the format.

| Name | Purpose |
| --- | --- |
| `PUBLIC_GA4_ID` | GA4 measurement ID. GA4 doesn't load while this is empty or still `G-XXXXXXXXXX`. |
| `PUBLIC_PLAYBOOK_FORM_ACTION` | Endpoint for the Comment to Client playbook signup form. While it's empty, the playbook card, its FAQ entry and its button stay hidden. |

The Meta pixel ID (269399138729012) is hard coded in `src/config.ts`.

## Where things live

- `src/config.ts` holds the CTA label, the Calendly link (`LINKS.call`), the Typeform link (`LINKS.getStarted`), the nav, the contact details and the pixel ID.
- `src/layouts/Base.astro` holds the head tags, canonical URLs, Open Graph tags, the pixel, GA4 and the Calendly popup.
  - Clicks on Calendly links open the popup instead of a new tab.
  - A booking fires Meta `Schedule` and the GA4 event `schedule_call`.
- `src/components/RolePage.astro` is the shared template for the TC, ISA, EA and Social Media pages.
- `src/data/` holds the content data:
  - `proof.ts` has the stats and quotes, all verified by the owner.
  - `placement.ts` has the placement inclusions, steps and FAQ.
  - `verticals.ts` lists the segments the VAs serve. Agents are the front door, and mortgage, escrow and title appear as secondary range on /services/ and in a homepage strip.
  - `photos.ts` maps every photo to its self hosted files.
- `src/schema.ts` has the JSON-LD helpers.
- `src/styles/global.css` holds all styles. The "LUXURY LISTING THEME" layer near the end overrides the base.
- `public/` holds the logos, favicons, OG images and self hosted photos.

## Redirects

`vercel.json` is generated, so don't edit it by hand.

1. Edit `scripts/redirects.csv`. It holds every old WordPress URL and where it now points.
2. Run `node scripts/build-vercel-json.mjs`.
3. Commit both files.

There are 55 redirects plus wildcard rules for the old `/feed`, `/wp-json`, `/wp-admin` and uploads URLs. `/start/` sends visitors to the Typeform and `/book/` sends them to Calendly; both use a 302.

## Open items before launch

1. **Set the default branch:** in GitHub, change the repo's default branch to `main`.
2. **Calendly:** every CTA goes to one event (`nica-virtuleverage/demo-comment-to-client`). Rename it "Strategy Call" and add a routing question (Comment to Client, VA, or both).
3. **Photos:** every photo is AI generated in Figma (file "Virtuleverage site images") and self hosted in `public/images/`. They are mapped in `src/data/photos.ts`. No real clients, staff or VAs appear in them, so never caption them as clients. Swap in real listing or team photos whenever you have them.
4. **Privacy policy:** `src/pages/privacy.astro` is a starter policy (marked `LEGAL_REVIEW`). Counsel needs to review it.
5. **Careers:** the Apply button is a mailto link (`APPLY_LINK` in `src/pages/careers.astro`). Swap in a real application form when one exists.
6. **About page:** it has no founder story yet (TODO in `src/pages/about.astro`). The owner will supply the story, a photo and the year founded.
7. **Playbook form:** it needs an email platform endpoint. Set it in `PUBLIC_PLAYBOOK_FORM_ACTION`.
8. **GA4:** set `PUBLIC_GA4_ID`.
9. **Pricing:** it's undecided whether to publish a `/pricing/` page. Until then, `/prices/` redirects to `/services/`.
10. **Staging site:** the staging copy at `newvl.virtuleverage.com` is indexed by Google. Redirect it or set it to noindex at cutover.

## Checks run before handoff

- The build passes.
- Every internal link resolves.
- No page scrolls sideways at 320, 390 or 1280 pixels wide.
- The Calendly popup and the booking event tracking work against a stubbed widget.
