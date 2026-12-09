"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ALBUM, SITE, SOCIALS, STREAMING } from "@/lib/site";
import { BrandIcon } from "./BrandIcon";
import type { IconKey } from "@/lib/site";

const AUDIOMACK =
  STREAMING.find((s) => s.icon === "audiomack")?.href ??
  "https://audiomack.com/ezenwatadancebandofafrica";

const CHANNELS = {
  audiomack: AUDIOMACK,
  youtube: SOCIALS.find((s) => s.icon === "youtube")?.href ?? "https://youtube.com/@ezenwantabandofafrica",
  tiktok: SOCIALS.find((s) => s.icon === "tiktok")?.href ?? "https://www.tiktok.com/@de_ezenwatabandofafrica",
};

/**
 * The announcement ribbon.
 *
 * Two things happen here, and both have to read as official rather than as an
 * advert: the release notice for *Nmor Na Kesu* (12 December 2026, streaming on
 * Audiomack), and a standing invitation to follow the band there and on
 * YouTube and TikTok.
 *
 * Implementation notes:
 *  - The message list is duplicated once and translated by -50%, so the loop is
 *    seamless and there is no jump at the wrap point.
 *  - Motion is a CSS animation, not a JS ticker: it costs nothing per frame and
 *    stops entirely on hover or keyboard focus, so a visitor can actually read
 *    it and click a link.
 *  - With `prefers-reduced-motion` the ribbon becomes a single static line with
 *    the same links, rather than an animation that has been paused off screen.
 */
export function AnnouncementBar() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [paused, setPaused] = useState(false);
  const barRef = useRef<HTMLDivElement | null>(null);

  // Publish the ribbon's height so the layout can offset itself without
  // hard-coding a pixel value that breaks when the copy wraps on a phone.
  useEffect(() => {
    const el = barRef.current;
    if (!el) return;
    if (hidden) {
      document.documentElement.style.setProperty("--notice-h", "0px");
      return;
    }
    const publish = () =>
      document.documentElement.style.setProperty("--notice-h", `${el.offsetHeight}px`);
    publish();
    const ro = new ResizeObserver(publish);
    ro.observe(el);
    return () => ro.disconnect();
  }, [hidden]);

  const messages = [
    {
      key: "release",
      icon: "audiomack" as IconKey,
      lead: "New album",
      body: (
        <>
          <b>{ALBUM.title}</b> arrives {ALBUM.releaseDateLabel} — streaming on Audiomack
        </>
      ),
      href: AUDIOMACK,
      cta: "Pre-save on Audiomack",
    },
    {
      key: "follow",
      icon: "audiomack" as IconKey,
      lead: "Follow",
      body: <>Listen, like and share the band&rsquo;s Audiomack profile to support the release</>,
      href: AUDIOMACK,
      cta: "Open Audiomack",
    },
    {
      key: "youtube",
      icon: "youtube" as IconKey,
      lead: "YouTube",
      body: <>Subscribe to the official channel for the album films</>,
      href: CHANNELS.youtube,
      cta: "Subscribe",
    },
    {
      key: "tiktok",
      icon: "tiktok" as IconKey,
      lead: "TikTok",
      body: <>Follow for rehearsals, backstage and release-day footage</>,
      href: CHANNELS.tiktok,
      cta: "Follow",
    },
  ];

  if (hidden) return null;

  const loop = [...messages, ...messages];

  return (
    <div
      ref={barRef}
      className="notice"
      data-paused={paused || open}
      role="region"
      aria-label="Album announcement"
    >
      <div className="notice-inner">
        <span className="notice-tag">
          <span className="notice-dot" aria-hidden="true" />
          Album · {ALBUM.releaseDateLabel}
        </span>

        {reduce ? (
          <ul className="notice-static">
            {messages.map((m) => (
              <li key={m.key}>
                <a href={m.href} target="_blank" rel="noopener noreferrer">
                  <BrandIcon icon={m.icon} size={13} />
                  <span>
                    {m.lead} — {m.body}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <div
            className="notice-viewport"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={() => setPaused(false)}
          >
            <div className="notice-track">
              {loop.map((m, i) => (
                <span className="notice-item" key={`${m.key}-${i}`} aria-hidden={i >= messages.length}>
                  <BrandIcon icon={m.icon} size={13} />
                  <em>{m.lead}</em>
                  <span className="notice-copy">{m.body}</span>
                  <a
                    href={m.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="notice-cta"
                    tabIndex={i >= messages.length ? -1 : undefined}
                  >
                    {m.cta}
                  </a>
                  <span className="notice-sep" aria-hidden="true">
                    ◆
                  </span>
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="notice-actions">
          <button
            type="button"
            className="notice-more"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="notice-panel"
          >
            {open ? "Close" : "Details"}
          </button>
          <button
            type="button"
            className="notice-dismiss"
            onClick={() => setHidden(true)}
            aria-label="Dismiss announcement"
          >
            <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="notice-panel"
            className="notice-panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="notice-panel-inner">
              <div>
                <p className="notice-eyebrow">Release notice</p>
                <h2 className="notice-title">
                  {ALBUM.title} — {ALBUM.releaseDateLabel}
                </h2>
                <p className="notice-body">
                  The new album from {SITE.artist} and {SITE.name} will be released on{" "}
                  <b>{ALBUM.releaseDateLabel}</b> and will be available to stream on{" "}
                  <b>Audiomack</b>. Follow the official Audiomack profile now so the album appears
                  in your feed the day it lands — and please like and share the profile to help the
                  release reach further.
                </p>
              </div>
              <div className="notice-links">
                <a className="btn btn-solid" href={AUDIOMACK} target="_blank" rel="noopener noreferrer">
                  <BrandIcon icon="audiomack" size={15} />
                  <span>Follow on Audiomack</span>
                </a>
                <a className="btn" href={CHANNELS.youtube} target="_blank" rel="noopener noreferrer">
                  <BrandIcon icon="youtube" size={15} />
                  <span>Join the YouTube channel</span>
                </a>
                <a className="btn" href={CHANNELS.tiktok} target="_blank" rel="noopener noreferrer">
                  <BrandIcon icon="tiktok" size={15} />
                  <span>Follow on TikTok</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
