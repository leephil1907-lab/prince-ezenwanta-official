import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import "../pages.css";
import { ALBUM, SITE, SOCIALS, STREAMING } from "@/lib/site";
import { Countdown } from "@/components/site/Countdown";
import { Reveal, StaggerGroup, StaggerItem, TextReveal } from "@/components/motion/Reveal";
import { BrandIcon } from "@/components/site/BrandIcon";
import { Crest } from "@/components/site/Crest";

export const metadata: Metadata = {
  title: `${ALBUM.title} — the new album`,
  description: `${ALBUM.title} by ${SITE.artist} and ${SITE.name}. Out ${ALBUM.releaseDateLabel}. ${ALBUM.blurb}`,
  alternates: { canonical: "/nmor-na-kesu" },
  openGraph: {
    title: `${ALBUM.title} — ${SITE.artist}`,
    description: `The new album. Out ${ALBUM.releaseDateLabel}.`,
    images: [{ url: "/og/nmor-na-kesu-1200x630.jpg", width: 1200, height: 630, alt: `${ALBUM.title} — album cover` }],
  },
};

export const revalidate = 60;\n\nconst albumJsonLd = {
  "@context": "https://schema.org",
  "@type": "MusicAlbum",
  name: ALBUM.title,
  byArtist: { "@type": "MusicGroup", name: SITE.name },
  datePublished: ALBUM.releaseDate,
  image: `${SITE.url}${ALBUM.cover}`,
  albumProductionType: "StudioAlbum",
  genre: ["Ukwuani highlife", "Traditional Nigerian music"],
};

export default function AlbumPage() {
  return (
    <>
      <section className="page-hero">
        <div className="shell page-hero-inner">
          <div>
            <Reveal y={10}>
              <span className="badge badge-live">{Date.now() < new Date(ALBUM.releaseDate).getTime() ? `Pre-release · ${ALBUM.releaseDateLabel}` : "Album out now"}</span>
            </Reveal>
            <h1 className="page-hero-title">
              <TextReveal text={"Nmor\nNa Kesu"} lineClassName="hero-title-line" />
            </h1>
            <Reveal delay={0.18}>
              <p className="page-hero-lede">
                The new album from {SITE.artist} and {SITE.name}. Recorded with the living
                dance-band line-up — highlife horns, talking drums and a voice that has carried
                Ukwuani music for a generation.
              </p>
            </Reveal>
            <Reveal delay={0.26}>
              <div className="launch-meta" style={{ marginTop: 22 }}>
                <span>
                  Release <b>{ALBUM.releaseDateLabel}</b>
                </span>
                <span>
                  Format <b>{ALBUM.format}</b>
                </span>
                <span>
                  Imprint <b>{ALBUM.imprint}</b>
                </span>
              </div>
            </Reveal>
          </div>
          <div className="page-emblem" aria-hidden="true">
            <Crest size={190} />
          </div>
        </div>
      </section>

      <section className="section-tight launch">
        <div className="shell launch-grid">
          <Reveal className="launch-art" y={30}>
            <div className="launch-art-frame">
              <Image
                src={ALBUM.cover}
                alt={`Album cover: ${ALBUM.title}`}
                fill
                priority
                sizes="(max-width: 1000px) 92vw, 44vw"
                quality={90}
              />
            </div>
            <Image className="launch-disc" src={ALBUM.disc} alt="" width={420} height={420} aria-hidden="true" />
          </Reveal>

          <div className="launch-copy">
            <Reveal>
              <span className="eyebrow">{Date.now() < new Date(ALBUM.releaseDate).getTime() ? "Arriving in" : "Available now"}</span>
            </Reveal>
            <Reveal delay={0.08} className="launch-countdown">
              <Countdown iso={ALBUM.releaseDate} label={`Countdown to ${ALBUM.title}`} />
            </Reveal>
            <Reveal delay={0.14}>
              <h2 className="h3" style={{ marginTop: 8 }}>
                Tracklist
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              {ALBUM.tracks.length ? (
                <ol className="stack-tight" style={{ paddingLeft: 20, color: "#d9d2c4" }}>
                  {ALBUM.tracks.map((t, i) => (
                    <li key={t} className="mono" style={{ fontSize: 14 }}>
                      <span style={{ color: "var(--gold-deep)", marginRight: 10 }}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {t}
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="lede">
                  The tracklist will be published here when the final release metadata is confirmed by management.
                </p>
              )}
            </Reveal>
            <Reveal delay={0.26}>
              <div className="hero-actions">
                <Link href="/contact" className="btn btn-solid">
                  <span>Request a booking</span>
                </Link>
                <Link href="/music" className="btn">
                  <span>Earlier releases</span>
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="about-album">
        <div className="shell split">
          <Reveal>
            <span className="eyebrow">About the record</span>
            <h2 className="h2" id="about-album" style={{ marginTop: 20 }}>
              Made with the band
              <br />
              <span className="accent">that still plays it live.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="stack">
              <p className="lede">{ALBUM.blurb}</p>
              <p className="lede">
                {ALBUM.title} continues the work of {SITE.name}: keeping Ukwuani stories in the
                arrangement, not just the lyric — the drum pattern that opens the set, the horn line
                that answers the lead vocal, the call-and-response that turns a hall into a
                chorus.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-tight" aria-labelledby="follow">
        <div className="shell">
          <Reveal>
            <span className="eyebrow">Stay close</span>
            <h2 className="h2" id="follow" style={{ marginTop: 20 }}>
              Follow the official profiles.
            </h2>
            <p className="lede" style={{ marginTop: 14 }}>
              Streaming links go live on {ALBUM.releaseDateLabel}. Until then, the band&rsquo;s
              channels carry every update.
            </p>
          </Reveal>
          <StaggerGroup className="platforms">
            {[...SOCIALS, ...STREAMING].map((s) => (
              <StaggerItem key={s.label}>
                <a className="platform" href={s.href} target="_blank" rel="noopener noreferrer">
                  <span className="platform-icon">
                    <BrandIcon icon={s.icon} size={18} />
                  </span>
                  <span className="platform-body">
                    <b>{s.label}</b>
                    <small>{s.handle ?? "Official profile"}</small>
                  </span>
                  <svg className="platform-arrow" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                    <path d="M7 17 17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(albumJsonLd) }}
      />
    </>
  );
}
