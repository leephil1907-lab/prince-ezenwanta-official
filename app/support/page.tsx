import type { Metadata } from "next";
import Link from "next/link";
import "../pages.css";
import { SITE, SUPPORT, FANS_CLUB, STREAMING } from "@/lib/site";
import { getCatalogue } from "@/lib/audiomack";
import { Crest } from "@/components/site/Crest";
import { BrandIcon } from "@/components/site/BrandIcon";
import { Reveal, StaggerGroup, StaggerItem, TextReveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Support the music",
  description: `Support ${SITE.artist} and ${SITE.name} — help fund recordings, keep the band on the road, and carry Ukwuani music to the next generation.`,
  alternates: { canonical: "/support" },
  openGraph: {
    title: `${SITE.name} — support the music`,
    description: SUPPORT.intro,
    url: "/support",
    images: [{ url: "/og/og-default.jpg", width: 1200, height: 630, alt: SITE.name }],
  },
};

const AMOUNTS = ["₦2,000", "₦5,000", "₦10,000", "₦25,000", "₦50,000"];

export const revalidate = 1800;

export default async function SupportPage() {
  const tracks = await getCatalogue();
  const hasBank =
    SUPPORT.bank.bankName && SUPPORT.bank.accountName && SUPPORT.bank.accountNumber;

  return (
    <>
      <section className="support-hero">
        <div className="shell page-hero-inner">
          <div>
            <Reveal y={10}>
              <span className="badge">Supporters</span>
            </Reveal>
            <h1 className="page-hero-title">
              <TextReveal text={"Support\nthe music"} lineClassName="hero-title-line" />
            </h1>
            <Reveal delay={0.16}>
              <p className="page-hero-accent">Every contribution goes into the sound.</p>
            </Reveal>
            <Reveal delay={0.22}>
              <p className="page-hero-lede">{SUPPORT.intro}</p>
            </Reveal>
            <Reveal delay={0.28}>
              <div className="fans-join">
                <a
                  className="btn btn-solid"
                  href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(
                    "Hello — I would like to support the band."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <BrandIcon icon="whatsapp" size={16} />
                  <span>Talk to the band</span>
                </a>
                <Link href="/music" className="btn">
                  <span>Listen first</span>
                </Link>
              </div>
            </Reveal>
          </div>
          <div className="page-emblem" aria-hidden="true">
            <Crest size={190} />
          </div>
        </div>
      </section>

      {/* --------------------------------------------------- WHERE IT GOES --- */}
      <section className="section-tight">
        <div className="shell">
          <Reveal>
            <span className="eyebrow">Where it goes</span>
            <h2 className="h2" style={{ marginTop: 20 }}>
              Money into music, not overheads.
            </h2>
          </Reveal>
          <StaggerGroup className="support-grid">
            {SUPPORT.reasons.map((r, i) => (
              <StaggerItem key={r.title}>
                <article className="card card-lit support-card">
                  <span className="svc-num mono">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{r.title}</h3>
                  <p>{r.body}</p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* --------------------------------------------------------- GIVING --- */}
      <section className="section-tight">
        <div className="shell give">
          <Reveal>
            <span className="eyebrow">How to give</span>
            <h2 className="h3" style={{ margin: "18px 0 10px" }}>
              Direct transfer
            </h2>
            <p className="lede" style={{ marginBottom: 18 }}>
              The simplest way to support the band. Send a transfer directly and message the band
              so you can be thanked and named on the supporters wall.
            </p>

            {hasBank ? (
              <div className="bank">
                <div className="bank-row">
                  <span>Bank</span>
                  <b>{SUPPORT.bank.bankName}</b>
                </div>
                <div className="bank-row">
                  <span>Account name</span>
                  <b>{SUPPORT.bank.accountName}</b>
                </div>
                <div className="bank-row">
                  <span>Account number</span>
                  <b>{SUPPORT.bank.accountNumber}</b>
                </div>
              </div>
            ) : (
              <div className="bank">
                <p className="bank-pending">
                  Verified bank details are being confirmed with the band and will be published
                  here. Until then, support is arranged directly through the band&rsquo;s official
                  WhatsApp — never send money to any account that did not come from this page.
                </p>
                <a
                  className="btn btn-solid btn-block"
                  href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(
                    "Hello — I would like to support the band."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <BrandIcon icon="whatsapp" size={15} />
                  <span>Request the account details</span>
                </a>
              </div>
            )}

            {/*
              This page is the one place a visitor is asked to send money, so it
              carries the warning itself rather than relying on them having read
              it elsewhere. The number is the only WhatsApp the band uses, and it
              is stated as such — a common fraud is a copy of a site like this
              with a different number swapped in.
            */}
            <div className="callout" style={{ marginTop: 20 }}>
              <h3>Before you send anything</h3>
              <p>
                Support is only ever arranged through the number on this page,{" "}
                <strong>+234 802 497 1357</strong>. The band will never message you first asking
                for a payment, and will never ask for a gift card, crypto or a transfer to a
                different name. If the account name does not match De Eze Ewenwata Dance Band of
                Africa or Prince Udorji Achuka, stop and message the band directly to confirm.
              </p>
            </div>

            <div className="amounts" style={{ marginTop: 16 }}>
              {AMOUNTS.map((a) => (
                <span className="amount" key={a}>
                  {a}
                </span>
              ))}
            </div>
            <p className="thanks" style={{ marginTop: 18 }}>
              {SUPPORT.thanksNote}
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <span className="eyebrow">Other ways</span>
            <h2 className="h3" style={{ margin: "18px 0 10px" }}>
              Free ways to help
            </h2>
            <p className="lede" style={{ marginBottom: 18 }}>
              You do not have to spend money to make a difference. These cost nothing and matter
              enormously to a band&rsquo;s reach.
            </p>

            <div className="stack-tight">
              {STREAMING.map((s) => (
                <a key={s.label} className="channel" href={s.href} target="_blank" rel="noopener noreferrer">
                  <span className="channel-icon">
                    <BrandIcon icon={s.icon} size={16} />
                  </span>
                  <span className="channel-body">
                    <b>Follow on {s.label}</b>
                    <small>{s.note ?? "Official profile"}</small>
                  </span>
                </a>
              ))}
              <a className="channel" href={FANS_CLUB.whatsapp} target="_blank" rel="noopener noreferrer">
                <span className="channel-icon">
                  <BrandIcon icon="whatsapp" size={16} />
                </span>
                <span className="channel-body">
                  <b>Join {FANS_CLUB.shortName}</b>
                  <small>Share a track with one friend</small>
                </span>
              </a>
              <Link className="channel" href="/music">
                <span className="channel-icon">
                  <BrandIcon icon="audiomack" size={16} />
                </span>
                <span className="channel-body">
                  <b>Play a track today</b>
                  <small>
                    {tracks.length} songs are on the catalogue — {" "}
                    {tracks.map((t) => t.title).join(", ")}
                  </small>
                </span>
              </Link>
            </div>

            <div className="callout" style={{ marginTop: 24 }}>
              <h3>Transparency</h3>
              <p>
                Contributions are received by the band and used for recordings, equipment and
                performance costs. A short summary of what supporters funded will be published here
                so you can see exactly what your money built.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-tight">
        <div className="shell" style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <Link href="/nmor-na-kesu" className="btn btn-solid">
            <span>Nmor Na Kesu — the album</span>
          </Link>
          <Link href="/fans-club" className="btn">
            <span>Urorji Fans Club</span>
          </Link>
        </div>
      </section>
    </>
  );
}
