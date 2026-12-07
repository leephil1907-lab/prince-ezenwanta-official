import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import "../pages.css";
import { ALBUM, CONTACT_CHANNELS, FAQ, RELEASES, SERVICES, SITE, SOCIALS, STREAMING, VIDEOS } from "@/lib/site";
import { getCatalogue } from "@/lib/audiomack";
import { Crest } from "@/components/site/Crest";
import { BrandIcon } from "@/components/site/BrandIcon";
import { Reveal, StaggerGroup, StaggerItem, TextReveal } from "@/components/motion/Reveal";
import { AmbientLight, Beam, CinemaWipe, Drift, Rule, ScrollDrift } from "@/components/motion/Cinematic";
import { CulturalIcon, SERVICE_ICONS, type CulturalKey } from "@/components/site/CulturalIcon";
import { Carousel, type Slide } from "@/components/site/Carousel";
import { ContactForm } from "@/components/site/ContactForm";
import { TrackPlayer } from "@/components/site/TrackPlayer";
import { VideoEmbed } from "@/components/site/VideoEmbed";

type Section = { heading: string; body: string };

type Page = {
  title: string;
  accent: string;
  intro: string;
  sections: Section[];
  emblem?: "crest" | "stage" | "drum";
};

const PAGES: Record<string, Page> = {
  band: {
    title: "The Band",
    accent: "A sound rooted in heritage.",
    intro: `${SITE.name} is a full dance band built to carry Ukwuani music from ceremony to stage — founded and led by ${SITE.artist}.`,
    sections: [
      {
        heading: "Music as a living tradition",
        body: "The band's identity is tied to traditional Ukwuani music, cultural expression and the shared experience of live performance. The repertoire moves between highlife, ceremonial songs and dance-band standards, arranged for horns, guitars, bass, drums and traditional percussion.",
      },
      {
        heading: "A band with a founder",
        body: `${SITE.artist} founded ${SITE.name}. This official home gives the band its own identity while placing the founder at the centre of its story — the voice, the bandleader, the keeper of the repertoire.`,
      },
      {
        heading: "What the band plays",
        body: "Weddings, coronations, title-taking ceremonies, homecomings, cultural festivals and civic occasions. A reduced ensemble can be arranged for smaller venues; the full band is available for large celebrations across Delta State and beyond.",
      },
    ],
  },
  founder: {
    title: `About ${SITE.artist}`,
    accent: "Founder of the band.",
    intro: `${SITE.artist} is the founder, bandleader and voice of ${SITE.name}.`,
    sections: [
      {
        heading: "The person behind the name",
        body: "This profile is dedicated to the founder and the cultural work represented by the band. It grows with verified biographical detail, photographs, interviews and first-hand stories — added as the family and the band confirm them.",
      },
      {
        heading: "A legacy told accurately",
        body: "Rather than invent dates, awards or career milestones, this website leaves room for the real story to be documented properly. Where a detail is unconfirmed it stays unstated.",
      },
      {
        heading: "The voice",
        body: "Ukwuani music is conversational: a lead voice calls, the band answers, the hall joins. That exchange is the centre of what the band does, and it starts with the founder's voice.",
      },
    ],
  },
  music: {
    title: "Music & Discography",
    accent: "Listen to the sound of Ezenwata.",
    intro: `${ALBUM.title} is the 2026 album from ${SITE.artist} and ${SITE.name}. Earlier releases are streaming now.`,
    sections: [
      {
        heading: "Nmor Na Kesu — 2026",
        body: `${ALBUM.title} by ${SITE.artist} and ${SITE.name} is dated ${ALBUM.releaseDateLabel}. Release formats and platform availability are confirmed through the official artist profiles.`,
      },
      {
        heading: "Now playing on this site",
        body: "Explore the band's growing catalogue. Verified Audiomack uploads can be played directly on this site; additional titles are listed in the archive while their official audio links are being confirmed.",
      },
    ],
  },
  videos: {
    title: "Videos & Performances",
    accent: "The music lives in the moment.",
    intro: `Watch performance footage and follow updates from ${SITE.name} through the band's official channels.`,
    sections: [
      {
        heading: "The official channel",
        body: "Performance footage, music videos and other uploads are published through the band's official YouTube channel. Subscribe there for release-day uploads and live clips.",
      },
      {
        heading: "Short-form and social",
        body: "TikTok carries short performance clips and behind-the-scenes material. For booking-related video requests, use the contact page.",
      },
    ],
  },
  gallery: {
    title: "Gallery",
    accent: "Moments, people and the culture.",
    intro: "A growing visual archive of the band, its founder and its music.",
    sections: [
      {
        heading: "An authentic archive",
        body: "The current collection includes the official album artwork and a portrait of Prince Udorji Achuka. Performance photographs will be added as the family supplies and approves them, so the archive reflects real people and events.",
      },
      {
        heading: "Contribute to the collection",
        body: "If you hold photographs or footage of the band, use the contact page. Please include the event, the people shown and any photo credit so it can be archived correctly.",
      },
    ],
  },
  events: {
    title: "Events",
    accent: "Where the sound meets the people.",
    intro: `Information for organisers inviting ${SITE.name} to perform.`,
    sections: [
      {
        heading: "Upcoming appearances",
        body: "No public dates are published yet. Confirmed appearances appear here with the date, venue and organiser details once verified.",
      },
      {
        heading: "Booking the band",
        body: "For private celebrations, cultural programmes and public events, send an enquiry with your proposed date, location and event format. Management confirms availability and fees directly.",
      },
    ],
  },
  contact: {
    title: "Bookings & Contact",
    accent: "Start a conversation with the band.",
    intro:
      "For performance invitations, collaborations, media enquiries and general messages, contact the band directly.",
    sections: [],
  },
};

export function generateStaticParams() {
  return Object.keys(PAGES).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = PAGES[slug];
  if (!page) return { title: "Page not found" };
  return {
    title: page.title,
    description: page.intro,
    alternates: { canonical: `/${slug}` },
    openGraph: {
      title: `${page.title} · ${SITE.shortName}`,
      description: page.intro,
      url: `/${slug}`,
      images: [{ url: "/og/nmor-na-kesu-1200x630.jpg", width: 1200, height: 630, alt: `${SITE.shortName}` }],
    },
  };
}

const GALLERY_SLIDES: Slide[] = [
  {
    src: "/images/albums/nmor-na-kesu-cover.jpg",
    alt: "Prince Udorji Achuka on the Nmor Na Kesu album cover",
    title: "Nmor Na Kesu",
    caption: "Album artwork · 2026",
    focus: "center 26%",
  },
  {
    src: "/images/prince-udorji-achuka.webp",
    alt: "Portrait of Prince Udorji Achuka",
    title: "The founder",
    caption: "Portrait",
    focus: "center 20%",
  },
];

/** A cultural mark for each section, used as the hero watermark. */
const PAGE_MARKS: Record<string, CulturalKey> = {
  band: "talking-drum",
  founder: "feather",
  music: "horn",
  videos: "mask",
  gallery: "palm",
  events: "stage",
  contact: "gong",
};

/**
 * The catalogue is fetched live from Audiomack, so these pages revalidate
 * every 30 minutes — a new upload appears without a redeploy.
 */
export const revalidate = 60;

export default async function InfoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = PAGES[slug];
  if (!page) notFound();

  const words = page.title.split(" ");
  const last = words.pop();
  const first = words.join(" ");

  return (
    <>
      <section className="page-hero">
        <AmbientLight className="hero-ambient" />
        <CulturalIcon
          name={PAGE_MARKS[slug] ?? "ancilla"}
          size={420}
          strokeWidth={0.5}
          className="mark-watermark page-watermark"
        />
        <div className="shell page-hero-inner">
          <div>
            <Reveal y={10}>
              <span className="eyebrow eyebrow-flat">
                De Ezenwata / {slug}
              </span>
            </Reveal>
            <h1 className="page-hero-title">
              <TextReveal
                text={first ? `${first}\n${last}` : String(last)}
                lineClassName="hero-title-line"
              />
            </h1>
            <Reveal delay={0.16}>
              <p className="page-hero-accent">{page.accent}</p>
            </Reveal>
            <Reveal delay={0.22}>
              <p className="page-hero-lede">{page.intro}</p>
            </Reveal>
          </div>
          <Drift className="page-emblem" distance={10} duration={12}>
            <div aria-hidden="true">
              <Crest size={180} />
            </div>
          </Drift>
        </div>
      </section>

      {page.sections.length > 0 && (
        <section className="section-tight">
          <div className="shell rows">
            {page.sections.map((s, i) => (
              <Reveal className="row" key={s.heading} delay={i * 0.05}>
                <div className="row-num mono">{String(i + 1).padStart(2, "0")}</div>
                <div>
                  <h2>{s.heading}</h2>
                  <p>{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {slug === "music" && (
        <>
          <section className="section-tight">
            <div className="shell">
              <Reveal>
                <span className="eyebrow">Catalogue</span>
                <h2 className="h2" style={{ marginTop: 18 }}>
                  Listen now.
                </h2>
                <p className="lede" style={{ marginTop: 12 }}>
                  Search the catalogue, filter songs that are ready to stream, or browse the wider
                  archive. Verified Audiomack uploads play here; unlinked entries remain clearly
                  marked until their official recordings are confirmed.
                </p>
              </Reveal>
              <div className="sync-note">
                <span className="sync-dot" aria-hidden="true" />
                Official Audiomack uploads sync automatically. Archive entries are shown separately
                until a verified listening link is available.
              </div>
              <TrackPlayer tracks={await getCatalogue()} />
            </div>
          </section>

          <section className="section-tight">
            <div className="shell">
              <Reveal>
                <h2 className="h3">The new album</h2>
              </Reveal>
              <Reveal delay={0.06}>
                <Link href="/nmor-na-kesu" className="card" style={{ display: "grid", gap: 10, marginTop: 18, padding: 0, overflow: "hidden" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "minmax(0,180px) 1fr", alignItems: "center" }}>
                    <div style={{ position: "relative", aspectRatio: "1" }}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={ALBUM.cover} alt={`${ALBUM.title} cover`} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    </div>
                    <div style={{ padding: "18px 22px" }}>
                      <span className="release-type">Album · {ALBUM.year}</span>
                      <h3 className="release-title" style={{ fontSize: 26 }}>{ALBUM.title}</h3>
                      <p className="release-blurb">Release date: {ALBUM.releaseDateLabel}. Full release details and official streaming profiles.</p>
                    </div>
                  </div>
                </Link>
              </Reveal>

              <Reveal delay={0.12}>
                <h2 className="h3" style={{ marginTop: 52 }}>
                  Earlier releases
                </h2>
              </Reveal>
              <div className="release-grid">
                {RELEASES.filter((r) => r.status === "released").map((r) => (
                  <div className="card release" key={r.title}>
                    <div className="release-art release-art-empty">
                      <BrandIcon icon="audiomack" size={40} />
                    </div>
                    <div className="release-body">
                      <span className="release-type">
                        {r.type} · {r.year}
                      </span>
                      <span className="release-title">{r.title}</span>
                      <span className="release-blurb">{r.blurb}</span>
                    </div>
                  </div>
                ))}
              </div>

              <Reveal delay={0.14}>
                <h2 className="h3" style={{ marginTop: 52 }}>
                  Streaming profiles
                </h2>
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
                      <svg className="platform-arrow" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                        <path d="M7 17 17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </a>
                  </StaggerItem>
                ))}
              </StaggerGroup>

              <Reveal>
                <h2 className="h3" style={{ marginTop: 56, marginBottom: 18 }}>
                  Watch
                </h2>
              </Reveal>
              <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,280px),1fr))" }}>
                {VIDEOS.map((v) => (
                  <VideoEmbed key={v.id} id={v.id} title={v.title} note={v.note} />
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {slug === "videos" && (
        <section className="section-tight">
          <div className="shell">
            <Reveal>
              <span className="eyebrow">Watch</span>
              <h2 className="h2" style={{ marginTop: 18, marginBottom: 20 }}>
                Latest from the channel.
              </h2>
            </Reveal>
            <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,300px),1fr))" }}>
              {VIDEOS.map((v) => (
                <VideoEmbed key={v.id} id={v.id} title={v.title} note={v.note} />
              ))}
            </div>
          </div>
        </section>
      )}

      {slug === "gallery" && (
        <section className="section-tight">
          <div className="shell split">
            <Reveal>
              <Carousel slides={GALLERY_SLIDES} aspect="1 / 1" sizes="(max-width: 1000px) 92vw, 46vw" />
            </Reveal>
            <Reveal delay={0.1}>
              <div className="stack">
                <span className="eyebrow">Archive</span>
                <h2 className="h3">Photographs and artwork</h2>
                <p className="lede">
                  A growing set of images, starting with the album artwork. Real performance
                  photography is added as the band supplies it.
                </p>
                <div className="stack-tight">
                  {SOCIALS.filter((s) => s.icon === "youtube" || s.icon === "tiktok").map((s) => (
                    <a key={s.label} className="channel" href={s.href} target="_blank" rel="noopener noreferrer">
                      <span className="channel-icon">
                        <BrandIcon icon={s.icon} size={16} />
                      </span>
                      <span className="channel-body">
                        <b>{s.label}</b>
                        <small>{s.handle ?? "Official channel"}</small>
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {slug === "band" && (
        <section className="section-tight">
          <div className="shell">
            <Reveal>
              <span className="eyebrow">What the band plays</span>
            </Reveal>
            <StaggerGroup className="svc-grid">
              {SERVICES.map((s, i) => (
                <StaggerItem key={s.title}>
                  <article className="card svc">
                    <span className="svc-num mono">{String(i + 1).padStart(2, "0")}</span>
                    <h3>{s.title}</h3>
                    <p>{s.body}</p>
                  </article>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </section>
      )}

      {slug === "contact" && (
        <>
          <section className="section-tight">
            <div className="shell contact-grid">
              <Reveal>
                <span className="eyebrow">Enquire</span>
                <h2 className="h3" style={{ margin: "18px 0 8px" }}>
                  Send a booking enquiry
                </h2>
                <p className="lede" style={{ marginBottom: 22 }}>
                  Include your date, venue or city, event type and expected audience. Management
                  replies directly — usually within 48 hours.
                </p>
                <ContactForm />
              </Reveal>

              <Reveal delay={0.1}>
                <span className="eyebrow">Direct</span>
                <h2 className="h3" style={{ margin: "18px 0 14px" }}>
                  Reach the band
                </h2>
                <div className="contact-channels">
                  {CONTACT_CHANNELS.map((c) => (
                    <a
                      key={c.label}
                      className="channel"
                      href={c.href}
                      target={c.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                    >
                      <span className="channel-icon">
                        <BrandIcon icon={c.icon} size={16} />
                      </span>
                      <span className="channel-body">
                        <b>{c.label}</b>
                        <small>{c.handle}</small>
                      </span>
                    </a>
                  ))}
                </div>

                <div className="fans-join" style={{ marginTop: 18 }}>
                  <Link href="/fans-club" className="btn">
                    <span>Fans club</span>
                  </Link>
                  <Link href="/support" className="btn">
                    <span>Support</span>
                  </Link>
                </div>

                <div className="faq">
                  {FAQ.map((f) => (
                    <details key={f.q}>
                      <summary>{f.q}</summary>
                      <p>{f.a}</p>
                    </details>
                  ))}
                </div>
              </Reveal>
            </div>
          </section>
        </>
      )}

      {slug !== "contact" && (
        <section className="section-tight">
          <div className="shell" style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Link href="/nmor-na-kesu" className="btn btn-solid">
              <span>Nmor Na Kesu — the album</span>
            </Link>
            <Link href="/contact" className="btn">
              <span>Contact the band</span>
            </Link>
          </div>
        </section>
      )}
    </>
  );
}
