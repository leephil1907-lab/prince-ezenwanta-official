import type { Metadata } from "next";
import Link from "next/link";
import "../pages.css";
import { ARTIST_LINKS, CATALOGUE, ALBUM_RELEASE } from "@/lib/catalogue";
import { STREAMING } from "@/lib/site";
import { BrandIcon } from "@/components/site/BrandIcon";
import { TrackPlayer } from "@/components/site/TrackPlayer";
import { SpotifyCard } from "@/components/site/SpotifyCard";
import { AlbumPlayer } from "@/components/site/AlbumPlayer";
import { Reveal, StaggerGroup, StaggerItem, TextReveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Music — the complete catalogue",
  description:
    "Every Prince Udorji Achuka release, streamed from his own Audiomack profile. Play any track here, or follow the band on Boomplay, YouTube and TikTok.",
  alternates: { canonical: "/music" },
  openGraph: {
    title: "Prince Udorji Achuka — the complete catalogue",
    description: "The complete catalogue, played from the artist's own Audiomack profile.",
    url: "/music",
    images: [{ url: "/og/nmor-na-kesu-1200x630.jpg", width: 1200, height: 630 }],
  },
};

export default function MusicPage() {
  return (
    <>
      <section className="page-hero">
        <div className="shell page-hero-inner">
          <div>
            <Reveal y={10}>
              <span className="badge">Discography · 2024</span>
            </Reveal>
            <h1 className="page-hero-title">
              <TextReveal text={"The complete\ncatalogue"} lineClassName="hero-title-line" />
            </h1>
            <Reveal delay={0.1}>
              <p className="lede">
                Every release, in one place, streaming from the band&rsquo;s own Audiomack profile.
                Press <b>Play</b> on any track and the official player opens in place — full length,
                nothing ripped, nothing re-hosted, and every play counted on his account.
              </p>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="music-facts">
                <div className="music-fact">
                  <b>{CATALOGUE.length}</b>
                  <span>Releases</span>
                </div>
                <div className="music-fact">
                  <b>{CATALOGUE.length}</b>
                  <span>Playable in full</span>
                </div>
                <div className="music-fact">
                  <b>100%</b>
                  <span>From the artist&rsquo;s own profile</span>
                </div>
                <div className="music-fact">
                  <b>2024</b>
                  <span>Catalogue year</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="shell">
          <Reveal>
            <div className="section-head">
              <span className="eyebrow">Where to listen</span>
              <h2 className="h2">Official profiles</h2>
            </div>
          </Reveal>
          <StaggerGroup className="platforms">
            {STREAMING.map((s) => (
              <StaggerItem key={s.label}>
                <a className="platform" href={s.href} target="_blank" rel="noopener noreferrer">
                  <span className="platform-icon">
                    <BrandIcon icon={s.icon} size={18} />
                  </span>
                  <span className="platform-body">
                    <b>{s.label}</b>
                    <small>{s.note ?? "Official artist profile"}</small>
                  </span>
                  <svg
                    className="platform-arrow"
                    viewBox="0 0 24 24"
                    width="15"
                    height="15"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    aria-hidden="true"
                  >
                    <path d="M7 17 17 7M9 7h8v8" />
                  </svg>
                </a>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <Reveal delay={0.08}>
            <SpotifyCard />
          </Reveal>
        </div>
      </section>

      <section className="section-tight">
        <div className="shell">
          <Reveal>
            <div className="section-head">
              <span className="eyebrow">Catalogue</span>
              <h2 className="h2">All releases</h2>
            </div>
            <p className="lede" style={{ marginTop: 14 }}>
              Numbered as they sit on the album. Cover art is the official song-cover series
              published with the release.
            </p>
          </Reveal>
          <AlbumPlayer />
          <TrackPlayer tracks={CATALOGUE} albumEmbed={ALBUM_RELEASE.embed} />
        </div>
      </section>

      <section className="section-tight">
        <div className="shell">
          <Reveal>
            <div className="album-promo">
              <div className="album-promo-body">
                <span className="eyebrow">Next</span>
                <h2 className="h2">Nmor Na Kesu</h2>
                <p className="lede">
                  The new album, out 12 December 2026. Join the listening list and be there for the
                  first play.
                </p>
                <div className="album-promo-actions">
                  <Link className="btn btn-solid" href="/nmor-na-kesu">
                    Album details
                  </Link>
                  <a
                    className="btn"
                    href={ARTIST_LINKS.audiomack}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <BrandIcon icon="audiomack" size={14} />
                    <span>Follow on Audiomack</span>
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
