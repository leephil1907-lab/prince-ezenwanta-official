# Prince Udorji Achuka and De Ezenwata Dance Band of Africa — Official Website

The official site for **Prince Udorji Achuka** and **De Ezenwata Dance Band of Africa** —
Ukwuani highlife and dance-band heritage from Delta State, Nigeria.

Built around the album launch of **Nmor Na Kesu** (12 December 2026).

---

## Stack

| | |
|---|---|
| Framework | Next.js 15 (App Router, React 19) |
| Language | TypeScript (strict) |
| Animation | `motion` (Framer Motion) — reveals, page transitions, drag carousel |
| Fonts | `next/font` self-hosted Playfair Display + Inter |
| Styling | Hand-written CSS with design tokens (no Tailwind, no CSS-in-JS runtime) |
| Icons | Custom inline SVG brand marks + the Ewenwata crest |
| Data | Optional Supabase for booking enquiries |

---

## Getting started

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build
npm start            # serve the production build
npm run typecheck    # tsc --noEmit
```

Node 20+.

---

## Where things live

```
app/
  layout.tsx          metadata, JSON-LD, fonts, header/footer, page transitions
  page.tsx            homepage
  nmor-na-kesu/       album launch page (countdown, tracklist, links)
  [slug]/             band · founder · music · videos · gallery · events · contact
  not-found.tsx       custom 404 scene (returns a real 404 status)
  api/enquiry/        booking enquiry endpoint (validation, rate limit, Supabase)
  globals.css         design tokens, type scale + primitives
  motion.css          header, sheet, carousel, countdown, footer
  pages.css           page-level layout (hero, album, rows, forms, 404)
  cinema.css          cinematic motion layer, cultural marks, legal docs,
                      interactive layer (cursor ring, command palette, tilt)
  privacy/ terms/     Privacy policy, Terms of use, Disclosure
  support/            supporters page
  sitemap.ts robots.ts manifest.ts icon.png apple-icon.png

components/
  site/               Crest, Wordmark, BrandIcon, CulturalIcon, SiteHeader,
                      SiteFooter, Carousel, Countdown, Marquee, Preloader,
                      ScrollProgress, ContactForm, FansClubForm, TrackPlayer,
                      VideoEmbed, LegalDoc, PaletteButton
  motion/             Reveal, StaggerGroup, StaggerItem, Parallax, TextReveal,
                      PageTransition, Cinematic (KineticLines, CinemaWipe,
                      AmbientLight, Beam, Drift, ScrollDrift, NumberRoll,
                      Letterbox, Rule), Interactive (Magnetic, TiltCard,
                      CursorRing, HoverWords, CommandPalette)

lib/
  site.ts             ← SINGLE SOURCE OF TRUTH: names, links, phones, releases
  audiomack.ts        live catalogue sync (see below)
  legal.ts            privacy / terms / disclosure copy
  fonts.ts            next/font configuration

public/
  images/albums/      nmor-na-kesu cover (.jpg/.webp) + disc artwork
  images/             founder portrait
  og/                 1200×630 social card
  crest.svg           vector logo mark
```

---

## Editing content

**Everything editable lives in `lib/site.ts`.** Nothing is hard-coded twice — the header,
footer, contact page, structured data and sitemap all read from that file.

| Want to change | Edit |
|---|---|
| Phone numbers / email / WhatsApp | `SITE.phonePrimary`, `SITE.phoneSecondary`, `SITE.email`, `SITE.whatsapp` |
| Social + streaming links | `SOCIALS` and `STREAMING` |
| Release date, cover, blurb | `ALBUM` |
| Tracklist | `ALBUM.tracks` — the album page renders a list as soon as it has entries |
| Career stats on the homepage | `STATS` (only put verified numbers here) |
| Booking occasions | `SERVICES` |
| Contact page FAQ | `FAQ` |
| Navigation items | `NAV` |
| Canonical domain | `SITE.url` or `NEXT_PUBLIC_SITE_URL` |

---

## Typography

Two self-hosted faces, no render-blocking imports, no third-party DNS lookup:

| Role | Face | Used for |
|---|---|---|
| Display (`--font-display`) | **Fraunces** — variable old-style serif with flared terminals | the name, headings, pull quotes, italic accents |
| Body (`--font-sans`) | **Sora** — geometric sans, slightly wide | eyebrows, labels, body copy, catalogue, legal text |

Both load through `next/font` (`lib/fonts.ts`) with `display: swap` and an adjusted
fallback, so there is no layout shift when the webfont lands. Fraunces is served
with its `SOFT`/`WONK` axes set in `globals.css`; stats use tabular figures.

---

## Interactivity & motion

Everything below is progressive: if `prefers-reduced-motion` is set, the effects are
swapped for their end state rather than removed from the page.

| Layer | What it does | Where |
|---|---|---|
| Cinematic | letterbox reveal, masked line-by-line type, clip-path wipes with a light sweep, pointer-following ambient light, section beams, parallax, drifting crests, scroll-drawn rules, counting stats | `components/motion/Cinematic.tsx` |
| Interactive | magnetic buttons, 3D tilt cards with pointer glare, gold cursor ring, word-hover headlines | `components/motion/Interactive.tsx` |
| Command palette | **⌘K / Ctrl-K** (or `/`) searches every page, song, legal document and contact route | `CommandPalette` in the root layout |
| Catalogue | click-to-play Audiomack players that expand in place | `components/site/TrackPlayer.tsx` |

---

## Music catalogue — auto-synced from Audiomack

`lib/audiomack.ts` reads the band's **public Audiomack artist page** every 30 minutes
(ISR) and rebuilds the catalogue from it: titles, cover art, real durations and release
dates. A new upload appears on `/music`, the homepage and `/support` on its own.

- **Nothing is re-hosted.** Playback is Audiomack's own embed, so every play and royalty
  stays on the band's profile.
- **Never empty.** If Audiomack is unreachable the hand-checked `TRACKS` list in
  `lib/site.ts` is rendered instead.
- **Never blocks a build.** During `next build` the checked list is used; the live read
  happens at request time.

Artist slug: `ezenwatadancebandofafrica` (`AUDIOMACK_ARTIST` in `lib/audiomack.ts`).

---

## Legal pages

`/privacy`, `/terms` and `/disclosure` are generated from `lib/legal.ts`. Two items are
flagged on-page for the band to confirm before launch: the enquiry **retention period**
(currently 24 months) and the **legal venue** (courts of Delta State).

---

## Environment variables

Copy `.env.example` to `.env.local`. All values are optional for local development; the three production values below are required for enquiry submissions.

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URL used by metadata, sitemap and robots |
| `SUPABASE_URL` | Supabase project URL; required in production |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only key for storing enquiries and invoking the rate-limit RPC |
| `ENQUIRY_WEBHOOK_URL` | Optional notification webhook |

In local development without Supabase, submissions are logged to the server console. Production requests require Supabase and return an error if the submission cannot be stored.

### Supabase setup

Apply `supabase/migrations/20261207000000_enquiries_and_rate_limits.sql` in the Supabase SQL editor before deploying. The migration creates or updates the enquiries table, enables row-level security, and installs the atomic shared rate-limit function. Do not use a separate, abbreviated table definition.

---

## Deploying to Render

1. Create a **Web Service** in Render and connect this repository.
2. Select the `main` branch and use the Node runtime.
3. Set **Build Command** to `npm ci && npm run build` and **Start Command** to `npm start`.
4. Use Node 20 or newer. Add `NEXT_PUBLIC_SITE_URL`, `SUPABASE_URL`, and `SUPABASE_SERVICE_ROLE_KEY`; add `ENQUIRY_WEBHOOK_URL` only if notifications are required.
5. Apply the Supabase migration above before enabling production enquiries.
6. Deploy, configure the custom domain, and set `NEXT_PUBLIC_SITE_URL` to the final HTTPS origin.

Production rate limiting is shared across instances through Supabase. The in-memory limiter is used only for local development. Paid fans-club tiers are arranged manually with the club; this website does not process payments.

---

## Accessibility & performance notes

- Skip link, visible `:focus-visible` rings on every interactive element, `aria-current`
  on the active nav item, `aria-expanded`/`aria-controls` on the mobile toggle.
- The mobile sheet traps focus, closes on `Escape`, restores focus to the toggle and
  locks body scroll.
- All scroll animation is disabled under `prefers-reduced-motion`; the preloader and
  carousel autoplay also stop.
- Fonts are self-hosted and `display: swap` — no layout shift when Playfair loads.
- The carousel supports drag, arrows, keyboard (← → Home End) and pauses on hover,
  focus and when the tab is hidden.
- Every image goes through `next/image` with explicit `sizes`.

---

## Content accuracy

Career claims, awards and dates are intentionally **not** invented anywhere on the site.
`STATS` contains only verifiable facts (album, EP count, band, region). Add years active,
records sold or awards once they are confirmed — they will render in the homepage proof strip.

The portrait currently in `public/images/prince-udorji-achuka.webp` is 420×430 px. Supplying a
3000 px+ original will measurably sharpen the hero.

---

## Roadmap

- [x] Album launch page with countdown
- [x] Custom 404, sitemap, robots, manifest, JSON-LD
- [x] Booking form + API route
- [x] Crest logo, favicon, social card
- [x] Motion system + drag carousel
- [ ] Real gallery photography
- [ ] Confirmed social handles
- [ ] Tracklist for Nmor Na Kesu
- [ ] Audio preview / video embeds once streaming links exist
