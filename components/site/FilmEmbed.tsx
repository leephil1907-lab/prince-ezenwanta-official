"use client";

import { useRef, useState } from "react";

/**
 * A self-hosted film.
 *
 * Native <video> rather than an embedded player: the file lives on this site,
 * so nothing is fetched from a third party, no cookies are set from a video
 * host, and the CSP needs no extra frame-src. The poster is a real frame from
 * the session, so the block never appears as a black rectangle.
 *
 * The controls are the browser's own. A custom chrome would have to
 * re-implement captions, volume and fullscreen for every platform — the native
 * set already handles keyboard, screen readers and iOS Safari correctly.
 */
export function FilmEmbed({
  src,
  poster,
  title,
  caption,
  note,
  duration,
  width,
  height,
}: {
  src: string;
  poster: string;
  title: string;
  caption: string;
  note: string;
  duration: string;
  width: number;
  height: number;
}) {
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);

  return (
    <figure className="film">
      <div className="film-stage" style={{ aspectRatio: `${width} / ${height}` }}>
        <video
          ref={ref}
          className="film-video"
          poster={poster}
          preload="none"
          playsInline
          controls={started}
          width={width}
          height={height}
          onPlay={() => setStarted(true)}
        >
          <source src={src} type="video/mp4" />
          {/*
            Older browsers that cannot decode MP4 fall back to a download
            rather than an empty frame.
          */}
          <a href={src} download>
            Download the video
          </a>
        </video>

        {!started && (
          <button
            type="button"
            className="film-play"
            onClick={() => {
              setStarted(true);
              void ref.current?.play();
            }}
            aria-label={`Play ${title}`}
          >
            <span className="film-play-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor">
                <path d="M8 5.5v13l11-6.5z" />
              </svg>
            </span>
            <span className="film-play-label">
              <b>{title}</b>
              <small>
                {duration} · {note}
              </small>
            </span>
          </button>
        )}
      </div>

      <figcaption className="film-caption">
        <b>{title}</b>
        <span>{caption}</span>
      </figcaption>
    </figure>
  );
}
