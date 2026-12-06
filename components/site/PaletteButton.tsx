"use client";

/**
 * Opens the site-wide ⌘K palette from anywhere.
 * Kept as its own client component so server-rendered chrome (footer, header
 * sheet) can trigger the palette without shipping the whole page client-side.
 */
export function PaletteButton({
  className = "ftr-search",
  label = "Search the site",
}: {
  className?: string;
  label?: string;
}) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new Event("ewenwata:palette"))}
    >
      <svg
        width="13"
        height="13"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="6.4" />
        <path d="m16 16 4.5 4.5" strokeLinecap="round" />
      </svg>
      {label}
    </button>
  );
}
