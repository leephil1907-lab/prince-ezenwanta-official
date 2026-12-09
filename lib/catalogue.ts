import type { Track } from "@/lib/site";
import raw from "@/lib/catalogue.json";

/**
 * The catalogue
 * -------------
 * Curated releases with individual playable embeds from the band's Audiomack profile.
 *
 * Two rules shape this file:
 *
 *  1. **Only accounts the band controls.** Apple Music, Amazon Music and Deezer
 *     carry the same recordings, but under a distributor's profile that the
 *     artist cannot log into. Linking them would advertise something he does not
 *     own, so they are deliberately absent — here and everywhere on the site.
 *  2. **Every player works.** Each track streams from the band's own Audiomack
 *     upload through Audiomack's official embed, so plays and royalties land on
 *     his profile. Nothing is re-hosted.
 *
 * `displayTitle` is the human name (`Nwakego`); `uploadedAs` is how it sits on
 * Audiomack today (`UDORJI-ACHUKA_NWAKEGO`) — kept so the label can be fixed at
 * source without breaking this data.
 */

export type CatalogueTrack = {
  n: number;
  title: string;
  slug: string;
  release: string;
  year: string;
  durationMs: number;
  /** "17:15" */
  duration: string;
  cover: string;
  /** Song page on the band's own Audiomack. */
  url: string;
  /** Official Audiomack player. */
  embedUrl: string;
};

type RawTrack = {
  n: number;
  title: string;
  slug: string;
  uploadedAs: string;
  durationMs: number;
  songId: string;
  cover: string;
  url: string;
  embed: string;
};

export const ARTIST_LINKS = raw.artist;
export const ALBUM_RELEASE = raw.album;

function clock(ms: number) {
  const total = Math.round(ms / 1000);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}

export const CATALOGUE: CatalogueTrack[] = (raw.tracks as RawTrack[]).map((t) => ({
  n: t.n,
  title: t.title,
  slug: t.slug,
  release: raw.album.title,
  year: "2024",
  durationMs: t.durationMs,
  duration: clock(t.durationMs),
  cover: t.cover,
  url: t.url,
  embedUrl: t.embed,
}));

export const CATALOGUE_SIZE = CATALOGUE.length;

export function findTrack(slug: string) {
  return CATALOGUE.find((t) => t.slug === slug);
}

/** Shape the rest of the site already expects. */
export function asTrackList(tracks: CatalogueTrack[] = CATALOGUE): Track[] {
  return tracks.map((t) => ({
    title: t.title,
    slug: t.slug,
    release: t.release,
    year: t.year,
    duration: t.duration,
    cover: t.cover,
    audiomackUrl: t.url,
    embedUrl: t.embedUrl,
  }));
}

/**
 * Spotify.
 *
 * The artist has filed a claim on a Spotify profile; until that lands there is
 * nothing to link. Set `NEXT_PUBLIC_SPOTIFY_ARTIST_URL` when the claim is
 * approved and the Spotify card switches from "verified link pending" to the
 * official artist embed with no code change.
 */
export const SPOTIFY_ARTIST_URL =
  process.env.NEXT_PUBLIC_SPOTIFY_ARTIST_URL?.trim() || "";
