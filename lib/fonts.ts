/**
 * Type system
 * -----------
 * Playfair Display (display) — high-contrast old-style serif for the name,
 * section headings and pull quotes. Authoritative at hero scale, warm in italic.
 *
 * Inter (sans) — neutral and superbly legible at the small sizes this site
 * leans on: eyebrows, labels, the catalogue and legal text.
 *
 * Both are self-hosted from /public/fonts (latin subset, variable weight) and
 * declared in app/globals.css. There is no third-party font request, no
 * render-blocking import, no layout shift — and production builds never fail
 * because fonts.googleapis.com was briefly unreachable.
 */

export const display = { variable: "--font-display" } as const;
export const sans = { variable: "--font-sans" } as const;

/** Aliases kept so older imports still resolve. */
export const playfair = display;
export const inter = sans;
