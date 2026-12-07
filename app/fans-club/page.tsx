import type { Metadata } from "next";
import Link from "next/link";
import "../pages.css";
import { FANS_CLUB, SITE, SOCIALS } from "@/lib/site";
import { Crest } from "@/components/site/Crest";
import { BrandIcon } from "@/components/site/BrandIcon";
import { Reveal, StaggerGroup, StaggerItem, TextReveal } from "@/components/motion/Reveal";
import { FansClubForm } from "@/components/site/FansClubForm";

export const metadata: Metadata = {
  title: `${FANS_CLUB.name} — fans club`,
  description: `${FANS_CLUB.name}. Motto: ${FANS_CLUB.motto}. Join the official worldwide fans club of ${SITE.artist} and ${SITE.name}.`,
  alternates: { canonical: "/fans-club" },
  openGraph: {
    title: `${FANS_CLUB.name}`,
    description: `${FANS_CLUB.motto} — ${FANS_CLUB.mottoTranslation}`,
    url: "/fans-club",
    images: [{ url: "/og/nmor-na-kesu-1200x630.jpg", width: 1200, height: 630, alt: FANS_CLUB.name }],
  },
};

const clubJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: FANS_CLUB.name,
  slogan: FANS_CLUB.motto,
  description: FANS_CLUB.intro,
  url: `${SITE.url}/fans-club`,
  parentOrganization: { "@type": "MusicGroup", name: SITE.name },
};

export default function FansClubPage() {
  return (
    <>
      <section className="fans-hero">
        <div className="shell page-hero-inner">
          <div>
            <Reveal y={10}>
              <span className="badge">Official fans club</span>
            </Reveal>
            <h1 className="page-hero-title" style={{ maxWidth: "16ch" }}>
              <TextReveal text={"Urorji Fans Club\nWorldwide"} lineClassName="hero-title-line" />
            </h1>

            <Reveal delay={0.16}>
              <div className="fans-motto">
                <b>&ldquo;{FANS_CLUB.motto}&rdquo;</b>
                <span>{FANS_CLUB.mottoTranslation}</span>
              </div>
            </Reveal>

            <Reveal delay={0.22}>
              <p className="page-hero-lede">{FANS_CLUB.intro}</p>
            </Reveal>

            <Reveal delay={0.28}>
              <div className="fans-join">
                <a
                  className="btn btn-solid"
                  href={FANS_CLUB.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <BrandIcon icon="whatsapp" size={16} />
                  <span>Join the club</span>
                </a>
                <a className="btn" href={FANS_CLUB.email}>
                  <BrandIcon icon="mail" size={16} />
                  <span>Apply by email</span>
                </a>
              </div>
            </Reveal>
          </div>

          <div className="page-emblem" aria-hidden="true">
            <Crest size={190} />
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------- BENEFITS --- */}
      <section className="section-tight">
        <div className="shell">
          <Reveal>
            <span className="eyebrow">Why join</span>
            <h2 className="h2" style={{ marginTop: 20 }}>
              What members get.
            </h2>
          </Reveal>
          <StaggerGroup className="fans-grid">
            {FANS_CLUB.benefits.map((b, i) => (
              <StaggerItem key={b.title}>
                <article className="card card-lit fans-benefit">
                  <span className="svc-num mono">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{b.title}</h3>
                  <p style={{ fontSize: 13, lineHeight: 1.8, color: "var(--muted)" }}>{b.body}</p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* --------------------------------------------------------- CHAPTERS - */}
      <section className="section-tight">
        <div className="shell">
          <Reveal>
            <span className="eyebrow">Chapters</span>
            <h2 className="h2" style={{ marginTop: 20 }}>
              One family, many places.
            </h2>
            <p className="lede" style={{ marginTop: 14 }}>
              Every chapter runs its own meet-ups and listens together. If your city is not listed,
              start it — the club will list it here.
            </p>
          </Reveal>
          <StaggerGroup className="chapters">
            {FANS_CLUB.chapters.map((c) => (
              <StaggerItem key={c.name}>
                <div className="chapter">
                  <b>{c.name}</b>
                  <span>{c.note}</span>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* ----------------------------------------------------------- TIERS -- */}
      <section className="section-tight">
        <div className="shell">
          <Reveal>
            <span className="eyebrow">Membership</span>
            <h2 className="h2" style={{ marginTop: 20 }}>
              Choose how you carry it.
            </h2>
            <p className="lede" style={{ marginTop: 14 }}>
              Joining the club is free. Gold and Patron are optional paid support levels; payment is arranged
              directly with the club after your application is reviewed. No online checkout is provided.
            </p>
          </Reveal>
          <div className="tiers">
            {FANS_CLUB.tiers.map((t) => (
              <Reveal key={t.name}>
                <article className="card tier" data-featured={("featured" in t && t.featured) || undefined}>
                  {"featured" in t && t.featured && <span className="tier-flag">Most chosen</span>}
                  <div>
                    <h3>{t.name}</h3>
                    <p className="offer-note" style={{ marginTop: 6 }}>
                      {t.note}
                    </p>
                  </div>
                  <div className="tier-price">
                    {t.price}
                    <small>{t.price === "Free" ? "No card needed" : "Renews annually"}</small>
                  </div>
                  <ul className="tier-perks">
                    {t.perks.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                  <a
                    className={`btn ${"featured" in t && t.featured ? "btn-solid" : ""} btn-block`}
                    href={FANS_CLUB.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>Join as {t.name}</span>
                  </a>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="small" style={{ marginTop: 18, color: "var(--muted-2)" }}>
            Membership applications are reviewed by the club. Paid membership is handled manually; this site
            does not collect card or bank payments. Only use payment instructions confirmed through
            the band&rsquo;s official WhatsApp contact.
          </p>
        </div>
      </section>

      {/* ------------------------------------------------------------ WALL --- */}
      {FANS_CLUB.wall.length > 0 && (
        <section className="section-tight">
          <div className="shell">
            <Reveal>
              <span className="eyebrow">Supporters</span>
              <h2 className="h3" style={{ marginTop: 18 }}>
                The wall
              </h2>
            </Reveal>
            <div className="wall">
              {FANS_CLUB.wall.map((w) => (
                <div className="wall-item" key={w.name}>
                  <b>{w.name}</b>
                  <span>{w.place}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ------------------------------------------------------------ JOIN --- */}
      <section className="section-tight">
        <div className="shell contact-split">
          <Reveal>
            <span className="eyebrow">Join</span>
            <h2 className="h3" style={{ margin: "18px 0 8px" }}>
              Become a member
            </h2>
            <p className="lede" style={{ marginBottom: 22 }}>
              Submit your application and the club will contact you using the details provided. Prefer to talk?
              The WhatsApp button above reaches the club directly.
            </p>
            <FansClubForm />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="card card-lit" style={{ display: "grid", gap: 14 }}>
              <h3 style={{ fontSize: 20 }}>The motto</h3>
              <p style={{ fontFamily: "var(--font-display), Georgia, serif", fontStyle: "italic", fontSize: 22, color: "var(--gold-bright)", lineHeight: 1.4 }}>
                &ldquo;{FANS_CLUB.motto}&rdquo;
              </p>
              <p style={{ fontSize: 13, lineHeight: 1.8, color: "var(--muted)" }}>
                {FANS_CLUB.mottoTranslation} It is the rule the club is built on: no member carries
                the music alone.
              </p>
              <div className="fans-join" style={{ marginTop: 4 }}>
                <a className="btn" href={FANS_CLUB.whatsapp} target="_blank" rel="noopener noreferrer">
                  <BrandIcon icon="whatsapp" size={15} />
                  <span>WhatsApp the club</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------------------------------------------------- FOLLOW --- */}
      <section className="section-tight">
        <div className="shell">
          <Reveal>
            <span className="eyebrow">Stay close</span>
            <h2 className="h3" style={{ marginTop: 18 }}>
              Follow the band
            </h2>
          </Reveal>
          <div className="platforms">
            {SOCIALS.map((s) => (
              <a key={s.label} className="platform" href={s.href} target="_blank" rel="noopener noreferrer">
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
            ))}
          </div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 28 }}>
            <Link href="/nmor-na-kesu" className="btn btn-solid">
              <span>Nmor Na Kesu — the album</span>
            </Link>
            <Link href="/support" className="btn">
              <span>Support the band</span>
            </Link>
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(clubJsonLd) }} />
    </>
  );
}
