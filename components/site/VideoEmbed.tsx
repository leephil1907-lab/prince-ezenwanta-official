"use client";

import Image from "next/image";
import { useState } from "react";

/**
 * Facade YouTube embed — shows the real thumbnail and only loads the YouTube
 * iframe after a click. Saves ~1.2MB of third-party JS on first paint.
 */
export function VideoEmbed({
  id,
  title,
  note,
}: {
  id: string;
  title: string;
  note?: string;
}) {
  const [playing, setPlaying] = useState(false);

  return (
    <figure className="video-card">
      <div className="video-frame">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <button
            type="button"
            className="video-poster"
            onClick={() => setPlaying(true)}
            aria-label={`Play video: ${title}`}
          >
            <Image
              src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
              alt=""
              fill
              sizes="(max-width: 900px) 92vw, 60vw"
              className="video-thumb"
              unoptimized
            />
            <span className="video-play" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5.5v13l11-6.5-11-6.5Z" />
              </svg>
            </span>
          </button>
        )}
      </div>
      <figcaption>
        <b>{title}</b>
        {note && <span>{note}</span>}
      </figcaption>
    </figure>
  );
}
