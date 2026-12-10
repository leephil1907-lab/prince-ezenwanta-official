import type { SVGProps } from "react";

/**
 * The Ewenwata crest.
 *
 * Concept: an innermost "PUA" monogram (Prince Udorji Achuka) inside a ring of
 * 24 percussion beads — the hourglass talking-drum tick marks that open the
 * band's own drum pattern. The outer broken ring is a circle of fifths nod to
 * the brass section. Drawn as a single 96×96 vector so it survives at 16px
 * (favicon) and at 900px (hero) from the same geometry.
 *
 * All strokes are `currentColor`, so the mark works on ink, brass or paper.
 */
export function Crest({
  size = 48,
  withBeads = true,
  ...props
}: { size?: number; withBeads?: boolean } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 96 96"
      fill="none"
      role="img"
      aria-label="De Eze Ewenwata crest"
      {...props}
    >
      {/* outer ring, broken into four arcs */}
      <g stroke="currentColor" strokeWidth="1.4" opacity="0.9">
        <path d="M48 4a44 44 0 0 1 31.1 12.9" />
        <path d="M92 48a44 44 0 0 1-12.9 31.1" />
        <path d="M48 92a44 44 0 0 1-31.1-12.9" />
        <path d="M4 48A44 44 0 0 1 16.9 16.9" />
      </g>

      {/* inner ring */}
      <circle cx="48" cy="48" r="35" stroke="currentColor" strokeWidth="1" opacity="0.45" />

      {/* percussion beads around the inner ring */}
      {withBeads && (
        <g fill="currentColor" opacity="0.85">
          {Array.from({ length: 24 }).map((_, i) => {
            const a = (i / 24) * Math.PI * 2 - Math.PI / 2;
            const long = i % 6 === 0;
            const r1 = long ? 29 : 31;
            const r2 = 35;
            const x1 = 48 + Math.cos(a) * r1;
            const y1 = 48 + Math.sin(a) * r1;
            const x2 = 48 + Math.cos(a) * r2;
            const y2 = 48 + Math.sin(a) * r2;
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="currentColor"
                strokeWidth={long ? 1.8 : 1}
                strokeLinecap="round"
              />
            );
          })}
        </g>
      )}

      {/* monogram PUA */}
      <g
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="square"
        fill="none"
      >
        {/* P */}
        <path d="M33.5 60V36h5.2a5.4 5.4 0 0 1 0 10.8h-5.2" />
        {/* U */}
        <path d="M45 36v13.6a4.6 4.6 0 0 0 9.2 0V36" />
        {/* A */}
        <path d="M59.6 60 65 36l5.4 24M61.6 51.4h6.8" />
      </g>

      {/* stem flourish */}
      <path
        d="M48 66.5c3.6 0 6.2 1.9 6.2 4.4"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}

/**
 * Full lockup: crest + wordmark. Used in the header, the footer and on the
 * 404 page. `orientation` flips between the horizontal header lockup and the
 * stacked ceremonial version.
 */
/**
 * The official emblem. A raster mark (built from the artist's portrait as flat
 * vector-style art) — so it is emitted as an <img> at 1x/2x rather than drawn in
 * SVG. At favicon scale the simplified PUA mark in app/icon.svg is used instead,
 * because the portrait detail disappears below ~48px.
 */
export function Emblem({
  size = 42,
  className = "",
  priority = false,
}: {
  size?: number;
  className?: string;
  priority?: boolean;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      srcSet="/images/brand/emblem-mark.webp 1x, /images/brand/emblem-192.png 2x"
      src="/images/brand/emblem-mark.webp"
      alt="Prince Udorji Achuka emblem"
      width={size}
      height={size}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      className={className}
    />
  );
}

/**
 * The lockup: the artist's emblem, his name, and the descriptor that sits under
 * it on the official artwork — "De Eze Ewenwata Dance Band of Africa".
 *
 * `compact` is the header version: the same three elements, but the descriptor
 * drops to one line and hides below 1180px so the navigation keeps its room.
 * `orientation="stacked"` is the ceremonial footer version, where the subtitle
 * is set in full and never truncated.
 */
export function Wordmark({
  orientation = "horizontal",
  compact = false,
  description = "De Eze Ewenwata Dance Band of Africa",
}: {
  orientation?: "horizontal" | "stacked";
  compact?: boolean;
  description?: string;
}) {
  return (
    <span className={`wordmark wordmark-${orientation}${compact ? " is-compact" : ""}`}>
      {/*
        The rendered box is set in CSS per breakpoint (52px desktop, 46px
        laptop, 50px phone), so the attribute is only the intrinsic fallback
        that stops the row reflowing before the stylesheet applies.
      */}
      <Emblem size={compact ? 52 : 56} className="wordmark-crest" priority />
      <span className="wordmark-text">
        <b>Prince Udorji Achuka</b>
        <small className="wordmark-sub">{description}</small>
      </span>
    </span>
  );
}
