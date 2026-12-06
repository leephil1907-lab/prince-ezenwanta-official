/**
 * Cultural mark set — the band's own visual vocabulary.
 *
 * Each mark is drawn as a 24×24 stroke/fill path in `currentColor`, so one
 * component covers cards, sections, lists and buttons, and inherits the gold
 * palette. These are the real symbols of Ukwuani and wider Igbo life that the
 * band's work is about: the talking drum, the gong, kola nut, the eagle feather,
 * the palm, the calabash, the traditional stool and the ancilla shell.
 *
 * Stroke marks are drawn for a 1.5px stroke at 24px so they stay crisp in cards
 * and at 48px in the storytelling blocks.
 */

export type CulturalKey =
  | "talking-drum"
  | "gong"
  | "kola"
  | "feather"
  | "palm"
  | "calabash"
  | "stool"
  | "ancilla"
  | "stage"
  | "spark"
  | "horn"
  | "mask"
  | "shield"
  | "play"
  | "arrow-up-right"
  | "arrow-right"
  | "close"
  | "menu"
  | "chevron-left"
  | "chevron-right"
  | "check"
  | "quote"
  | "sparkle"
  | "download"
  | "share"
  | "heart"
  | "music";

type Draw = { stroke?: React.ReactNode; fill?: React.ReactNode };

const MARKS: Record<CulturalKey, Draw> = {
  /* Hourglass talking drum with tension cords. */
  "talking-drum": {
    stroke: (
      <>
        <path d="M9.4 2.9h5.2c.5 0 .9.4.9.9v2c0 1.3-.6 2.4-1.7 3 2.4 1.2 3.9 3.4 3.9 5.8 0 3.6-2.6 5.6-5.7 5.6s-5.7-2-5.7-5.6c0-2.4 1.5-4.6 3.9-5.8-1.1-.6-1.7-1.7-1.7-3v-2c0-.5.4-.9.9-.9Z" />
        <path d="M9.6 2.9v2.4c0 .9.5 1.6 1.2 2M14.4 2.9v2.4c0 .9-.5 1.6-1.2 2" />
        <path d="M6.8 15.1h10.4" />
        <path d="m7.2 12.5 9.6 2.2M16.8 12.5 7.2 14.7" />
      </>
    ),
  },

  /* Double gong (ogene) struck with a wooden beater. */
  gong: {
    stroke: (
      <>
        <ellipse cx="8.2" cy="9.4" rx="4.5" ry="5.1" transform="rotate(-16 8.2 9.4)" />
        <ellipse cx="8.2" cy="9.4" rx="2" ry="2.5" transform="rotate(-16 8.2 9.4)" />
        <ellipse cx="16.2" cy="12.4" rx="3.4" ry="3.9" transform="rotate(-16 16.2 12.4)" />
        <ellipse cx="16.2" cy="12.4" rx="1.4" ry="1.8" transform="rotate(-16 16.2 12.4)" />
        <path d="M12.6 5.6 18.2 3.2" />
        <path d="M18.2 3.2 19.6 5" />
      </>
    ),
  },

  /* Kola nut — four cotyledons, the Igbo symbol of welcome. */
  kola: {
    stroke: (
      <>
        <path d="M12 11.2c0-2.7-1.6-4.8-4.3-5.6C5.1 4.8 3.1 6.6 3.1 9.4c0 3.4 2.7 6.7 6.1 8.5a6.2 6.2 0 0 0 5.6 0c3.4-1.8 6.1-5.1 6.1-8.5 0-2.8-2-4.6-4.6-3.8-2.7.8-4.3 2.9-4.3 5.6Z" />
        <path d="M12 11.2V18" />
        <path d="M9.2 8.2c1 1.1 1.9 2.5 2.4 4.1M14.8 8.2c-1 1.1-1.9 2.5-2.4 4.1" />
      </>
    ),
  },

  /* Eagle feather — the red cap's badge of honour. */
  feather: {
    stroke: (
      <>
        <path d="M20.2 3.1c-7.6.2-12.4 3.6-13.6 8.6-.6 2.6.4 4.9 2.3 6.1 1.9 1.2 4.5 1 6.5-.7 3.4-2.9 4.4-8.3 4.8-14Z" />
        <path d="M17.9 5.5 6.4 20.6" />
        <path d="M16.1 7.6 9.2 9.1M14.4 10.5l-4.1 1.1M12.9 13.6l-2.4.7" />
      </>
    ),
  },

  /* Palm — the tree that builds the house, the wine and the dance floor. */
  palm: {
    stroke: (
      <>
        <path d="M12 21c0-4.4-.3-7.6-1-10.4" />
        <path d="M11 10.6C9.5 7.4 7 5.8 3.9 6.4" />
        <path d="M11 10.6C12.4 7.3 15 5.4 18.3 5.6" />
        <path d="M11 10.6c-2.4-2.4-5.3-3-8.3-2" />
        <path d="M11 10.6c2.4-2.3 5.4-2.7 8.4-1.5" />
        <path d="M11.2 10.7c-.9-3.1-.3-5.9 1.9-8" />
        <path d="M8.2 21h7.6" />
      </>
    ),
  },

  /* Calabash bowl — the vessel of kola, wine and offering. */
  calabash: {
    stroke: (
      <>
        <path d="M3 11.4h18c0 4.4-4 8-9 8s-9-3.6-9-8Z" />
        <path d="M2 11.4c0-.7.6-1.2 1.3-1.2h17.4c.7 0 1.3.5 1.3 1.2" />
        <path d="M9.4 7.1c.8-.7 1.7-1 2.6-1s1.8.3 2.6 1" />
        <path d="M12 3.2v2.9" />
      </>
    ),
  },

  /* Carved stool / throne — title and authority. */
  stool: {
    stroke: (
      <>
        <path d="M4 9.6h16" />
        <path d="M3.2 6.6c0-.7.6-1.3 1.3-1.3h15c.7 0 1.3.6 1.3 1.3v3H3.2v-3Z" />
        <path d="M6 9.6 4.6 20M18 9.6 19.4 20" />
        <path d="M12 9.6V20" />
        <path d="M5.4 15.4h13.2" />
      </>
    ),
  },

  /* Ancilla / shell — carved on the crest, the mark of the ancestor. */
  ancilla: {
    stroke: (
      <>
        <path d="M12 2.8c3.1 3.2 4.6 6.4 4.6 9.6 0 3-1.7 5.4-4.6 8.8-2.9-3.4-4.6-5.8-4.6-8.8 0-3.2 1.5-6.4 4.6-9.6Z" />
        <path d="M12 7.4v13" />
        <path d="M9.1 10.4c.9.5 1.8.8 2.9.9M14.9 10.4c-.9.5-1.8.8-2.9.9" />
      </>
    ),
  },

  /* Stage / performance. */
  stage: {
    stroke: (
      <>
        <path d="M3 20h18" />
        <path d="M5 20V9.5l7-4.5 7 4.5V20" />
        <path d="M9.5 20v-5.4c0-1.4 1.1-2.5 2.5-2.5s2.5 1.1 2.5 2.5V20" />
        <path d="M12 5v3" />
      </>
    ),
  },

  spark: {
    stroke: (
      <>
        <path d="M12 2.6 14 9l6.4 2-6.4 2-2 6.4L10 13 3.6 11 10 9l2-6.4Z" />
        <path d="M18.4 16.6 19.2 19l2.4.8-2.4.8-.8 2.4-.8-2.4-2.4-.8 2.4-.8.8-2.4Z" />
      </>
    ),
  },

  horn: {
    stroke: (
      <>
        <path d="M4 13.6c3.2-4.6 8.4-7.1 14.6-7.1-.6 2-.9 4-.9 6s.3 4 .9 6C12.4 18.5 7.2 16 4 11.4" />
        <path d="M4 13.6v-2.2c0-.9.7-1.6 1.6-1.6h1.2" />
        <path d="M8.4 12.4v2.6" />
      </>
    ),
  },

  mask: {
    stroke: (
      <>
        <path d="M12 2.8c4.4 0 7.4 2.8 7.4 7.6 0 5.4-3.2 9.2-7.4 10.8C7.8 19.6 4.6 15.8 4.6 10.4c0-4.8 3-7.6 7.4-7.6Z" />
        <path d="M8.6 9.6c.9-.6 1.9-.6 2.8 0M12.6 9.6c.9-.6 1.9-.6 2.8 0" />
        <path d="M9.6 14.6c1.6 1 3.2 1 4.8 0" />
        <path d="M12 2.8v-1.2" />
      </>
    ),
  },

  shield: {
    stroke: (
      <>
        <path d="M12 2.8 20 5.6v6c0 4.6-3.2 8.3-8 9.6-4.8-1.3-8-5-8-9.6v-6l8-2.8Z" />
        <path d="m8.8 11.9 2.2 2.2 4.2-4.4" />
      </>
    ),
  },

  play: { fill: <path d="M8.2 5.3v13.4L19 12 8.2 5.3Z" /> },

  "arrow-up-right": {
    stroke: <path d="M7 17 17 7M8.6 7H17v8.4" strokeLinecap="round" strokeLinejoin="round" />,
  },

  "arrow-right": {
    stroke: <path d="M4 12h15M13.4 6.4 19 12l-5.6 5.6" strokeLinecap="round" strokeLinejoin="round" />,
  },

  close: {
    stroke: <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />,
  },

  menu: {
    stroke: <path d="M3.5 7h17M3.5 12h17M3.5 17h11" strokeLinecap="round" />,
  },

  "chevron-left": {
    stroke: <path d="M14.5 5.5 8 12l6.5 6.5" strokeLinecap="round" strokeLinejoin="round" />,
  },

  "chevron-right": {
    stroke: <path d="M9.5 5.5 16 12l-6.5 6.5" strokeLinecap="round" strokeLinejoin="round" />,
  },

  check: {
    stroke: <path d="m4.5 12.5 5 5 10-11" strokeLinecap="round" strokeLinejoin="round" />,
  },

  quote: {
    fill: (
      <>
        <path d="M9.4 5.2c-3.3 1.2-5.5 4-5.5 7.6 0 3.4 1.9 5.7 4.7 5.7 2.3 0 4-1.6 4-3.8 0-2.1-1.5-3.6-3.5-3.6-.4 0-.8 0-1 .1.4-1.7 1.7-3 3.4-3.7l-2.1-2.3ZM19 5.2c-3.3 1.2-5.5 4-5.5 7.6 0 3.4 1.9 5.7 4.7 5.7 2.3 0 4-1.6 4-3.8 0-2.1-1.5-3.6-3.5-3.6-.4 0-.8 0-1 .1.4-1.7 1.7-3 3.4-3.7L19 5.2Z" />
      </>
    ),
  },

  sparkle: {
    fill: <path d="M12 2.4l1.9 6 6 1.9-6 1.9-1.9 6-1.9-6-6-1.9 6-1.9 1.9-6Z" />,
  },

  download: {
    stroke: <path d="M12 3.8v11.4M7.6 11.2 12 15.6l4.4-4.4M4.5 19.8h15" strokeLinecap="round" strokeLinejoin="round" />,
  },

  share: {
    stroke: (
      <>
        <path d="M12 15.5V4.2M7.8 8.3 12 4l4.2 4.3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M5 13v6.2c0 .7.6 1.3 1.3 1.3h11.4c.7 0 1.3-.6 1.3-1.3V13" strokeLinecap="round" />
      </>
    ),
  },

  heart: {
    stroke: <path d="M12 20.2c-1.5-1.1-8.2-5.4-8.2-10.2A4.6 4.6 0 0 1 12 7.3a4.6 4.6 0 0 1 8.2 2.7c0 4.8-6.7 9.1-8.2 10.2Z" strokeLinejoin="round" />,
  },

  music: {
    stroke: (
      <>
        <path d="M9.2 18.2V6.4l9.4-2.2v10.6" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="6.8" cy="18.2" r="2.4" />
        <circle cx="16.2" cy="16.6" r="2.4" />
      </>
    ),
  },
};

export function CulturalIcon({
  name,
  size = 24,
  className,
  strokeWidth = 1.5,
}: {
  name: CulturalKey;
  size?: number;
  className?: string;
  strokeWidth?: number;
}) {
  const mark = MARKS[name] ?? MARKS.sparkle;
  const stroked = Boolean(mark.stroke);

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
      focusable="false"
      fill={stroked ? "none" : "currentColor"}
      stroke={stroked ? "currentColor" : "none"}
      strokeWidth={stroked ? strokeWidth : undefined}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {mark.stroke ?? mark.fill}
    </svg>
  );
}

/** Map the copy in lib/site.ts onto the real marks. */
export const SERVICE_ICONS: Record<string, CulturalKey> = {
  stage: "stage",
  kola: "kola",
  spark: "spark",
  drum: "talking-drum",
  gong: "gong",
  horn: "horn",
};
