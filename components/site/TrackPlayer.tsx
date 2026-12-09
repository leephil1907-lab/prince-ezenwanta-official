"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import type { CatalogueTrack } from "@/lib/catalogue";
import { BrandIcon } from "./BrandIcon";
import { CulturalIcon } from "./CulturalIcon";
import { openMiniPlayer } from "./MiniPlayer";

/**
 * The catalogue player.
 *
 * Every track plays in full, from the band's own Audiomack upload, inside
 * Audiomack's official player — so the stream and the royalty land on his
 * profile rather than on a distributor's. One player opens at a time; the iframe
 * is only mounted when asked for, so the page stays light and makes no
 * third-party requests until a visitor chooses to listen.
 */
export function TrackPlayer({
  tracks,
  albumEmbed,
}: {
  tracks: CatalogueTrack[];
  albumEmbed?: string;
}) {
  const [open, setOpen] = useState<string | null>(null);
  const reduce = useReducedMotion();

  return (
    <div className="tracks">
      {tracks.map((t, i) => {
        const isOpen = open === t.slug;
        return (
          <motion.article
            className="track"
            key={t.slug}
            data-open={isOpen}
            initial={reduce ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-8% 0px" }}
            transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1], delay: Math.min(i, 8) * 0.05 }}
          >
            <div className="track-art">
              <Image
                src={t.cover}
                alt={`${t.title} — official cover art`}
                width={600}
                height={600}
                sizes="112px"
                quality={88}
              />
              <span className="track-num mono">{String(t.n).padStart(2, "0")}</span>
            </div>

            <div className="track-body">
              <div className="track-head">
                <div className="track-titles">
                  <h3 className="track-title">{t.title}</h3>
                  <p className="track-meta">
                    <span>{t.release}</span>
                    <Dot />
                    <span>{t.year}</span>
                    <Dot />
                    <span className="mono">{t.duration}</span>
                  </p>
                </div>

                <div className="track-actions">
                  <button
                    type="button"
                    className="btn btn-solid track-play"
                    onClick={() => {
                      const next = isOpen ? null : t.slug;
                      setOpen(next);
                      if (next) {
                        openMiniPlayer({
                          title: t.title,
                          cover: t.cover,
                          embedUrl: t.embedUrl,
                          duration: t.duration,
                        });
                      }
                    }}
                    aria-expanded={isOpen}
                    aria-controls={`player-${t.slug}`}
                  >
                    <BrandIcon icon="audiomack" size={13} />
                    <span>{isOpen ? "Close" : "Play"}</span>
                  </button>
                  <a
                    className="btn track-link"
                    href={t.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${t.title} on Audiomack`}
                  >
                    <span>Open</span>
                    <CulturalIcon name="arrow-up-right" size={13} strokeWidth={1.7} />
                  </a>
                </div>
              </div>

              <AnimatePresence initial={false}>
                {isOpen ? (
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
                      allow="autoplay"
                    />
                  </motion.div>
                ) : null}
              </AnimatePresence>

              {albumEmbed && i === tracks.length - 1 ? (
                <p className="track-note">
                  Prefer to let it run? Play the whole{" "}
                  <a href={albumEmbed.replace("/embed/", "/")} target="_blank" rel="noopener noreferrer">
                    album on Audiomack
                  </a>
                  .
                </p>
              ) : null}
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}

function Dot() {
  return (
    <span className="track-dot" aria-hidden="true">
      ·
    </span>
  );
}
