"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { SOCIALS, STREAMING } from "@/lib/site";
import { BrandIcon } from "./BrandIcon";
import type { IconKey } from "@/lib/site";

const AUDIOMACK =
  STREAMING.find((s) => s.icon === "audiomack")?.href ??
  "https://audiomack.com/ezenwatadancebandofafrica";

type Channel = {
  key: IconKey;
  label: string;
  handle: string;
  href: string;
  note: string;
  primary?: boolean;
};

/**
 * The follow band.
 *
 * A quiet site reads as an inactive one, so this sits directly under the album
 * section and asks for the three things that actually help a release: following
 * the Audiomack profile, subscribing on YouTube and following on TikTok. The
 * Audiomack card is given the weight of the primary action because that is
 * where the album lands on 12 December.
 *
 * `navigator.share` where the platform supports it, a copied link otherwise,
 * with a visible confirmation either way — a share button that does nothing
 * silently is worse than no button.
 */
export function FollowBand() {
  const reduce = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const channels: Channel[] = [
    {
      key: "audiomack",
      label: "Audiomack",
      handle: "De Ezenwata Dance Band of Africa",
      href: AUDIOMACK,
      note: "The album releases here first. Follow so it appears in your feed.",
      primary: true,
    },
    ...SOCIALS.filter((s) => s.icon === "youtube" || s.icon === "tiktok").map((s) => ({
      key: s.icon,
      label: s.label,
      handle: s.handle ?? s.label,
      href: s.href,
      note:
        s.icon === "youtube"
          ? "Subscribe for the album films and live footage."
          : "Follow for rehearsals and release-day clips.",
    })),
  ];

  async function share() {
    const url = typeof window !== "undefined" ? window.location.href : "https://deezeewenwata.com";
    const data = {
      title: "Prince Udorji Achuka — De Eze Ewenwata Dance Band of Africa",
      text: "The new album Nmor Na Kesu releases 12 December 2026 on Audiomack.",
      url,
    };

    try {
      const nav = navigator as Navigator & { share?: (d: ShareData) => Promise<void> };
      if (typeof nav.share === "function") {
        await nav.share(data);
        return;
      }
      await nav.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // A cancelled share sheet lands here; it is not an error worth shouting
      // about, so say nothing and leave the button ready.
    }
  }

  return (
    <section className="section-tight follow-band" aria-labelledby="follow-title">
      <div className="shell">
        <div className="follow-head">
          <div>
            <span className="eyebrow">Stay close</span>
            <h2 className="h2" id="follow-title" style={{ marginTop: 16 }}>
              Follow the band
            </h2>
            <p className="lede follow-lede">
              Release news, new footage and ticket notices go to these three places first.
              Following costs nothing and is the single most useful thing a supporter can do.
            </p>
          </div>
          <button type="button" className="btn follow-share" onClick={share}>
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <circle cx="18" cy="5" r="2.6" />
              <circle cx="6" cy="12" r="2.6" />
              <circle cx="18" cy="19" r="2.6" />
              <path d="M8.3 10.7 15.7 6.4M8.3 13.3l7.4 4.3" strokeLinecap="round" />
            </svg>
            <span>{copied ? "Link copied" : "Share this page"}</span>
          </button>
        </div>

        <div className="follow-grid">
          {channels.map((c, i) => (
            <motion.a
              key={c.label}
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
              className="follow-card"
              data-primary={c.primary ? "true" : undefined}
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={reduce ? undefined : { y: -4 }}
            >
              <span className="follow-icon">
                <BrandIcon icon={c.key} size={22} />
              </span>
              <span className="follow-body">
                <b>{c.label}</b>
                <small>{c.handle}</small>
                <span className="follow-note">{c.note}</span>
              </span>
              <span className="follow-go">
                {c.primary ? "Follow" : "Open"}
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M7 17 17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
