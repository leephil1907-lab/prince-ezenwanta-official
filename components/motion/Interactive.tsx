"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";

/* ========================================================================== */
/*  Magnetic — an element that leans toward the pointer, then springs back.   */
/* ========================================================================== */

export function Magnetic({
  children,
  strength = 14,
  className,
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 260, damping: 18, mass: 0.4 });

  if (reduce) return <span className={className}>{children}</span>;

  return (
    <motion.span
      ref={ref}
      className={className}
      style={{ display: "inline-flex", x: sx, y: sy }}
      onPointerMove={(event) => {
        const box = ref.current?.getBoundingClientRect();
        if (!box) return;
        x.set(((event.clientX - box.left) / box.width - 0.5) * strength * 2);
        y.set(((event.clientY - box.top) / box.height - 0.5) * strength * 2);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.span>
  );
}

/* ========================================================================== */
/*  TiltCard — a card that tilts in 3D and carries a light that follows the    */
/*  pointer. Used for service, heritage and album cards.                      */
/* ========================================================================== */

export function TiltCard({
  children,
  className,
  max = 7,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const px = useMotionValue(50);
  const py = useMotionValue(50);
  const rx = useSpring(useMotionValue(0), { stiffness: 180, damping: 20 });
  const ry = useSpring(useMotionValue(0), { stiffness: 180, damping: 20 });
  const glare = useMotionTemplate`radial-gradient(320px circle at ${px}% ${py}%, rgba(246,220,149,0.16), transparent 62%)`;

  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ transformStyle: "preserve-3d", rotateX: rx, rotateY: ry, perspective: 900 }}
      onPointerMove={(event) => {
        const box = ref.current?.getBoundingClientRect();
        if (!box) return;
        const nx = (event.clientX - box.left) / box.width;
        const ny = (event.clientY - box.top) / box.height;
        px.set(nx * 100);
        py.set(ny * 100);
        ry.set((nx - 0.5) * max * 2);
        rx.set(-(ny - 0.5) * max * 2);
      }}
      onPointerLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
    >
      <motion.span className="tilt-glare" aria-hidden="true" style={{ background: glare }} />
      {children}
    </motion.div>
  );
}

/* ========================================================================== */
/*  Cursor — a soft gold ring that trails the pointer and labels interactive   */
/*  elements. Pointer-fine devices only; skipped for reduced motion.          */
/* ========================================================================== */

export function CursorRing() {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [active, setActive] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 320, damping: 30, mass: 0.35 });
  const sy = useSpring(y, { stiffness: 320, damping: 30, mass: 0.35 });

  useEffect(() => {
    if (reduce) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setEnabled(true);

    const onMove = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
      const target = (event.target as HTMLElement)?.closest<HTMLElement>(
        "a, button, [data-cursor]",
      );
      setActive(Boolean(target));
      setLabel(target?.dataset.cursor ?? null);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce, x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      className="cursor-ring"
      aria-hidden="true"
      data-active={active}
      data-labelled={Boolean(label)}
      style={{ x: sx, y: sy }}
    >
      <span className="cursor-ring-dot" />
      {label ? <span className="cursor-ring-label">{label}</span> : null}
    </motion.div>
  );
}

/* ========================================================================== */
/*  SplitText — word-level hover highlight: each word lifts under the pointer. */
/* ========================================================================== */

export function HoverWords({ text, className }: { text: string; className?: string }) {
  const reduce = useReducedMotion();
  if (reduce) return <span className={className}>{text}</span>;

  return (
    <span className={className} style={{ display: "inline" }}>
      {text.split(" ").map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          style={{ display: "inline-block", whiteSpace: "pre" }}
          whileHover={{ y: -3, color: "var(--gold-bright)" }}
          transition={{ type: "spring", stiffness: 320, damping: 18 }}
        >
          {word}
          {i < text.split(" ").length - 1 ? " " : ""}
        </motion.span>
      ))}
    </span>
  );
}

/* ========================================================================== */
/*  CommandPalette — ⌘K / Ctrl-K search across the whole site.                */
/* ========================================================================== */

export type PaletteItem = { label: string; href: string; group: string; hint?: string };

export function CommandPalette({ items }: { items: PaletteItem[] }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const mod = event.metaKey || event.ctrlKey;
      if (mod && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((v) => !v);
      }
      if (event.key === "Escape") setOpen(false);
      if (event.key === "/" && !open) {
        const tag = (event.target as HTMLElement)?.tagName;
        if (tag !== "INPUT" && tag !== "TEXTAREA") {
          event.preventDefault();
          setOpen(true);
        }
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("ewenwata:palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("ewenwata:palette", onOpen);
    };
  }, [open]);

  useEffect(() => {
    if (open) {
      document.body.dataset.locked = "true";
      window.setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      delete document.body.dataset.locked;
      setQuery("");
      setIndex(0);
    }
  }, [open]);

  // Rank: label prefix beats label contains beats hint matches. Keeps the
  // obvious answer at the top instead of whatever happens to be first.
  const q = query.trim().toLowerCase();
  const results = items
    .map((item) => {
      const label = item.label.toLowerCase();
      if (!q) return { item, score: 1 };
      if (label.startsWith(q)) return { item, score: 100 };
      if (label.includes(q)) return { item, score: 60 };
      if (item.group.toLowerCase().includes(q)) return { item, score: 35 };
      if ((item.hint ?? "").toLowerCase().includes(q)) return { item, score: 20 };
      return { item, score: 0 };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.item);

  const grouped = results.reduce<Record<string, PaletteItem[]>>((acc, item) => {
    (acc[item.group] ??= []).push(item);
    return acc;
  }, {});
  const flat = Object.values(grouped).flat();

  function go(href: string) {
    setOpen(false);
    window.location.href = href;
  }

  return (
    <>
      <button
        type="button"
        className="palette-trigger"
        onClick={() => setOpen(true)}
        aria-label="Search the site (Command K)"
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <circle cx="11" cy="11" r="6.4" />
          <path d="m16 16 4.5 4.5" strokeLinecap="round" />
        </svg>
        <kbd>⌘K</kbd>
      </button>

      {open && (
        <div
          className="palette"
          role="dialog"
          aria-modal="true"
          aria-label="Search the site"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setOpen(false);
          }}
        >
          <motion.div
            className="palette-panel"
            initial={reduce ? false : { opacity: 0, y: -14, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
          >
            <div className="palette-input">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                <circle cx="11" cy="11" r="6.4" />
                <path d="m16 16 4.5 4.5" strokeLinecap="round" />
              </svg>
              <input
                ref={inputRef}
                value={query}
                placeholder="Search pages, music, legal…"
                onChange={(event) => {
                  setQuery(event.target.value);
                  setIndex(0);
                }}
                onKeyDown={(event) => {
                  if (event.key === "ArrowDown") {
                    event.preventDefault();
                    setIndex((i) => (i + 1) % Math.max(1, flat.length));
                  }
                  if (event.key === "ArrowUp") {
                    event.preventDefault();
                    setIndex((i) => (i - 1 + flat.length) % Math.max(1, flat.length));
                  }
                  if (event.key === "Enter" && flat[index]) go(flat[index].href);
                }}
                aria-label="Search"
              />
              <button type="button" onClick={() => setOpen(false)} aria-label="Close search">
                esc
              </button>
            </div>

            <div className="palette-results">
              {flat.length === 0 && <p className="palette-empty">Nothing matches “{query}”.</p>}
              {Object.entries(grouped).map(([group, groupItems]) => (
                <div key={group} className="palette-group">
                  <span className="palette-group-label">{group}</span>
                  {groupItems.map((item) => {
                    const position = flat.indexOf(item);
                    return (
                      <Link
                        key={item.href + item.label}
                        href={item.href}
                        className="palette-item"
                        data-active={position === index}
                        onMouseEnter={() => setIndex(position)}
                        onClick={() => setOpen(false)}
                      >
                        <span>{item.label}</span>
                        {item.hint ? <small>{item.hint}</small> : null}
                      </Link>
                    );
                  })}
                </div>
              ))}
            </div>

            <div className="palette-foot">
              <span>
                <kbd>↑</kbd>
                <kbd>↓</kbd> to move
              </span>
              <span>
                <kbd>↵</kbd> to open
              </span>
              <span>
                <kbd>esc</kbd> to close
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </>
  );
}

/* ========================================================================== */
/*  Countdown flip — used by the album release counter.                       */
/* ========================================================================== */

export function FlipDigit({ value }: { value: string }) {
  const reduce = useReducedMotion();
  if (reduce) return <span>{value}</span>;
  return (
    <motion.span
      key={value}
      initial={{ opacity: 0, y: -6, filter: "blur(3px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.35, ease: [0.19, 1, 0.22, 1] }}
      style={{ display: "inline-block" }}
    >
      {value}
    </motion.span>
  );
}
