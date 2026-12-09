"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { BrandIcon } from "./BrandIcon";

/**
 * Sticky mini player.
 *
 * When a visitor opens a track anywhere on the site, this bar takes over the
 * bottom of the screen so the music stays with them as they browse — the album
 * keeps playing while they read the founder's story or check tour dates.
 *
 * It renders the same official Audiomack embed, docked and compact. Dismissing
 * it stops playback; navigating to a new page leaves the site's normal flow
 * alone.
 */
const EVT = "ewenwata:miniplayer";

export type MiniTrack = { title: string; cover: string; embedUrl: string; duration: string };

export function MiniPlayer() {
  const [track, setTrack] = useState<MiniTrack | null>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    function onOpen(e: Event) {
      const detail = (e as CustomEvent<MiniTrack>).detail;
      setTrack(detail ?? null);
    }
    window.addEventListener(EVT, onOpen as EventListener);
    return () => window.removeEventListener(EVT, onOpen as EventListener);
  }, []);

  // Escape closes the dock.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setTrack(null);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <AnimatePresence>
      {track ? (
        <motion.div
          className="mini-player"
          initial={reduce ? false : { y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={reduce ? undefined : { y: 90, opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.19, 1, 0.22, 1] }}
          role="region"
          aria-label="Now playing"
        >
          <div className="mini-player-inner">
            <div className="mini-player-art">
              <Image src={track.cover} alt="" width={96} height={96} sizes="48px" />
            </div>
            <div className="mini-player-meta">
              <b>{track.title}</b>
              <small>
                <BrandIcon icon="audiomack" size={11} /> Audiomack · full song
              </small>
            </div>

            <div className="mini-player-frame">
              <iframe
                src={track.embedUrl}
                title={`${track.title} — Audiomack player`}
                width="100%"
                height="200"
                frameBorder="0"
                scrolling="no"
                allow="autoplay"
              />
            </div>

            <button
              type="button"
              className="mini-player-close"
              onClick={() => setTrack(null)}
              aria-label="Close player"
            >
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="m6 6 12 12M18 6 6 18" />
              </svg>
            </button>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

/** Fire from any client component to dock a track. */
export function openMiniPlayer(track: MiniTrack) {
  window.dispatchEvent(new CustomEvent<MiniTrack>(EVT, { detail: track }));
}
