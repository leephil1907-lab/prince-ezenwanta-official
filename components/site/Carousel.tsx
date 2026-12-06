"use client";

import Image from "next/image";
import { motion, useInView, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

export type Slide = {
  src: string;
  alt: string;
  title?: string;
  caption?: string;
  /** object-position for portrait crops, e.g. "center 30%" */
  focus?: string;
};

type CarouselProps = {
  slides: Slide[];
  /** ms between slides; 0 disables autoplay */
  interval?: number;
  className?: string;
  aspect?: string;
  sizes?: string;
  priority?: boolean;
  /** show thumbnail rail */
  thumbs?: boolean;
};

/**
 * A hand-built carousel — no extra dependency:
 *  drag / swipe to change slide (Motion drag with velocity + offset threshold)
 *  ← → arrow keys, Home / End, autoplay that pauses on hover, on focus,
 *  when the tab is hidden, or when the user prefers reduced motion
 *  points + thumbnails, label announced via aria-live
 */
export function Carousel({
  slides,
  interval = 5200,
  className = "",
  aspect = "4 / 5",
  sizes = "(max-width: 760px) 92vw, 44vw",
  priority = false,
  thumbs = true,
}: CarouselProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [dragDir, setDragDir] = useState(0);
  const wrapRef = useRef<HTMLDivElement>(null);
  const inView = useInView(wrapRef, { margin: "-10% 0px" });
  const reduce = useReducedMotion();
  const count = slides.length;

  const go = useCallback(
    (dir: number) => {
      setDragDir(dir);
      setIndex((i) => (i + dir + count) % count);
    },
    [count]
  );

  const goTo = useCallback((i: number) => {
    setIndex(((i % count) + count) % count);
  }, [count]);

  // autoplay
  useEffect(() => {
    if (reduce || !interval || paused || !inView || count < 2) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % count), interval);
    return () => window.clearInterval(id);
  }, [reduce, interval, paused, inView, count]);

  // pause while the tab is hidden
  useEffect(() => {
    const onVis = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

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

  const active = slides[index];

  return (
    <div
      ref={wrapRef}
      className={`carousel ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div
        className="carousel-stage"
        style={{ aspectRatio: aspect }}
        role="region"
        aria-roledescription="carousel"
        aria-label="Image gallery"
        tabIndex={0}
        onKeyDown={onKeyDown}
      >
        <motion.div
          className="carousel-track"
          drag={count > 1 ? "x" : false}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.14}
          dragMomentum={false}
          onDragEnd={(_, info) => {
            if (info.offset.x < -70 || info.velocity.x < -320) go(1);
            else if (info.offset.x > 70 || info.velocity.x > 320) go(-1);
          }}
        >
          {slides.map((slide, i) => {
            const isActive = i === index;
            return (
              <motion.figure
                key={slide.src + i}
                className="carousel-slide"
                aria-hidden={!isActive}
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${count}`}
                animate={{
                  opacity: isActive ? 1 : 0,
                  scale: isActive ? 1 : 1.04,
                  zIndex: isActive ? 2 : 1,
                }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                style={{ pointerEvents: isActive ? "auto" : "none" }}
              >
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  sizes={sizes}
                  priority={priority && i === 0}
                  loading={priority && i === 0 ? undefined : "lazy"}
                  style={{ objectFit: "cover", objectPosition: slide.focus ?? "center" }}
                />
                {(slide.title || slide.caption) && (
                  <figcaption className="carousel-caption">
                    {slide.title && <b>{slide.title}</b>}
                    {slide.caption && <span>{slide.caption}</span>}
                  </figcaption>
                )}
              </motion.figure>
            );
          })}
        </motion.div>

        <div className="carousel-veil" aria-hidden="true" />

        {count > 1 && (
          <>
            <button
              type="button"
              className="carousel-arrow is-prev"
              onClick={() => go(-1)}
              aria-label="Previous image"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M15 5 8 12l7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              type="button"
              className="carousel-arrow is-next"
              onClick={() => go(1)}
              aria-label="Next image"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <div className="carousel-dots" role="tablist" aria-label="Choose image">
              {slides.map((s, i) => (
                <button
                  key={s.src + i}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Image ${i + 1}`}
                  className="carousel-dot"
                  data-active={i === index}
                  onClick={() => goTo(i)}
                >
                  <span />
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      <p className="sr-only" aria-live="polite">
        {active ? `Showing image ${index + 1} of ${count}: ${active.alt}` : ""}
      </p>

      {thumbs && count > 1 && (
        <div className="carousel-thumbs">
          {slides.map((s, i) => (
            <button
              key={"t" + s.src + i}
              type="button"
              className="carousel-thumb"
              data-active={i === index}
              onClick={() => goTo(i)}
              aria-label={`Show ${s.title ?? s.alt}`}
            >
              <Image src={s.src} alt="" fill sizes="120px" style={{ objectFit: "cover", objectPosition: s.focus ?? "center" }} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
