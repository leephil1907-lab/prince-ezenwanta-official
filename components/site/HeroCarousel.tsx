"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { HERO_SLIDES } from "@/lib/carousel";

/**
 * Cinematic hero carousel.
 *
 * - crossfade between slides with a slow Ken Burns push on the active frame
 * - no play/pause chrome (autoplay is automatic); it *does* honour
 *   prefers-reduced-motion, tab visibility and off-screen state, as required
 *   for accessibility
 * - arrows + progress indicators, keyboard (← → Home End), touch swipe
 * - portrait sources are served to phones so faces are never cropped
 * - slides after the first load lazily
 */

const INTERVAL = 7000;

export function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const reduce = useReducedMotion();
  const wrapRef = useRef<HTMLDivElement>(null);
  const count = HERO_SLIDES.length;

  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ["start start", "end start"],
  });
  const drift = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  const go = useCallback(
    (dir: number) => setIndex((i) => (i + dir + count) % count),
    [count]
  );
  const goTo = useCallback((i: number) => setIndex(((i % count) + count) % count), [count]);

  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), 120);
    return () => window.clearTimeout(t);
  }, []);

  // Only the first frame needs to paint before the hero is considered ready.
  useEffect(() => {
    const onVis = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), {
      threshold: 0.05,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduce || paused || !inView || count < 2) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % count), INTERVAL);
    return () => window.clearInterval(id);
  }, [reduce, paused, inView, count]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(-1);
    } else if (e.key === "Home") {
      e.preventDefault();
      goTo(0);
    } else if (e.key === "End") {
      e.preventDefault();
      goTo(count - 1);
    }
  };

  const active = HERO_SLIDES[index];

  /* Only the neighbours are mounted. Six full-bleed photographs decoded at
     once is ~100 MB of bitmaps on a phone; three is the crossfade's minimum. */
  const near = useMemo(() => {
    const keep = new Set<number>();
    for (const d of [-1, 0, 1]) keep.add((index + d + count) % count);
    return keep;
  }, [index, count]);

  return (
    <div
      ref={wrapRef}
      className={`hero-carousel${ready ? " is-ready" : ""}`}
      data-slide-kind={active.poster ? "poster" : "photo"}
      role="region"
      aria-roledescription="carousel"
      aria-label="Prince Udorji Achuka — live photography"
      tabIndex={0}
      onKeyDown={onKeyDown}
      onTouchStart={(e) => {
        swiped.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - swiped.current;
        if (dx < -48) go(1);
        else if (dx > 48) go(-1);
      }}
    >
      {/* ------------------------------------------------------------- frames */}
      <div className="hero-carousel-track" aria-live="off">
        {HERO_SLIDES.map((slide, i) => {
          if (!near.has(i)) return null;
          const isActive = i === index;
          return (
            <motion.figure
              key={slide.slug}
              className="hero-carousel-frame"
              aria-hidden={!isActive}
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}: ${slide.title}`}
              initial={false}
              animate={{
                opacity: isActive ? 1 : 0,
                scale: isActive ? 1 : 1.06,
                zIndex: isActive ? 2 : 1,
              }}
              transition={{ duration: 0.9, ease: [0.33, 1, 0.68, 1] }}
              style={{ pointerEvents: isActive ? "auto" : "none" }}
            >
              {/* Ken Burns: slow push while the slide is on screen */}
              <motion.div
                className="hero-carousel-zoom"
                animate={
                  slide.poster
                    ? { scale: 1, x: "0%" }
                    : isActive && !reduce && inView
                      ? { scale: [1.02, 1.12], x: ["0%", "-1.2%"] }
                      : { scale: 1.02, x: "0%" }
                }
                transition={
                  slide.poster
                    ? { duration: 0 }
                    : isActive && !reduce && inView
                      ? { duration: 11, ease: "linear", repeat: 0 }
                      : { duration: 0.6 }
                }
              >
                <picture>
                  <source media="(min-width: 1500px)" srcSet={slide.wide} />
                  <source media="(min-width: 901px)" srcSet={slide.wideSm} />
                  <img
                    src={slide.tall}
                    alt={`${slide.title} — ${slide.caption}`}
                    width={slide.width}
                    height={slide.height}
                    loading={i === 0 ? "eager" : "lazy"}
                    decoding={i === 0 ? "sync" : "async"}
                    fetchPriority={i === 0 ? "high" : "low"}
                    className="hero-carousel-img"
                    style={{
                      objectPosition: slide.objectPosition,
                      objectFit: slide.poster ? "contain" : "cover",
                    }}
                  />
                </picture>
              </motion.div>
            </motion.figure>
          );
        })}
      </div>

      <div className="hero-carousel-grade" aria-hidden="true" />
      <div className="hero-carousel-grain" aria-hidden="true" />

      {/* ------------------------------------------------------------- copy */}
      <motion.div className="hero-carousel-body" style={{ opacity: fade, y: drift }}>
        <div className="shell">
          {/* An announcement card carries its own headline and contact details,
              so the site name, role line and photo caption retire for it. */}
          {!active.poster && (
            <>
            <p className="hero-kicker">
              <span className="hero-kicker-dot" aria-hidden="true" />
              The official website
            </p>

            <h1 className="hero-name">
              <span className="hero-name-first">Prince Udorji</span>
              <span className="hero-name-last">Achuka</span>
            </h1>

            <p className="hero-role">
              The Legendary Voice Behind <em>De Ezenwata Dance Band of Africa</em>
            </p>

            <motion.div
              key={active.slug}
              className="hero-slide-caption"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <b>{active.title}</b>
              <span>{active.caption}</span>
            </motion.div>

            </>
          )}

          {/* On an announcement slide the primary action follows the slide
              rather than always pointing at the album page. */}
          <div className="hero-carousel-actions">
            {active.href ? (
              <a
                className="btn btn-solid"
                href={active.href}
                {...(active.href.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                {active.slug === "hero-audiomack" ? "Open the profile" : "Explore the album"}
              </a>
            ) : (
              <a className="btn btn-solid" href="/nmor-na-kesu">
                Explore the album
              </a>
            )}
            <a className="btn" href="/contact">
              Book the band
            </a>
          </div>
        </div>
      </motion.div>

      {/* ---------------------------------------------------------- controls */}
      {count > 1 && (
        <>
          <button
            type="button"
            className="hero-carousel-arrow is-prev"
            onClick={() => go(-1)}
            aria-label="Previous slide"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M15 5 8 12l7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            className="hero-carousel-arrow is-next"
            onClick={() => go(1)}
            aria-label="Next slide"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <div className="hero-carousel-dots" role="tablist" aria-label="Choose a slide">
            {HERO_SLIDES.map((s, i) => (
              <button
                key={s.slug}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={s.title}
                className="hero-carousel-dot"
                data-active={i === index}
                onClick={() => goTo(i)}
              >
                <span className="hero-carousel-dot-fill" />
              </button>
            ))}
          </div>
        </>
      )}

      <p className="sr-only" aria-live="polite">
        {`Slide ${index + 1} of ${count}: ${active.title}`}
      </p>
    </div>
  );
}

// touch start x, kept outside state so swipes don't re-render the tree
const swiped = { current: 0 };
