# Oriri Properties

Marketing site for **Oriri Properties and Investment Company Ltd** — a Nigerian real estate firm covering sales, leasing, management, development, and investment.

Built with Next.js 15 (App Router), React 19, TypeScript, and Tailwind CSS. Content is static — no database, no auth, no API yet.

---

## Stack

| Concern | Choice |
| --- | --- |
| Framework | Next.js 15 (App Router) |
| Runtime | React 19 |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS 3 |
| Fonts | `next/font` — Inter + Playfair Display |
| Hosting | Vercel (recommended) — works on any Node host |

---

## Local development

Requirements: **Node.js 20+** and **npm**.

```bash
npm install
npm run dev          # http://localhost:3000
```

Scripts:

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server with HMR |
| `npm run build` | Production build (static + SSG) |
| `npm run start` | Serve the production build |
| `npm run typecheck` | Run `tsc --noEmit` |
| `npm run lint` | Run ESLint (Next config) |

---

## Project structure

```
app/
  layout.tsx            Root layout, metadata, JSON-LD, FloatingWhatsApp
  page.tsx              Home
  about/                /about
  services/             /services
  properties/           /properties (listings + Featured)
    [slug]/             /properties/[slug] — SSG detail pages
  investment/           /investment
  property-management/  /property-management
  contact/              /contact (contact form + channels)
  blog/                 /blog (placeholder index)
  not-found.tsx         404
  sitemap.ts            Sitemap (static routes + per-property)
  robots.ts             robots.txt
  icon.svg              Favicon
  globals.css           Tailwind layers + base styles

components/
  layout/               Navbar, Footer
  ui/                   Buttons, Cards, Sections, Forms, FloatingWhatsApp

lib/
  site.ts               Company name, URL, phone, email, address, services
  contact.ts            Contact channels, WhatsApp helpers, form submit helper
  properties.ts         Property data + helpers (featured, by-slug, similar)
  cn.ts                 className join helper
```

---

## Where to update

| You want to change… | Edit |
| --- | --- |
| Phone, email, WhatsApp number, address | [`lib/site.ts`](lib/site.ts) — `siteConfig` |
| WhatsApp prefilled messages (inspection, listing, etc.) | [`lib/contact.ts`](lib/contact.ts) — `enquiryMessages` |
| Service list (titles, blurbs, anchors) | [`lib/site.ts`](lib/site.ts) — `services` |
| Properties (add/edit/feature) | [`lib/properties.ts`](lib/properties.ts) — `properties` array |
| Brand colours / type scale | [`tailwind.config.ts`](tailwind.config.ts) |
| Favicon | [`app/icon.svg`](app/icon.svg) |

Phone, email, and WhatsApp number live in **one place** ([`lib/site.ts`](lib/site.ts)). The contact layer ([`lib/contact.ts`](lib/contact.ts)) reads from there, so updating the site config propagates everywhere — buttons, footer, JSON-LD, mailto:/tel: links, prefilled WhatsApp messages.

---

## Forms

Both `ContactForm` and `PropertyEnquiryForm` route through one helper:

```ts
// lib/contact.ts
submitEnquiry(payload: EnquiryFormPayload): Promise<SubmitResult>
```

Behaviour depends on environment, in priority order:

1. If `NEXT_PUBLIC_FORM_ENDPOINT` is set, the payload is `POST`-ed as JSON to that URL. The endpoint can be either:
   - a hosted form service (Formspree, Web3Forms, Basin, Netlify Forms), or
   - a same-origin Next.js API route on Vercel — e.g. `/api/enquiries`.
2. In dev with no endpoint, the submit is simulated and the payload is logged to the console.
3. In production with no endpoint, the user's email client opens with the enquiry prefilled (mailto fallback). Safety net until the API route is wired up.

The payload is typed (`EnquiryFormPayload`) with a discriminated `source` field (`"contact" | "property-enquiry" | "inspection" | "list-property"`) so the backend can route by intent.

---

## Deployment (Vercel)

The project is a standard Next.js 15 app — Vercel auto-detects the framework and handles everything from there.

### First deploy

1. Push the repo to GitHub.
2. In Vercel: **New Project → Import** the repo.
3. Framework auto-detects as Next.js. No build settings to change.
4. Click **Deploy**. Initial build completes in roughly a minute.

Subsequent pushes to `main` deploy automatically. Pull requests get preview URLs.

### Environment variables

None required to launch. Optional:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_FORM_ENDPOINT` | URL the enquiry forms POST to. Set to a Formspree-style URL or to `/api/enquiries` once you ship an internal API route. |

Configure in Vercel: **Project Settings → Environment Variables** (set for Production / Preview / Development as appropriate, then redeploy).

### Custom domain

1. Vercel dashboard → **Project Settings → Domains** → add `oririproperties.com.ng`.
2. Update DNS at the registrar per Vercel's instructions (typically an A record or CNAME).
3. Vercel provisions SSL automatically.
4. Confirm `siteConfig.url` in [`lib/site.ts`](lib/site.ts) matches the live URL — sitemap, canonicals, and OG tags read from it.

### Self-host (alternative)

Any Node 20+ environment:

```bash
npm ci
npm run build
npm run start        # serves on PORT, default 3000
```

Put it behind a reverse proxy (Nginx / Caddy) terminating TLS. Set `NODE_ENV=production`.

---

## Backend hooks for later

- **Enquiry submission** — two paths, no component changes either way:
  1. Set `NEXT_PUBLIC_FORM_ENDPOINT` to a hosted form service (Formspree / Web3Forms / Basin).
  2. Create `app/api/enquiries/route.ts` exporting a `POST` handler that accepts `EnquiryFormPayload`, then set `NEXT_PUBLIC_FORM_ENDPOINT=/api/enquiries`. Vercel runs the handler as a serverless function.
- **Property data** — replace the static array in [`lib/properties.ts`](lib/properties.ts) with a CMS or DB read. Keep the `Property` type and helper signatures stable so consumers don't change. On Vercel you can fetch at request time in Server Components for fresh data, or use ISR (`export const revalidate = 60`) for cached pages with periodic updates.
- **Blog content** — `/blog` is a placeholder. Wire it to MDX or a headless CMS (Sanity, Contentful, Strapi).

### Adding property images

1. Drop the image into `public/images/<filename>.jpg`. Anything under `public/` is served from the site root.
2. Set `image: "/images/<filename>.jpg"` on the property in [`lib/properties.ts`](lib/properties.ts).
3. Optional: add more paths to the property's `gallery: []` array.
4. Commit and push — Vercel rebuilds and redeploys automatically.

`next.config.js` whitelists `images.unsplash.com` and `res.cloudinary.com` for remote image use via `next/image`. Add more hosts to `remotePatterns` as needed.

---

## SEO

- Per-page `<title>` / `<description>` / canonical / OG / Twitter set via Next.js `metadata` exports.
- Organisation JSON-LD (`RealEstateAgent`) emitted from the root layout.
- Sitemap covers all static routes + every property slug — regenerated at build time.
- `robots.txt` allows all and points at `/sitemap.xml`.
