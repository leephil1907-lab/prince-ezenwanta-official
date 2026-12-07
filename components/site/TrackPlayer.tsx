"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import type { Track } from "@/lib/site";
import { CulturalIcon } from "./CulturalIcon";

/**
 * Catalogue with an inline player.
 *
 * Audio is streamed through the platform's own official embed (Audiomack), NOT
 * re-hosted — so the band keeps every stream and every royalty. The iframe is
 * only injected when a track is selected, which keeps the page fast and means
 * no third-party requests until the visitor asks for them.
 */
export function TrackPlayer({ tracks }: { tracks: Track[] }) {
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const reduce = useReducedMotion();

  function toggle(slug: string) {
    setOpenSlug((current) => (current === slug ? null : slug));
  }

  return (
    <div className="tracks">
      {tracks.map((t, i) => {
        const isOpen = openSlug === t.slug;
        return (
          <motion.article
            className="track"
            key={t.slug}
            data-open={isOpen}
            initial={reduce ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-8% 0px" }}
            transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1], delay: i * 0.06 }}
          >
            <div className="track-art">
              <Image
                src={t.cover}
                alt={`${t.title} — cover art`}
                width={600}
                height={600}
                sizes="112px"
                quality={88}
              />
              <span className="track-num mono">{String(i + 1).padStart(2, "0")}</span>
            </div>

            <div className="track-body">
              <div className="track-head">
                <div>
                  <h3 className="track-title">{t.title}</h3>
                  <p className="track-meta">
                    {[t.release, t.year, t.duration, t.note].filter(Boolean).join(" · ")}
                  </p>
                </div>

                <div className="track-actions">
                  {t.embedUrl ? (
                    <button
                      type="button"
                      className="btn btn-solid track-play"
                      onClick={() => toggle(t.slug)}
                      aria-expanded={isOpen}
                      aria-controls={isOpen ? `player-${t.slug}` : undefined}
                    >
                      <PlayPause open={isOpen} />
                      <span>{isOpen ? "Close player" : "Play"}</span>
                    </button>
                  ) : null}
                  {t.audiomackUrl && (
                    <a
                      className="btn track-link"
                      href={t.audiomackUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>Audiomack</span>
                      <Arrow />
                    </a>
                  )}
                  {t.youtubeId && (
                    <a
                      className="btn track-link"
                      href={`https://www.youtube.com/watch?v=${t.youtubeId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>YouTube</span>
                      <Arrow />
                    </a>
                  )}
                  {!t.embedUrl && !t.audiomackUrl && !t.youtubeId && (
                    <span className="track-meta">Audio link pending verification</span>
                  )}
                </div>
              </div>

              <AnimatePresence initial={false}>
                {isOpen && t.embedUrl && (
                  <motion.div
                    className="track-frame"
                    id={`player-${t.slug}`}
                    key="frame"
                    initial={reduce ? false : { height: 0, opacity: 0 }}
                    animate={{ height: 252, opacity: 1 }}
                    exit={reduce ? undefined : { height: 0, opacity: 0 }}
                    transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
                    style={{ overflow: "hidden" }}
                  >
                    <iframe
                      src={t.embedUrl}
                      title={`${t.title} — official Audiomack player`}
                      width="100%"
                      height="252"
                      frameBorder="0"
                      scrolling="no"
                      loading="lazy"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allow="autoplay"
                      allowFullScreen
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}

function PlayPause({ open }: { open: boolean }) {
  return open ? (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <rect x="6" y="5" width="4" height="14" rx="1" />
      <rect x="14" y="5" width="4" height="14" rx="1" />
    </svg>
  ) : (
    <CulturalIcon name="play" size={13} />
  );
}

function Arrow() {
  return <CulturalIcon name="arrow-up-right" size={14} strokeWidth={1.7} />;
}
