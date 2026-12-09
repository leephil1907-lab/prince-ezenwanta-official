"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { GALLERY } from "@/lib/gallery";

/**
 * Archive gallery with a lightbox.
 *
 * Grid thumbnails are 640px squares; the lightbox pulls the 1600px frame only
 * when it is opened, so the page's initial weight stays small.
 *
 * Keyboard: ← → to move, Esc to close, Home/End to jump. Focus returns to the
 * thumbnail that opened the viewer.
 */
export function GalleryGrid() {
  const [open, setOpen] = useState<number | null>(null);
  const [loaded, setLoaded] = useState<number | null>(null);
  const lastFocus = useRef<HTMLButtonElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);

  const close = useCallback(() => {
    setOpen(null);
    lastFocus.current?.focus();
  }, []);

  const step = useCallback(
    (dir: number) => setOpen((i) => (i === null ? null : (i + dir + GALLERY.length) % GALLERY.length)),
    []
  );

  useEffect(() => {
    if (open === null) {
      document.body.removeAttribute("data-locked");
      return;
    }
    document.body.setAttribute("data-locked", "true");
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
      else if (e.key === "Home") setOpen(0);
      else if (e.key === "End") setOpen(GALLERY.length - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.removeAttribute("data-locked");
    };
  }, [open, close, step]);

  const item = open === null ? null : GALLERY[open];

  return (
    <>
      <div className="archive-grid">
        {GALLERY.map((img, i) => (
          <motion.button
            key={img.slug}
            type="button"
            className="archive-tile"
            onClick={(e) => {
              lastFocus.current = e.currentTarget;
              setLoaded(null);
              setOpen(i);
            }}
            aria-label={`Open ${img.title}`}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-8%" }}
            transition={{ duration: 0.55, delay: (i % 3) * 0.06, ease: [0.22, 1, 0.36, 1] }}
          >
            {/*
              The frame keeps the photograph's own proportions, so nothing is
              cropped and nothing can spill over a neighbour. `aspect-ratio`
              with the real width/height means the box is reserved before the
              file arrives — no reflow, no overlap while loading.
            */}
            <span
              className="archive-tile-art"
              data-orientation={img.orientation}
              style={{
                aspectRatio: `${img.width} / ${img.height}`,
                backgroundImage: `url(${img.lqip})`,
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img.thumb}
                srcSet={`${img.thumb} 640w, ${img.mid} 1000w`}
                sizes="(max-width: 560px) 92vw, (max-width: 900px) 46vw, 31vw"
                alt={`${img.title} — ${img.caption}`}
                width={img.width}
                height={img.height}
                loading="lazy"
                decoding="async"
              />
            </span>
            <span className="archive-tile-copy">
              <b>{img.title}</b>
              <small>{img.caption}</small>
            </span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {item && (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`${item.title} — image ${(open ?? 0) + 1} of ${GALLERY.length}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) close();
            }}
          >
            <div className="lightbox-bar">
              <span className="lightbox-count">
                {(open ?? 0) + 1} / {GALLERY.length}
              </span>
              <button
                ref={closeRef}
                type="button"
                className="lightbox-close"
                onClick={close}
                aria-label="Close gallery"
              >
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <motion.figure
              className="lightbox-stage"
              key={item.slug}
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.src}
                alt={`${item.title} — ${item.caption}`}
                width={item.width}
                height={item.height}
                onLoad={() => setLoaded(open)}
                className={loaded === open ? "is-loaded" : ""}
                style={{ backgroundImage: `url(${item.lqip})` }}
              />
              <figcaption>
                <b>{item.title}</b>
                <span>{item.caption}</span>
              </figcaption>
            </motion.figure>

            <button type="button" className="lightbox-arrow is-prev" onClick={() => step(-1)} aria-label="Previous photograph">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M15 5 8 12l7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button type="button" className="lightbox-arrow is-next" onClick={() => step(1)} aria-label="Next photograph">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
