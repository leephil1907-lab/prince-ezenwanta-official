# Prince Udorji Achuka and De Ezenwata Dance Band of Africa — Official Website

The official website for Prince Udorji Achuka and De Ezenwata Dance Band of Africa — Ukwuani highlife and dance-band heritage from Delta State, Nigeria.

The site includes the band, founder, music catalogue, video, gallery, events, booking, fans club, support and legal pages, plus the Nmor Na Kesu album launch page.

## Stack

- Next.js 16 / React 19 / TypeScript
- Render Starter web service (Frankfurt)
- Render PostgreSQL (Frankfurt; private networking)
- Audiomack official embeds and public artist catalogue
- YouTube click-to-play embeds

## Routes

| Route | Purpose |
|---|---|
| / | Official home and album launch |
| /band | Band profile |
| /founder | Prince Udorji Achuka |
| /music | Audiomack catalogue and track players |
| /videos | Official video catalogue |
| /gallery | Photo gallery |
| /events | Events and booking information |
| /contact | Booking and general enquiry form |
| /nmor-na-kesu | Album launch page |
| /fans-club | Urorji Fans Club |
| /support | Support information |
| /privacy | Privacy policy |
| /terms | Terms of use |
| /disclosure | Funding and disclosure |

## Local development

Use Node.js 22 or newer and PostgreSQL 16 or newer.

```bash
npm install
cp .env.example .env.local
# Set DATABASE_URL to a local PostgreSQL database.
npm run db:migrate
npm run dev
```

The migration runner applies ordered SQL files in `migrations/` once, records them in `schema_migrations`, and uses a PostgreSQL advisory lock to prevent concurrent deploys from applying the same migration.

## Render deployment

The repository includes `render.yaml`. Connect the repository to Render and create a Blueprint from the branch containing this file.

The Blueprint creates a Render Project named **Prince Ezenwanta Official** with a **Production** environment. The database is reachable over Render's private internal network, while its public IP allow-list is empty. It provisions:
- A paid **Starter** Node web service in Frankfurt (0.5 CPU / 512 MB RAM).
- A private **Basic-256mb** PostgreSQL 18 database in Frankfurt with 1 GB initial storage.
- Internal `DATABASE_URL` wiring; no public database IP allow-list entries.
- A pre-deploy migration command, HTTP health check, and 120-second graceful shutdown window.
- Automatic deploys from the configured branch only after GitHub checks pass.

The Starter web plan is always-on and does not idle-suspend like a Free web service. Render can still restart an instance for deployments, maintenance or infrastructure events; the health check and zero-downtime deploy flow reduce user-visible interruptions.

### Required Render configuration

The Blueprint supplies `DATABASE_URL` from the private database and derives `NEXT_PUBLIC_SITE_URL` from Render's assigned external URL. `NODE_ENV`, `NODE_VERSION`, `PGSSLMODE`, and the generated admin credentials are set in the Blueprint.

Before attaching the production domain, set `NEXT_PUBLIC_SITE_URL` to the verified HTTPS origin. The current default is the Render subdomain. Configure `ENQUIRY_WEBHOOK_URL` if management needs an external notification for each saved enquiry; without it, enquiries are stored in PostgreSQL but no email or webhook notification is sent.

### Database and enquiries

The database schema is in `migrations/001_initial.sql`. Render runs `npm run db:migrate` before each deploy. The enquiry API validates payloads, enforces shared PostgreSQL-backed rate limits, stores leads with parameterized SQL, and stores only a SHA-256 hash of the source IP. No Supabase configuration is required.

Render's `/api/health` is a lightweight liveness probe that does not depend on PostgreSQL, preventing a temporary database issue from triggering unnecessary web-instance restarts. `/api/ready` separately checks PostgreSQL connectivity. Render gates deploys on the liveness probe; the pre-deploy migration must succeed before a release can proceed.\n\nThe private `/admin` enquiry inbox is protected by HTTP Basic Authentication in Next.js `proxy.ts`, is not linked from public navigation, and is excluded from robots indexing. Render generates the initial `ADMIN_PASSWORD`; the username is `band-admin`. Read the generated password from the Render service environment and rotate it if access needs to change. The inbox displays the latest 100 submissions; it is read-only.

## Quality checks

GitHub Actions runs:
1. Dependency installation.
2. TypeScript checks.
3. A production Next.js build.
4. PostgreSQL migrations against a disposable CI database.
5. Playwright browser tests for all routes, mobile navigation, horizontal overflow, music/video embeds and both enquiry forms.

Run the same checks locally with:

```bash
npm install
npm run typecheck
npm run build
npm run db:migrate
npm run test:e2e
```

## Music and release data

Music playback is provided by the band's official Audiomack embeds; this site does not re-host audio. The catalogue reader fetches the public Audiomack artist page and falls back to the checked-in track list if the platform is unavailable. Since Audiomack may change its public page markup, verify the catalogue after each major site update.

The Nmor Na Kesu album page is configured for **12 December 2026**. Its countdown changes to an “out now” state after the release timestamp. The tracklist and album-specific streaming links remain intentionally unfilled until the final release metadata and live links are confirmed by management.

## Production items requiring owner confirmation

- Confirm the exact public domain and configure its DNS/custom-domain entry in Render.
- Configure a trusted enquiry notification webhook or a private admin workflow for reviewing saved enquiries.
- Confirm the privacy-policy retention period before accepting public enquiries.
- Supply the final Nmor Na Kesu track titles and verified release links when available.
- Verify the live Boomplay profile, Audiomack artist profile and YouTube channel after deployment.

