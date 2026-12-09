import Link from "next/link";
import { NAV, SECONDARY_NAV, SITE, SOCIALS, STREAMING, CONTACT_CHANNELS } from "@/lib/site";
import { LEGAL_PAGES } from "@/lib/legal";
import { Wordmark } from "./Crest";
import { BrandIcon } from "./BrandIcon";
import { CulturalIcon } from "./CulturalIcon";
import { PaletteButton } from "./PaletteButton";

/**
 * The closing section.
 *
 * Three tiers, in descending weight: the call to action, the directory, and the
 * fine print. The whole thing is one grid so the baseline of the brand column
 * lines up with the link columns instead of floating, and the bottom bar is a
 * single row that wraps to two lines on phones rather than stacking into a tall
 * ragged block.
 */
export function SiteFooter() {
  const year = new Date().getFullYear();
  const audiomack = STREAMING.find((s) => s.icon === "audiomack");

  return (
    <footer className="ftr">
      <CulturalIcon name="ancilla" size={320} className="ftr-mark" />

      {/* ---------------------------------------------------------- call to action */}
      <div className="ftr-cta">
        <div className="shell ftr-cta-inner">
          <div className="ftr-cta-copy">
            <span className="eyebrow">Bookings &amp; enquiries</span>
            <h2 className="h2 ftr-cta-title">
              Bring the band
              <br />
              <span className="accent">to your celebration.</span>
            </h2>
            <p className="ftr-cta-note">
              Weddings, coronations, festivals and private ceremonies across Delta State and
              beyond. Management answers every enquiry.
            </p>
          </div>
          <div className="ftr-cta-actions">
            <Link href="/contact" className="btn btn-solid btn-block">
              <span>Book the band</span>
            </Link>
            <a
              href={`https://wa.me/${SITE.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-block"
            >
              <BrandIcon icon="whatsapp" size={16} />
              <span>WhatsApp the band</span>
            </a>
            {audiomack && (
              <a
                href={audiomack.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-block"
              >
                <BrandIcon icon="audiomack" size={16} />
                <span>Follow on Audiomack</span>
              </a>
            )}
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------- directory */}
      <div className="shell ftr-main">
        <div className="ftr-brand">
          <Wordmark orientation="stacked" />
          <p>{SITE.description}</p>
          <div className="ftr-contact">
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <a href={`tel:${SITE.phonePrimary}`}>{SITE.phonePrimary}</a>
            <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer">
              {SITE.address.street}, {SITE.address.locality}
            </a>
          </div>
          <PaletteButton />
          <div className="ftr-marks" aria-hidden="true">
            {(["talking-drum", "gong", "kola", "feather", "palm"] as const).map((mark) => (
              <span key={mark} className="ftr-mark-chip">
                <CulturalIcon name={mark} size={18} />
              </span>
            ))}
          </div>
        </div>

        <nav className="ftr-col" aria-label="Footer navigation">
          <h3>Explore</h3>
          {[...NAV.filter((n) => n.href !== "/"), ...SECONDARY_NAV].map((n) => (
            <Link key={n.href} href={n.href}>
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="ftr-col">
          <h3>Listen</h3>
          {STREAMING.slice(0, 5).map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
              {s.label}
            </a>
          ))}
        </div>

        <div className="ftr-col">
          <h3>Connect</h3>
          {CONTACT_CHANNELS.map((c) => (
            <a
              key={c.label}
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
            >
              {c.handle ?? c.label}
            </a>
          ))}
        </div>

        <div className="ftr-col ftr-legal">
          <h3>Legal</h3>
          {LEGAL_PAGES.map((page) => (
            <Link key={page.href} href={page.href}>
              {page.title}
            </Link>
          ))}
          <Link href="/contact">Contact the band</Link>
        </div>
      </div>

      {/* --------------------------------------------------------------- socials */}
      <div className="shell ftr-social-row">
        {[...SOCIALS, ...STREAMING.filter((s) => !SOCIALS.some((x) => x.href === s.href))].map((s) => (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className="ftr-social"
            aria-label={s.label}
          >
            <BrandIcon icon={s.icon} size={16} />
            <span>{s.label}</span>
          </a>
        ))}
      </div>

      {/* -------------------------------------------------------------- bottom bar */}
      <div className="ftr-bottom-wrap">
        <div className="shell ftr-bottom">
          <p className="ftr-copy">
            © {year} {SITE.name}
            <span className="ftr-dot" aria-hidden="true">·</span>
            Founded by {SITE.artist}
            <span className="ftr-dot" aria-hidden="true">·</span>
            {SITE.region}
          </p>
          <nav className="ftr-bottom-links" aria-label="Legal and site information">
            {LEGAL_PAGES.map((page) => (
              <Link key={page.href} href={page.href}>
                {page.title}
              </Link>
            ))}
            <a href="/sitemap.xml">Sitemap</a>
            {/*
              A plain anchor, not next/link.

              next/link prefetches on viewport entry, and /admin answers 401
              with a WWW-Authenticate header. That combination made the browser
              show its native "requires a username and password" dialog to
              ordinary visitors loading the public homepage — the prompt in the
              footer link's name, not an admin login. A bare anchor only
              requests the URL if the operator actually clicks it, and with
              prefetch off nothing is fetched in the background.
            */}
            <a href="/admin" rel="nofollow" data-prefetch="off">
              Management
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
