"use client";

import { useState } from "react";
import { BrandIcon } from "./BrandIcon";
import { ALBUM_RELEASE } from "@/lib/catalogue";

/**
 * The whole album, in one click.
 *
 * Uses Audiomack's official album embed, so the album plays top to bottom from
 * the band's own profile. Mounted only when asked for, so the page makes no
 * third-party requests until a visitor presses play.
 */
export function AlbumPlayer() {
  const [open, setOpen] = useState(false);

  return (
    <div className="album-player">
      <div className="album-player-bar">
        <span className="album-player-badge">
          <BrandIcon icon="audiomack" size={18} title="Audiomack" />
        </span>
        <div className="album-player-meta">
          <b>{ALBUM_RELEASE.title}</b>
          <small>
            {ALBUM_RELEASE.tracks} tracks · full album · plays from the artist&rsquo;s own Audiomack
          </small>
        </div>
        <div className="album-player-actions">
          <button
            type="button"
            className="btn btn-solid"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="album-embed"
          >
            {open ? "Close player" : "Play the album"}
          </button>
          <a
            className="btn"
            href={ALBUM_RELEASE.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Audiomack</span>
          </a>
        </div>
      </div>

      {open ? (
        <div className="album-player-frame" id="album-embed">
          <iframe
            src={ALBUM_RELEASE.embed}
            title={`${ALBUM_RELEASE.title} — full album on Audiomack`}
            width="100%"
            height="600"
            frameBorder="0"
            scrolling="no"
            loading="lazy"
            allow="autoplay"
          />
        </div>
      ) : null}
    </div>
  );
}
