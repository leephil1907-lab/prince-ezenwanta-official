"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useMemo, useState } from "react";
import type { Track } from "@/lib/site";
import { CulturalIcon } from "./CulturalIcon";

type Filter = "all" | "playable" | "archive";

export function TrackPlayer({ tracks }: { tracks: Track[] }) {
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const reduce = useReducedMotion();

  const filtered = useMemo(() => {
    const term = query.trim().toLocaleLowerCase();
    return tracks.filter((track) => {
      const playable = Boolean(track.embedUrl || track.audiomackUrl || track.youtubeId);
      const matchesFilter = filter === "all" || (filter === "playable" ? playable : !playable);
      const searchable = [track.title, track.release, track.year, track.genre, ...(track.tags ?? [])]
        .filter(Boolean).join(" ").toLocaleLowerCase();
      return matchesFilter && (!term || searchable.includes(term));
    });
  }, [tracks, query, filter]);

  function toggle(slug: string) {
    setOpenSlug((current) => (current === slug ? null : slug));
  }

  return (
    <div className="catalogue">
      <div className="catalogue-tools">
        <label className="catalogue-search">
          <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
            <circle cx="10.8" cy="10.8" r="6.5" />
            <path d="m16 16 4.5 4.5" strokeLinecap="round" />
          </svg>
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search songs, releases or tags" aria-label="Search music catalogue" />
          {query && <button type="button" onClick={() => setQuery("")} aria-label="Clear search">×</button>}
        </label>
        <div className="catalogue-filters" role="group" aria-label="Filter catalogue">
          {([
            ["all", "All songs"],
            ["playable", "Listen now"],
            ["archive", "Full archive"],
          ] as const).map(([value, label]) => (
            <button type="button" key={value} className="catalogue-filter" data-active={filter === value} onClick={() => setFilter(value)} aria-pressed={filter === value}>
              {label}
            </button>
          ))}
        </div>
      </div>
      <p className="catalogue-count" aria-live="polite">
        Showing {filtered.length} of {tracks.length} catalogue {tracks.length === 1 ? "entry" : "entries"}
      </p>

      {filtered.length ? (
        <div className="tracks">
          {filtered.map((t, i) => {
            const isOpen = openSlug === t.slug;
            const playable = Boolean(t.embedUrl || t.audiomackUrl || t.youtubeId);
            return (
              <motion.article className="track" key={t.slug} data-open={isOpen}
                initial={reduce ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-8% 0px" }}
                transition={{ duration: 0.55, ease: [0.19, 1, 0.22, 1] }}>
                <div className="track-art">
                  {playable ? (
                    <Image src={t.cover} alt={`${t.title} — cover art`} width={600} height={600} sizes="112px" quality={88} />
                  ) : (
                    <div className="track-art-archive" aria-hidden="true">
                      <CulturalIcon name="talking-drum" size={42} strokeWidth={1} />
                    </div>
                  )}
                  <span className="track-num mono">{String(i + 1).padStart(2, "0")}</span>
                </div>

                <div className="track-body">
                  <div className="track-head">
                    <div className="track-copy">
                      <h3 className="track-title">{t.title}</h3>
                      <p className="track-meta">{[t.release, t.year, t.duration, t.note].filter(Boolean).join(" · ")}</p>
                      <span className="catalogue-status" data-playable={playable}>
                        <i aria-hidden="true" />
                        {playable ? "Available to stream" : "Catalogue entry · audio link pending"}
                      </span>
                    </div>
                    <div className="track-actions">
                      {t.embedUrl && (
                        <button type="button" className="btn btn-solid track-play" onClick={() => toggle(t.slug)} aria-expanded={isOpen} aria-controls={isOpen ? `player-${t.slug}` : undefined}>
                          <PlayPause open={isOpen} /><span>{isOpen ? "Close player" : "Play"}</span>
                        </button>
                      )}
                      {t.audiomackUrl && (
                        <a className="btn track-link" href={t.audiomackUrl} target="_blank" rel="noopener noreferrer"><span>Audiomack</span><Arrow /></a>
                      )}
                      {t.youtubeId && (
                        <a className="btn track-link" href={`https://www.youtube.com/watch?v=${t.youtubeId}`} target="_blank" rel="noopener noreferrer"><span>YouTube</span><Arrow /></a>
                      )}
                    </div>
                  </div>

                  <AnimatePresence initial={false}>
                    {isOpen && t.embedUrl && (
                      <motion.div className="track-frame" id={`player-${t.slug}`} key="frame"
                        initial={reduce ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 252, opacity: 1 }}
                        exit={reduce ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
                        style={{ overflow: "hidden" }}>
                        <iframe src={t.embedUrl} title={`${t.title} — official Audiomack player`} width="100%" height="252" frameBorder="0" scrolling="no" loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allow="autoplay" allowFullScreen />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.article>
            );
          })}
        </div>
      ) : (
        <div className="catalogue-empty">
          <CulturalIcon name="talking-drum" size={38} />
          <p>No songs match that search.</p>
          <button type="button" className="btn" onClick={() => { setQuery(""); setFilter("all"); }}>Clear filters</button>
        </div>
      )}
    </div>
  );
}

function PlayPause({ open }: { open: boolean }) {
  return open ? (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" />
    </svg>
  ) : <CulturalIcon name="play" size={13} />;
}

function Arrow() {
  return <CulturalIcon name="arrow-up-right" size={14} strokeWidth={1.7} />;
}
