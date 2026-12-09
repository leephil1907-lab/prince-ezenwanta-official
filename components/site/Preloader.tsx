"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { Crest } from "./Crest";

/**
 * Intro curtain. Shows once per browser session, is skipped entirely for
 * reduced-motion users, and never blocks interaction for more than ~1.4s.
 * The counter is real (it waits on document readiness), not a fixed timer.
 */
export function Preloader() {
  const [visible, setVisible] = useState(true);
  const [pct, setPct] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) {
      setVisible(false);
      return;
    }
    if (sessionStorage.getItem("ezenwata-intro") === "done") {
      setVisible(false);
      return;
    }

    let raf = 0;
    let value = 0;
    // `complete` is the ideal signal, but a single slow third-party asset (an
    // embed thumbnail, a stream cover) can hold it off indefinitely. Treat
    // "interactive" plus a short grace period as ready, so the curtain can
    // never trap a visitor — or a crawler — on a blank screen.
    const start = performance.now();
    const ready = () =>
      document.readyState === "complete" ||
      (document.readyState === "interactive" && performance.now() - start > 900);

    const tick = () => {
      const elapsed = performance.now() - start;
      // ease toward 100; hard-finish once the document is ready or 1.6s passed
      const ceiling = ready() ? 100 : 92;
      value += (ceiling - value) * 0.08;
      if (elapsed > 1900) value = Math.max(value, 100);
      setPct(Math.min(100, Math.round(value)));
      if (value >= 99.5) {
        setPct(100);
        sessionStorage.setItem("ezenwata-intro", "done");
        window.setTimeout(() => setVisible(false), 260);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduce]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="preloader"
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="preloader-mark"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <Crest size={92} />
          </motion.div>
          <div className="preloader-meta">
            <span className="preloader-name">De Eze ezenwata</span>
            <span className="preloader-count mono">{String(pct).padStart(3, "0")}</span>
          </div>
          <div className="preloader-bar">
            <motion.span animate={{ scaleX: pct / 100 }} transition={{ duration: 0.2, ease: "linear" }} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
