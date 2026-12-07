import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import "./pages.css";
import { ALBUM, FANS_CLUB, RELEASES, SERVICES, SITE, STATS, STREAMING, SUPPORT } from "@/lib/site";
import { getCatalogue } from "@/lib/audiomack";
import { CulturalIcon, SERVICE_ICONS, type CulturalKey } from "@/components/site/CulturalIcon";
import { AmbientLight, Beam, CinemaWipe, Drift, KineticLines, NumberRoll, Rule } from "@/components/motion/Cinematic";
import { HoverWords, Magnetic, TiltCard } from "@/components/motion/Interactive";
import { Countdown } from "@/components/site/Countdown";
import { Marquee } from "@/components/site/Marquee";
import { Carousel, type Slide } from "@/components/site/Carousel";
import { Reveal, StaggerGroup, StaggerItem, TextReveal, Parallax } from "@/components/motion/Reveal";
import { BrandIcon } from "@/components/site/BrandIcon";

export const metadata: Metadata = {
  title: `${SITE.artist} — ${ALBUM.title}, the new album`,
  description: `${ALBUM.title}, the new album from ${SITE.artist} and ${SITE.name}. Out ${ALBUM.releaseDateLabel}. Ukwuani highlife and dance-band heritage from Delta State, Nigeria.`,
  alternates: { canonical: "/" },
};

/** Gallery slides — swap src for real photography as it arrives. */
const SLIDES: Slide[] = [
  {
    src: "/images/albums/nmor-na-kesu-cover.jpg",
    alt: "Prince Udorji Achuka on the cover of Nmor Na Kesu",
    title: "Nmor Na Kesu",
    caption: "Album artwork · 2026",
    focus: "center 28%",
  },
  {
    src: "/images/prince-udorji-achuka.webp",
    alt: "Portrait of Prince Udorji Achuka",
    title: "Prince Udorji Achuka",
    caption: "Founder · bandleader",
    focus: "center 22%",
  },
];

export const revalidate = 60;

/** The symbols the band's story is told through. */
const HERITAGE: { mark: CulturalKey; title: string; body: string }[] = [
  {
    mark: "talking-drum",
    title: "The talking drum",
    body: "The hourglass drum that speaks in tones — the band's heartbeat and its oldest voice.",
  },
  {
    mark: "gong",
    title: "Ogene and gong",
    body: "Forged iron that calls a gathering, marks a title-taking and opens the dance floor.",
  },
  {
    mark: "kola",
    title: "Kola nut",
    body: "Presented before any serious word is spoken: welcome, respect, and the bond of a community.",
  },
  {
    mark: "feather",
    title: "Eagle feather",
    body: "Worn in the red cap of a titled man — honour earned in the community, not claimed.",
  },
  {
    mark: "calabash",
    title: "Calabash and palm wine",
    body: "The vessel of offering and celebration, shared in order of age and title.",
  },
  {
    mark: "ancilla",
    title: "Ancilla mark",
    body: "The carved shell on the band's crest, carrying the memory of those who came before.",
  },
];

export default async function HomePage() {
  const tracks = await getCatalogue();
  return (
    <>
      {/* ---------------------------------------------------------------- HERO */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-rings" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="hero-grain" aria-hidden="true" />
        <AmbientLight className="hero-ambient" />
        <Drift className="hero-ornament" distance={9} duration={11}>
          <CulturalIcon name="ancilla" size={116} strokeWidth={0.7} />
        </Drift>

        <div className="shell hero-grid">
          <div className="hero-copy">
            <Reveal y={14}>
              <div className="hero-top">
                <span className="badge badge-live">{Date.now() < new Date(ALBUM.releaseDate).getTime() ? `New album · ${ALBUM.releaseDateLabel}` : "Nmor Na Kesu · Out now"}</span>
                <span className="eyebrow eyebrow-flat">The official website</span>
              </div>
            </Reveal>

            <h1 className="hero-title" id="hero-title">
              <TextReveal text={"Prince Udorji\nAchuka"} lineClassName="hero-title-line" />
            </h1>

            <Reveal delay={0.22}>
              <p className="hero-band">&amp; {SITE.name}</p>
            </Reveal>

            <Reveal delay={0.3}>
              <p className="hero-sub">{SITE.tagline}</p>
            </Reveal>

            <Reveal delay={0.38}>
              <div className="hero-actions">
                <Magnetic strength={7}>
                  <Link href="/nmor-na-kesu" className="btn btn-solid">
                    <span>Explore the album</span>
                  </Link>
                </Magnetic>
                <Link href="/contact" className="btn">
                  <span>Book the band</span>
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.46}>
              <div className="hero-stats">
                {STATS.map((s) => (
                  <div className="hero-stat" key={s.label}>
                    <b>
                      <NumberRoll value={s.value} />
                    </b>
                    <span>{s.label}</span>
                    <small>{s.note}</small>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="hero-visual">
            <Reveal delay={0.12} y={20}>
              <figure className="hero-portrait">
                <Image
                  src="/images/prince-udorji-achuka.webp"
                  alt="Prince Udorji Achuka, founder and bandleader of De Ezenwata Dance Band of Africa"
                  fill
                  priority
                  sizes="(max-width: 1000px) 92vw, 460px"
                  quality={95}
                  style={{ objectFit: "cover", objectPosition: "50% 18%" }}
                />
              </figure>
            </Reveal>
            <span className="hero-caption">
              Prince Udorji Achuka <i /> Founder &amp; bandleader
            </span>
          </div>
        </div>

        <div className="hero-scroll" aria-hidden="true">
          <i />
          Scroll to explore
        </div>
      </section>

      <Marquee />

      {/* ------------------------------------------------------- ALBUM LAUNCH */}
      <section className="section launch" aria-labelledby="launch-title">
        <div className="shell launch-grid">
          <Reveal className="launch-art" y={34}>
            <div className="launch-art-frame">
              <span className="launch-badge">Out 12 · 12 · 26</span>
              <Image
                src={ALBUM.cover}
                alt={`Album cover: ${ALBUM.title} by ${SITE.artist}`}
                fill
                sizes="(max-width: 1000px) 92vw, 44vw"
                quality={88}
              />
            </div>
            <Image
              className="launch-disc"
              src={ALBUM.disc}
              alt=""
              width={420}
              height={420}
              aria-hidden="true"
              priority={false}
            />
          </Reveal>

          <div className="launch-copy">
            <Reveal>
              <span className="eyebrow">The new album</span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="launch-title" id="launch-title">
                <span>{SITE.shortName}</span>
                Nmor
                <br />
                Na Kesu
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <div className="launch-meta">
                <span>
                  Release <b>{ALBUM.releaseDateLabel}</b>
                </span>
                <span>
                  Format <b>{ALBUM.format}</b>
                </span>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="lede">{ALBUM.blurb}</p>
            </Reveal>
            <Reveal delay={0.26} className="launch-countdown">
              <Countdown iso={ALBUM.releaseDate} label={`Countdown to ${ALBUM.title}`} />
            </Reveal>
            <Reveal delay={0.32}>
              <div className="hero-actions">
                <Magnetic strength={7}>
                  <Link href="/nmor-na-kesu" className="btn btn-solid">
                    <span>Album details</span>
                  </Link>
                </Magnetic>
                <Link href="/music" className="btn">
                  <span>Hear the earlier EPs</span>
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------- INTRO */}
      <section className="section" aria-labelledby="intro-title">
        <div className="shell split">
          <Reveal>
            <span className="eyebrow">A cultural legacy</span>
            <h2 className="h2" id="intro-title" style={{ marginTop: 22 }}>
              <HoverWords text="A timeless sound." />
              <br />
              <span className="accent">
                <HoverWords text="A living heritage." />
              </span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="stack">
              <p className="lede">
                Welcome to the official home of {SITE.artist} and {SITE.name} — a musical
                identity rooted in Ukwuani culture and carried forward through rhythm, performance
                and tradition.
              </p>
              <p className="lede">
                From ceremony halls across Delta State to the studio, the band&rsquo;s music holds a
                community&rsquo;s stories in highlife horns, talking drums and a voice built to carry
                them.
              </p>
              <Link href="/band" className="btn btn-ghost link-arrow">
                <span>Discover the band</span>
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M7 17 17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------------------------------------------------- HERITAGE */}
      <section className="section-tight heritage" aria-labelledby="heritage-title">
        <CulturalIcon name="palm" size={300} className="mark-watermark heritage-watermark" />
        <Beam />
        <div className="shell">
          <Reveal>
            <span className="eyebrow">The symbolism</span>
            <h2 className="h2" id="heritage-title" style={{ marginTop: 20 }}>
              Every sound has a
              <br />
              <span className="accent">meaning.</span>
            </h2>
            <p className="lede" style={{ marginTop: 14, maxWidth: "62ch" }}>
              Ukwuani music is not decoration. Each instrument and each symbol on this site is
              drawn from the life of the community the band plays for.
            </p>
          </Reveal>
          <div className="mark-grid heritage-grid">
            {HERITAGE.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.05}>
                <TiltCard className="mark-card" max={6}>
                  <span className="mark-frame">
                    <CulturalIcon name={item.mark} size={26} />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------- SERVICES */}
      <section className="section-tight" aria-labelledby="svc-title">
        <div className="shell">
          <Reveal>
            <span className="eyebrow">Bookings</span>
            <h2 className="h2" id="svc-title" style={{ marginTop: 20 }}>
              The band, for your occasion.
            </h2>
          </Reveal>
          <StaggerGroup className="svc-grid">
            {SERVICES.map((s, i) => (
              <StaggerItem key={s.title}>
                <TiltCard className="card svc svc-card" max={5}>
                  <span className="svc-num mono">{String(i + 1).padStart(2, "0")}</span>
                  <span className="mark-frame svc-mark">
                    <CulturalIcon name={SERVICE_ICONS[s.icon] ?? "spark"} size={24} />
                  </span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </TiltCard>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* ------------------------------------------------------------ GALLERY */}
      <section className="section" aria-labelledby="gal-title">
        <div className="shell gallery-preview">
          <Reveal>
            <Carousel slides={SLIDES} aspect="1 / 1" sizes="(max-width: 1000px) 92vw, 52vw" />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="stack">
              <span className="eyebrow">The archive</span>
              <h2 className="h2" id="gal-title">
                People, places,
                <br />
                <span className="accent">and the music between.</span>
              </h2>
              <p className="lede">
                Photographs, artwork and moments from the band&rsquo;s journey. Drag the frame, or
                use the arrows — the archive grows as new material arrives.
              </p>
              <Link href="/gallery" className="btn">
                <span>Open the gallery</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* --------------------------------------------------------- LISTEN NOW - */}
      <section className="section-tight" aria-labelledby="listen-title">
        <div className="shell">
          <div className="listen-head">
            <div>
              <Reveal>
                <span className="eyebrow">Now playing</span>
                <h2 className="h2" id="listen-title" style={{ marginTop: 18 }}>
                  Hear him now.
                </h2>
                <p className="lede" style={{ marginTop: 12 }}>
                  {tracks.length} {tracks.length === 1 ? "song streams" : "songs stream"} straight
                  from the band&rsquo;s official Audiomack profile — press play, no download. New
                  uploads appear here on their own.
                </p>
              </Reveal>
            </div>
            <Reveal delay={0.1}>
              <Link href="/music" className="btn btn-ghost link-arrow">
                <span>Open the catalogue</span>
                <CulturalIcon name="arrow-up-right" size={15} strokeWidth={1.6} />
              </Link>
            </Reveal>
          </div>

          <div className="listen-grid">
            {tracks.map((t, i) => (
              <Reveal key={t.slug} delay={i * 0.06}>
                <Link className="listen-card" href="/music">
                  <CinemaWipe className="listen-art">
                    <Image
                      src={t.cover}
                      alt={`${t.title} — cover art`}
                      width={600}
                      height={600}
                      sizes="(max-width: 720px) 42vw, 150px"
                    />
                    <span className="listen-play" aria-hidden="true">
                      <CulturalIcon name="play" size={15} />
                    </span>
                  </CinemaWipe>
                  <span className="listen-meta">
                    <b>{t.title}</b>
                    <small>
                      {t.release}
                      {t.duration ? ` · ${t.duration}` : ""}
                    </small>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- QUOTE ----- */}
      <section className="section-tight" aria-label="About the founder">
        <div className="shell">
          <Parallax distance={30}>
            <Reveal>
              <blockquote className="quote">
                &ldquo;The voice of Ukwuani heritage — <em>a living tradition</em>, not a
                memory.&rdquo;
              </blockquote>
            </Reveal>
          </Parallax>
          <Reveal delay={0.1}>
            <div className="quote-attrib">
              <i />
              {SITE.artist} · founder
            </div>
          </Reveal>
        </div>
      </section>

      {/* --------------------------------------------------------- FANS CLUB - */}
      <section className="section-tight fans-hero" style={{ paddingBlock: "clamp(44px,5vw,74px)" }} aria-labelledby="fans-title">
        <div className="shell split">
          <Reveal>
            <span className="eyebrow">The fans club</span>
            <h2 className="h2" id="fans-title" style={{ marginTop: 20 }}>
              Urorji Fans Club
              <br />
              <span className="accent">Worldwide.</span>
            </h2>
            <div className="fans-motto">
              <b>&ldquo;{FANS_CLUB.motto}&rdquo;</b>
              <span>{FANS_CLUB.mottoTranslation}</span>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="stack">
              <p className="lede">{FANS_CLUB.intro}</p>
              <div className="fans-join">
                <Link href="/fans-club" className="btn btn-solid">
                  <span>Join the club</span>
                </Link>
                <a className="btn" href={FANS_CLUB.whatsapp} target="_blank" rel="noopener noreferrer">
                  <BrandIcon icon="whatsapp" size={15} />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* --------------------------------------------------------- RELEASES --- */}
      <section className="section" aria-labelledby="rel-title">
        <div className="shell">
          <Reveal>
            <span className="eyebrow">Discography</span>
            <h2 className="h2" id="rel-title" style={{ marginTop: 20 }}>
              Releases
            </h2>
          </Reveal>
          <StaggerGroup className="release-grid">
            {RELEASES.map((r) => {
              const isUpcoming = r.title === ALBUM.title
                ? Date.now() < new Date(ALBUM.releaseDate).getTime()
                : r.status === "upcoming";
              return (
                <StaggerItem key={r.title}>
                <Link href={r.href} className="card release">
                  <div className="release-art">
                    {isUpcoming && (
                      <span className="badge launch-tag" style={{ background: "#f0d27d", color: "#12100a", border: 0 }}>
                        New
                      </span>
                    )}
                    {r.cover ? (
                      <Image src={r.cover} alt={`${r.title} cover`} fill sizes="(max-width: 760px) 92vw, 30vw" />
                    ) : (
                      <div className="release-art-empty">
                        <BrandIcon icon="audiomack" size={44} />
                      </div>
                    )}
                  </div>
                  <div className="release-body">
                    <span className="release-type">
                      {r.type} · {r.year}
                    </span>
                    <span className="release-title">{r.title}</span>
                    <span className="release-blurb">{r.blurb}</span>
                  </div>
                </Link>
              </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* ------------------------------------------------------------- SUPPORT */}
      <section className="section-tight support-hero" style={{ paddingBlock: "clamp(46px,5vw,80px)" }} aria-labelledby="support-title">
        <div className="shell split">
          <Reveal>
            <span className="eyebrow">Supporters</span>
            <h2 className="h2" id="support-title" style={{ marginTop: 20 }}>
              Keep the sound
              <br />
              <span className="accent">alive.</span>
            </h2>
            <p className="lede" style={{ marginTop: 16 }}>
              {SUPPORT.intro}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="stack">
              <span className="eyebrow">What it pays for</span>
              <div className="stack-tight" style={{ gap: 18 }}>
                {SUPPORT.reasons.map((r) => (
                  <div key={r.title} style={{ display: "grid", gap: 4, paddingBottom: 12, borderBottom: "1px solid var(--line-soft)" }}>
                    <b style={{ fontFamily: "var(--font-display), Georgia, serif", fontWeight: 500, fontSize: 17, color: "var(--gold-bright)" }}>
                      {r.title}
                    </b>
                    <span style={{ fontSize: 12.5, lineHeight: 1.8, color: "var(--muted)" }}>{r.body}</span>
                  </div>
                ))}
              </div>
              <div className="fans-join">
                <Link href="/support" className="btn btn-solid">
                  <span>Support the band</span>
                </Link>
                <Link href="/fans-club" className="btn">
                  <span>Join the fans club</span>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* --------------------------------------------------------- STREAMING -- */}
      <section className="section-tight" aria-labelledby="stream-title">
        <div className="shell">
          <Reveal>
            <span className="eyebrow">Listen</span>
            <h2 className="h2" id="stream-title" style={{ marginTop: 20 }}>
              Everywhere you listen.
            </h2>
          </Reveal>
          <div className="platforms">
            {STREAMING.map((s) => (
              <a
                key={s.label}
                className="platform"
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="platform-icon">
                  <BrandIcon icon={s.icon} size={18} />
                </span>
                <span className="platform-body">
                  <b>{s.label}</b>
                  <small>Official artist profile</small>
                </span>
                <svg className="platform-arrow" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <path d="M7 17 17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
