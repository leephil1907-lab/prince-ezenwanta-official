/**
 * Audiomack catalogue sync.
 *
 * The band's Audiomack artist page embeds its full song list in the public page
 * payload. Reading that page (not a private API) means the website catalogue
 * updates itself: post a song on Audiomack and it appears here — no rebuild, no
 * re-upload, no audio re-hosted. Streams still come from Audiomack's own player,
 * so every play and royalty stays with the band.
 *
 * If the page is unreachable at build/ISR time the hand-checked TRACKS list in
 * `lib/site.ts` is used instead, so the site can never render an empty catalogue.
 */

import { cache } from "react";
import { TRACKS, type Track } from "@/lib/site";

export const AUDIOMACK_ARTIST = "ezenwatadancebandofafrica";
const PAGE_URL = `https://audiomack.com/${AUDIOMACK_ARTIST}`;
const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36";

export type CatalogueTrack = Track & {
  id?: string;
  tags?: string[];
  streamCount?: string;
  source: "audiomack" | "fallback";
};

type RawSong = {
  id: string;
  title: string;
  slug: string;
  cover: string;
  duration?: number;
  released?: number;
  genre?: string;
  tags?: string;
};

/** 986 → "16:26" */
function clock(seconds?: number) {
  if (!seconds || seconds < 0) return undefined;
  const m = Math.floor(seconds / 60);
  const s = Math.round(seconds % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

/** Audiomack escapes payload text once or twice depending on the shell. */
function decode(value: string) {
  return value
    .replace(/\\u([0-9a-fA-F]{4})/g, (_, hex) => String.fromCharCode(parseInt(hex, 16)))
    .replace(/\\n/g, " ")
    .replace(/\\"/g, '"')
    .trim();
}

/**
 * Pull song objects out of the server-rendered artist page.
 * Deliberately tolerant: it anchors on the fields we need rather than parsing
 * the whole React flight payload.
 */
export function parseArtistPage(html: string): RawSong[] {
  // Collapse the flight-payload escapes so field names appear normally.
  const flat = html.replace(/\\u0026/g, "&").replace(/\\u003e/g, ">").replace(/\\/g, "");

  const pattern =
    /"id":"(\d{6,})","title":"([^"]*)","image":"([^"]*)","artistName":"([^"]*)"[\s\S]{0,1600}?"urlSlug":"([^"]*)"([\s\S]{0,1600})/g;

  const found: RawSong[] = [];
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(flat))) {
    const [, id, title, image, artist, slug, tail] = match;
    // Only the band's own uploads, and only real song rows.
    if (!/ezenwata/i.test(artist)) continue;

    const num = (key: string) => {
      const m = tail.match(new RegExp(`"${key}":(-?\\d+)`));
      return m ? Number(m[1]) : undefined;
    };
    const str = (key: string) => {
      const m = tail.match(new RegExp(`"${key}":"([^"]*)"`));
      return m ? decode(m[1]) : undefined;
    };

    found.push({
      id,
      title: decode(title),
      slug,
      cover: decode(image),
      duration: num("duration"),
      released: num("originalReleaseDate") ?? num("uploadedAt"),
      genre: str("genre"),
      tags: str("displayTags"),
    });
  }

  return [...new Map(found.map((song) => [song.id, song])).values()];
}

function toTrack(song: RawSong): CatalogueTrack {
  const date = song.released ? new Date(song.released * 1000) : undefined;
  const release = date
    ? date.toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" })
    : "Audiomack";

  return {
    id: song.id,
    slug: song.slug,
    title: song.title,
    release,
    year: date ? String(date.getUTCFullYear()) : "",
    duration: clock(song.duration),
    cover: `${song.cover.split("?")[0]}?width=600`,
    audiomackUrl: `https://audiomack.com/${AUDIOMACK_ARTIST}/song/${song.slug}`,
    embedUrl: `https://audiomack.com/embed/song/${AUDIOMACK_ARTIST}/${song.slug}`,
    genre: song.genre,
    tags: song.tags?.split(",").map((t) => t.trim()).filter(Boolean),
    source: "audiomack",
  };
}

/**
 * Live catalogue. Cached per request via React `cache`, and revalidated every
 * 30 minutes by the pages that use it — so a new upload shows up within half an
 * hour without a deploy.
 */
export const getCatalogue = cache(async (): Promise<CatalogueTrack[]> => {
  // During `next build` the catalogue comes from the checked list; the live
  // read happens at request time (ISR), so a slow platform can never stall a
  // release build.
  if (process.env.NEXT_PHASE === "phase-production-build") {
    return TRACKS.map((track) => ({ ...track, source: "fallback" as const }));
  }

  try {
    const res = await fetch(PAGE_URL, {
      headers: { "user-agent": UA, accept: "text/html" },
      // Never let a slow platform hold up a page render.
      signal: AbortSignal.timeout(6000),
      next: { revalidate: 1800, tags: ["audiomack"] },
    });
    if (!res.ok) throw new Error(`Audiomack responded ${res.status}`);

    const songs = parseArtistPage(await res.text());
    if (!songs.length) throw new Error("No songs found in Audiomack payload");

    const liveTracks = songs
      .sort((a, b) => (b.released ?? 0) - (a.released ?? 0))
      .map((song) => ({
        ...toTrack(song),
        // Keep the hand-written editorial note where we have one.
        note: TRACKS.find((t) => t.slug === song.slug)?.note,
      }));

    // Keep curated catalogue titles visible even when a track has no confirmed
    // Audiomack upload yet. Live platform records take precedence by slug.
    const liveSlugs = new Set(liveTracks.map((track) => track.slug));
    const curatedOnly = TRACKS
      .filter((track) => !liveSlugs.has(track.slug))
      .map((track) => ({ ...track, source: "fallback" as const }));

    return [...liveTracks, ...curatedOnly];
  } catch (error) {
    console.warn("[audiomack] falling back to the checked catalogue:", (error as Error).message);
    return TRACKS.map((track) => ({ ...track, source: "fallback" as const }));
  }
});

export async function getLatestTrack(): Promise<CatalogueTrack | undefined> {
  const [latest] = await getCatalogue();
  return latest;
}
