import { BrandIcon } from "./BrandIcon";
import { SPOTIFY_ARTIST_URL } from "@/lib/catalogue";
import { ALBUM } from "@/lib/site";

/**
 * Spotify.
 *
 * A claim has been filed on the artist's Spotify profile and is awaiting
 * approval, so there is no profile URL to link yet. The card says exactly that
 * rather than linking a distributor's page the artist cannot control.
 *
 * When the claim lands, set `NEXT_PUBLIC_SPOTIFY_ARTIST_URL` and this component
 * renders the official Spotify artist embed instead — no code change, one env
 * var.
 */
export function SpotifyCard({ variant = "full" }: { variant?: "full" | "compact" }) {
  if (SPOTIFY_ARTIST_URL) {
    const artistId = SPOTIFY_ARTIST_URL.split("/artist/")[1]?.split("?")[0] ?? "";
    return (
      <div className="spotify-card" data-state="live">
        <div className="spotify-head">
          <span className="spotify-badge">
            <BrandIcon icon="spotify" size={22} title="Spotify" />
          </span>
          <div>
            <span className="spotify-kicker">Spotify</span>
            <span className="spotify-title">Prince Udorji Achuka</span>
          </div>
          <a
            className="spotify-open"
            href={SPOTIFY_ARTIST_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open in Spotify
          </a>
        </div>
        {artistId ? (
          <iframe
            className="spotify-embed"
            src={`https://open.spotify.com/embed/artist/${artistId}?utm_source=generator&theme=0`}
            title="Prince Udorji Achuka on Spotify"
            width="100%"
            height="352"
            frameBorder="0"
            loading="lazy"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          />
        ) : null}
      </div>
    );
  }

  return (
    <div className="spotify-card" data-state="pending" data-variant={variant}>
      <div className="spotify-head">
        <span className="spotify-badge">
          <BrandIcon icon="spotify" size={22} title="Spotify" />
        </span>
        <div>
          <span className="spotify-kicker">Spotify</span>
          <span className="spotify-title">Prince Udorji Achuka</span>
        </div>
        <span className="spotify-state">
          <i aria-hidden="true" />
          Claim in review
        </span>
      </div>

      <p className="spotify-copy">
        The artist profile has been claimed on Spotify and is awaiting approval. As soon as it is
        verified, the profile and player go live right here — the same one he controls, not a
        distributor&rsquo;s. Until then, everything on this site streams from his own Audiomack.
      </p>

      <div className="spotify-actions">
        <a
          className="btn btn-solid"
          href="https://audiomack.com/ezenwatadancebandofafrica"
          target="_blank"
          rel="noopener noreferrer"
        >
          <BrandIcon icon="audiomack" size={14} />
          <span>Listen on Audiomack</span>
        </a>
        <a className="btn" href="/nmor-na-kesu">
          <span>{ALBUM.title} · {ALBUM.releaseDateLabel}</span>
        </a>
      </div>
    </div>
  );
}
