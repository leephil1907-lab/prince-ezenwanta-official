# De Eze Ewenwata Dance Band of Africa — Official Website

The official site for **Prince Udorji Achuka** and **De Eze Ewenwata Dance Band of Africa** —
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

Copy `.env.example` to `.env` for local work. Every variable is optional: an
empty `.env` gives a fully working site that logs enquiries instead of emailing
them.

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URL used by metadata, sitemap, robots and OG tags. On Render it is wired from `RENDER_EXTERNAL_URL`. |
| `DATABASE_URL` | Render PostgreSQL connection string. Injected by the blueprint. |
| `PGSSLMODE` | `disable` for Render's private internal connection; `require` for external databases. |
| `SMTP_HOST` / `SMTP_PORT` / `SMTP_SECURE` | Gmail SMTP — `smtp.gmail.com`, `587`, `false`. |
| `SMTP_USER` | The Gmail address that authenticates (`princeudorjiezenwata@gmail.com`). |
| `SMTP_PASS` | A 16-character Google **App Password** — never the account password. |
| `MAIL_TO` | Where enquiry notifications go. Comma-separate for more than one inbox. |
| `MAIL_FROM_NAME` | Display name on the From: line. |
| `ENQUIRY_WEBHOOK_URL` | Optional Slack/webhook notification per enquiry. |

Mail setup, the App Password walkthrough and the honest story about the
verified-sender badge are in [`docs/EMAIL.md`](docs/EMAIL.md).

### Database

The schema lives in `migrations/` and is applied by `npm run db:migrate`, which
Render runs as a pre-deploy step. Two tables:

- `enquiries` — every booking, fans-club and partnership lead. IP addresses are
  stored only as a salted hash.
- `enquiry_rate_limits` — a server-side rate-limit ledger, because an
  in-process Map would reset on every deploy and could not see a second
  instance.

Without `DATABASE_URL` the enquiry endpoint still validates, rate-limits in
memory and logs the lead, so the form works before the database exists.

---

## Deploying to Render

Production runs on **Render** as a single Node web service plus a managed
PostgreSQL instance, both defined in [`render.yaml`](render.yaml). There is no
other deployment target.

### First deploy

1. Push to `main`. The blueprint in `render.yaml` creates the web service and
   the database together.
2. In the Render dashboard, open the service and set the secrets that are not
   generated automatically — see **Mail** below. `ADMIN_PASSWORD` is generated
   by Render; read it from the dashboard before you first sign in to `/admin`.
3. `DATABASE_URL` is wired from the database automatically, and
   `NEXT_PUBLIC_SITE_URL` is taken from `RENDER_EXTERNAL_URL`, so the canonical
   URL and the Open Graph tags resolve correctly without manual setup.
4. Keep the plan on **Starter**: the free tier spins down and would drop the
   health check.

### Pre-deploy

`preDeployCommand: npm run db:migrate` applies `migrations/*.sql` before each
release, so schema changes ship with the code that needs them.

### Mail

Outgoing mail uses Gmail SMTP. Nothing is configured by default — the app boots
fine without it and simply logs enquiries. To turn notifications on, see
[`docs/EMAIL.md`](docs/EMAIL.md). All the variables are declared in `.env.example`.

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

## Catalogue & streaming policy

**Only accounts the artist controls appear on this site.** Apple Music, Amazon
Music and Deezer also carry these recordings, but under a distributor's profile
the artist cannot log into, so they are deliberately absent — linking them would
advertise an account that is not his.

The catalogue lives in `lib/catalogue.json` (14 releases) and is read through
`lib/catalogue.ts`. Each track streams in full from the artist's own Audiomack
upload via Audiomack's official embed, so plays and royalties land on his
profile. Audio is never re-hosted.

Cover art is generated from the founder's portrait by `scripts/make-covers.py`
(`python3 scripts/make-covers.py`), matching the official song-cover series.

### Going live on Spotify

An artist claim is in review. When it is approved, set the profile URL and the
Spotify card on `/music`, `/` and `/music`-linked pages switches from "claim in
review" to the official artist embed — no code change:

```bash
NEXT_PUBLIC_SPOTIFY_ARTIST_URL=https://open.spotify.com/artist/<ARTIST_ID>
```

Leave it unset until the claim is approved; the card then states the truth
instead of linking a profile he does not control.
