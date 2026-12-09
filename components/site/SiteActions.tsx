"use client";

import { useEffect, useState } from "react";
import { BrandIcon } from "./BrandIcon";
import { SITE } from "@/lib/site";

/**
 * The two floating utilities the design calls for: a WhatsApp button, and a
 * back-to-top control that only appears once the visitor has scrolled.
 *
 * Both sit above the safe area and clear the mini player when it is docked.
 */
export function SiteActions() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 900);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="site-actions">
      <a
        className="site-action site-action-wa"
        href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(
          `Hello ${SITE.artist}, I found your website and would like to get in touch.`,
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <BrandIcon icon="whatsapp" size={20} />
      </a>

      <button
        type="button"
        className="site-action site-action-top"
        data-visible={scrolled}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        tabIndex={scrolled ? 0 : -1}
      >
        <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
      </button>
    </div>
  );
}
