/**
 * Audiomack / catalogue access layer.
 *
 * This used to scrape the Audiomack artist page at request time. That was the
 * source of the badly-named catalogue entries — Audiomack stores the band's
 * uploads with raw filenames (`UDORJI-ACHUKA_NWAKEGO`), so the site ended up
 * advertising titles nobody types into a search box.
 *
 * The catalogue is now curated in `lib/catalogue.json` from the releases on the
 * band's own Audiomack profile, with the official Audiomack player on every
 * track. Nothing is scraped, nothing is re-hosted, and every link resolves to an
 * account the artist controls.
 *
 * The function names are kept so pages keep their shapes.
 */

import { cache } from "react";
import { CATALOGUE, type CatalogueTrack } from "@/lib/catalogue";

export { ARTIST_LINKS, ALBUM_RELEASE } from "@/lib/catalogue";

export type { CatalogueTrack };

/** The full catalogue, in release order. */
export const getCatalogue = cache(async (): Promise<CatalogueTrack[]> => CATALOGUE);

export async function getLatestTrack(): Promise<CatalogueTrack | undefined> {
  const [latest] = await getCatalogue();
  return latest;
}
