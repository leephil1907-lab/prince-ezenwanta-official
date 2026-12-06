import { ALBUM, SITE } from "@/lib/site";

const WORDS = [
  { text: "Nmor Na Kesu", accent: true },
  { text: "12 · 12 · 2026" },
  { text: SITE.artist },
  { text: "Ukwuani Highlife", accent: true },
  { text: "New album" },
  { text: "Delta State", accent: true },
  { text: "Dance band" },
];

/**
 * CSS-driven marquee. Duplicated content is aria-hidden so screen readers hear
 * the phrase list exactly once. Poses no layout shift and costs no JS.
 */
export function Marquee() {
  const row = (hidden: boolean) => (
    <div className="marquee-row" aria-hidden={hidden || undefined}>
      {WORDS.map((w, i) => (
        <span className="marquee-item" key={i}>
          {w.accent ? <b>{w.text}</b> : w.text}
          <span className="marquee-dot" aria-hidden="true">
            ◦
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div className="marquee" role={undefined} aria-label="Nmor Na Kesu — new album, 12 December 2026">
      <div className="marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

export function AlbumMarquee() {
  return <Marquee />;
}

export { ALBUM };
