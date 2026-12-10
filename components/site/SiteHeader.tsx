"use client";

import { AnnouncementBar } from "./AnnouncementBar";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { NAV, SECONDARY_NAV, SOCIALS } from "@/lib/site";
import { Wordmark } from "./Crest";
import { BrandIcon } from "./BrandIcon";
import { Magnetic } from "@/components/motion/Interactive";
import { PaletteButton } from "./PaletteButton";

/**
 * Header behaviour
 * - Transparent over the hero, frosted + condensed after 40px of scroll.
 * - Full-screen mobile sheet: backdrop, body scroll lock, Escape to close,
 *   focus returned to the toggle, links closed on navigation.
 * - Animated active-route indicator that slides between items.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 40));

  // close on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // lock body + escape + focus trap while the sheet is open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.dataset.locked;
    document.body.dataset.locked = "true";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !sheetRef.current) return;
      const focusables = sheetRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])'
      );
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      } else if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    const t = window.setTimeout(() => {
      sheetRef.current?.querySelector<HTMLElement>("a[href]")?.focus();
    }, 60);

    return () => {
      document.removeEventListener("keydown", onKey);
      window.clearTimeout(t);
      if (prev === undefined) delete document.body.dataset.locked;
      else document.body.dataset.locked = prev;
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <div className="chrome">
      <AnnouncementBar />
      <header className="hdr" data-scrolled={scrolled} data-open={open}>
        <div className="hdr-inner">
          <Link href="/" className="hdr-brand" aria-label="De Eze Ewenwata — home">
            <Wordmark compact />
          </Link>

          <nav className="hdr-nav" aria-label="Primary">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hdr-link"
                data-active={isActive(item.href)}
                aria-current={isActive(item.href) ? "page" : undefined}
              >
                {item.label}
                {isActive(item.href) && (
                  <motion.span
                    layoutId="nav-underline"
                    className="hdr-underline"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
              </Link>
            ))}
          </nav>

          <div className="hdr-actions">
            <div className="hdr-utility">
              {SECONDARY_NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="hdr-utility-link"
                  data-active={isActive(item.href)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="hdr-socials">
              {SOCIALS.filter((s) => s.icon === "youtube" || s.icon === "tiktok").map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hdr-social"
                  aria-label={s.label}
                  title={s.label}
                >
                  <BrandIcon icon={s.icon} size={16} />
                </a>
              ))}
            </div>
            <PaletteButton className="hdr-search" label="" />

            <Magnetic strength={6} className="hdr-magnet">
              <Link href="/contact" className="btn btn-solid hdr-cta">
                <span>Book the band</span>
              </Link>
            </Magnetic>
            <button
              ref={toggleRef}
              type="button"
              className="hdr-toggle"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-sheet"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              <span className="hdr-toggle-bars" data-open={open}>
                <i />
                <i />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="sheet"
            id="mobile-sheet"
            ref={sheetRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
          >
            <motion.nav
              className="sheet-inner"
              aria-label="Mobile"
              initial={{ y: -18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -12, opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
            >
              <ul className="sheet-list">
                {NAV.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 + i * 0.045, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link
                      href={item.href}
                      className="sheet-link"
                      data-active={isActive(item.href)}
                      onClick={() => setOpen(false)}
                    >
                      <span className="sheet-num mono">{String(i + 1).padStart(2, "0")}</span>
                      <span>{item.label}</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>

              <div className="sheet-foot">
                <div className="sheet-secondary">
                  <button
                type="button"
                className="sheet-search"
                onClick={() => {
                  setOpen(false);
                  window.setTimeout(() => window.dispatchEvent(new Event("ewenwata:palette")), 120);
                }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <circle cx="11" cy="11" r="6.4" />
                  <path d="m16 16 4.5 4.5" strokeLinecap="round" />
                </svg>
                Search
              </button>
              {SECONDARY_NAV.map((item) => (
                    <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
                      {item.label}
                    </Link>
                  ))}
                </div>
                <Link href="/contact" className="btn btn-solid btn-block" onClick={() => setOpen(false)}>
                  <span>Book the band</span>
                </Link>
                <div className="sheet-socials">
                  {SOCIALS.map((s) => (
                    <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
                      <BrandIcon icon={s.icon} size={18} />
                      <span>{s.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            </motion.nav>
            <button
              type="button"
              className="sheet-backdrop"
              aria-label="Close menu"
              tabIndex={-1}
              onClick={() => setOpen(false)}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
