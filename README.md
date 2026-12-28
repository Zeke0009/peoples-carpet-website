# Peoples Carpet Corporation — website

Handmade carpets. Crafted in Bhadohi. Since 1972.

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS 3 · Framer Motion · Lucide.
Fonts are self-hosted through Fontsource (Cormorant Garamond and Inter), so there are no runtime requests to Google Fonts.

**The site is fully static.** There is no enquiry form and no server-side code — every "get in touch" action opens
WhatsApp or the visitor's email app directly, with the message already filled in. That means the whole site builds
down to plain HTML, CSS and JavaScript, and can be hosted for free on Cloudflare Pages (or Netlify, GitHub Pages,
or any static host) — no Node.js server, no monthly hosting bill.

## Run it

```bash
npm install
cp .env.example .env.local      # then fill in the values (all optional)
npm run dev                     # http://localhost:3000
npm run build                   # writes the static site to out/
npm run typecheck
```

Requires Node 20.9 or newer for local development. The built `out/` folder itself is just static files — the
Node.js requirement is only for building the site, not for hosting it.

## Deploying to Cloudflare Pages (recommended, free)

1. Push this project to a GitHub (or GitLab) repository.
2. In the Cloudflare dashboard: **Workers & Pages → Create → Pages → Connect to Git**, and pick the repository.
3. Build settings:
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
4. Add your environment variables from `.env.local` (all optional — see below) under **Settings → Environment variables**, then redeploy.
5. Once it's live, add your domain under **Custom domains** and follow Cloudflare's DNS instructions.

`public/_headers` is included and is read automatically by Cloudflare Pages to set cache headers for images and
static assets — no extra configuration needed.

## What must happen before launch

1. **Replace every placeholder image.** See `public/images/README.md` and `src/data/images.ts`. Placeholders carry a visible tag on purpose. Since the site no longer resizes images for you (see "Images" below), export each photo already sized and compressed for the web.
2. **Replace the sample carpets** in `src/data/products.ts` (all are marked `placeholder: true`, show a "Sample" mark and are `noindex`).
3. **Set `NEXT_PUBLIC_SITE_URL`** to the real domain (canonical URLs, sitemap, Open Graph). Replace `public/og/og-default.png` with a real 1200 × 630 image.
4. **Set the exact map pin.** See `NEXT_PUBLIC_MAPS_EMBED_URL` (or `_LAT`/`_LNG`) in `.env.example`. Without it, the map searches for "Peoples Carpet Corporation, Quazipur, Bhadohi", which only works if that listing exists on Google Maps.
5. **Review the copy the company must own:** the five starter journal articles (`src/data/journal.ts`, general educational text only), the carpet-type descriptions (`src/data/carpetTypes.ts`), and the Privacy Policy and Terms pages, which are drafts for legal review.
6. **Add real projects** to `src/data/projects.ts` only when verified and cleared for publication. While the array is empty the site says "Project information coming soon."
7. **Double-check the WhatsApp number and email** in `src/data/site.ts` — every enquiry button on the site is built from these two values.
8. Add Instagram and LinkedIn URLs to `.env.local` when official profiles exist. The footer links appear only then.

## Content rules built into the site

The site makes no claims about revenue, staff, factory size, output, export share, client names, certifications, awards or rankings, and has no testimonials or prices. Facts used: established 1972, Bhadohi, handmade carpet manufacturer and exporter, CEPC membership 202, contact details, and the capabilities listed in the brief. Keep to that when editing.

## Structure

```
src/
  app/                 Pages, metadata, sitemap, robots
    collections/[slug] Carpet detail pages (generated from products.ts)
    journal/[slug]     Article pages (generated from journal.ts)
  components/          Navbar, MobileMenu, Hero, CollectionCard/Grid, ProductCard/Grid, CraftSection,
                       ProcessSection, ProjectCard, JournalCard, CustomStudio, Lightbox,
                       CTASection, Breadcrumbs, Footer, WhatsAppButton, Reveal, ImageReveal …
  data/                All content: site.ts, images.ts, collections.ts, products.ts, carpetTypes.ts,
                       process.ts, projects.ts, journal.ts
  lib/seo.ts           Metadata + JSON-LD helpers
scripts/generate-placeholders.mjs   Generates the placeholder SVGs (delete when no longer needed)
```

## Adding content

**A carpet:** add photos to `public/images/products/`, then add an object to `products` in `src/data/products.ts`.
Fields you leave out show "On request". The page, card and sitemap entry are generated. After adding, run
`npm run build` and redeploy (Cloudflare Pages does this automatically on every push if connected to Git).

**A journal article:** add an object to `articles` in `src/data/journal.ts` (`body` is an array of `p`, `h2` and `quote` blocks).

**A category:** add it to `categories` in `src/data/collections.ts` and to the `CategoryId` type in `src/types/index.ts`.

## Moving to a CMS later

Everything the pages render comes from typed objects in `src/data/` (`Product`, `Category`, `Project`, `JournalArticle`).
To adopt Sanity or Contentful, model documents with the same fields and replace each exported array with an async
fetch that maps documents to these types (for example `getProducts()`), then `await` it in the page files. Components
do not need to change. Most headless CMS platforms can trigger a Cloudflare Pages rebuild via a webhook, so editors
publish without a developer.

## How enquiries reach you

There is no form and nothing is stored or sent through this codebase. Every "WhatsApp us" button opens
`https://wa.me/...` with a pre-filled message (see `whatsappUrl()` in `src/data/site.ts`); every "Email" button opens
a `mailto:` link with a pre-filled subject and body (see `emailUrl()`). Both open the visitor's own WhatsApp or email
app — nothing is sent from the site itself, so there is nothing to configure, no email service to pay for, and no
attachments to handle server-side. If someone needs to send a reference file, they attach it in WhatsApp or their
email app directly.

## Design notes

- Palette: charcoal `#171717`, ivory `#F4F0E8`, sand `#D8CDBD`, taupe `#A99D8D`, white. Taupe is used for lines and on dark backgrounds only, because it is too light for text on ivory. Secondary text uses `#55504A`.
- Type: Cormorant Garamond for display, Inter for body. H1 64–88px, H2 42–60px on desktop, fluid on mobile.
- Motion: one CSS-driven hero sequence, short fade-ups and image reveals (400–1000 ms), a plain fade between pages. All of it is disabled or reduced under `prefers-reduced-motion`.
- The Custom page builder is an illustration of the visitor's choices. Its material, colour and construction options are conversation starters; availability is confirmed by the team. "Send this on WhatsApp" / "Send this by email" carry the chosen specification into the message automatically.
- Optional hero video: set `heroVideo` in `src/data/images.ts` (short, muted, compressed). The image stays as poster and fallback, and the video is hidden for reduced-motion users.
# peoples-carpet-website
# peoples-carpet-website
