import { Fraunces, Sora } from "next/font/google";

/**
 * Type system
 * -----------
 * Fraunces (display) — a variable old-style serif with real warmth and flared
 * terminals. Used for the name, section headings and pull quotes; its optical
 * sizing keeps the big headlines from looking mechanical, and the italic is the
 * accent voice used across the site.
 *
 * Sora (sans) — geometric, slightly wide, excellent at the small sizes this site
 * leans on for eyebrows, labels, the catalogue and legal text. It reads modern
 * beside Fraunces without competing with it.
 *
 * Both are self-hosted by next/font: no render-blocking import, no third-party
 * DNS lookup, no layout shift. Only the latin subset is downloaded.
 */

export const display = Fraunces({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
  adjustFontFallback: true,
  fallback: ["Georgia", "Times New Roman", "serif"],
});

export const sans = Sora({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
  adjustFontFallback: true,
  fallback: ["system-ui", "Segoe UI", "Helvetica", "Arial", "sans-serif"],
});

/** Kept as named aliases so existing imports keep working. */
export const playfair = display;
export const inter = sans;
