import Link from "next/link";
import { NAV, SECONDARY_NAV, SITE, SOCIALS, STREAMING, CONTACT_CHANNELS } from "@/lib/site";
import { LEGAL_PAGES } from "@/lib/legal";
import { Wordmark } from "./Crest";
import { BrandIcon } from "./BrandIcon";
import { CulturalIcon } from "./CulturalIcon";
import { PaletteButton } from "./PaletteButton";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="ftr">
      <CulturalIcon name="ancilla" size={320} className="ftr-mark" />
      <div className="ftr-cta">
        <div className="shell ftr-cta-inner">
          <h2 className="h2">
            Bring the band
            <br />
            <span className="accent">to your celebration.</span>
          </h2>
          <div className="ftr-cta-actions">
            <Link href="/contact" className="btn btn-solid">
              <span>Book the band</span>
            </Link>
            <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener noreferrer" className="btn">
              <BrandIcon icon="whatsapp" size={16} />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      <div className="shell ftr-main">
        <div className="ftr-brand">
          <Wordmark orientation="stacked" />
          <p>{SITE.description}</p>
          <a className="ftr-mail" href={`mailto:${SITE.email}`}>
            {SITE.email}
          </a>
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

        <div className="ftr-col ftr-legal">
          <h3>Legal</h3>
          {LEGAL_PAGES.map((page) => (
            <Link key={page.href} href={page.href}>
              {page.title}
            </Link>
          ))}
          <Link href="/contact">Contact the band</Link>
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
      </div>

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
            <BrandIcon icon={s.icon} size={17} />
            <span>{s.label}</span>
          </a>
        ))}
      </div>

      <div className="shell ftr-bottom">
        <span>
          © {year} {SITE.name}
        </span>
        <span>
          Founded by {SITE.artist} · {SITE.region}
        </span>
        <nav className="ftr-bottom-links" aria-label="Legal and site information">
          {LEGAL_PAGES.map((page) => (
            <Link key={page.href} href={page.href}>
              {page.title}
            </Link>
          ))}
          <a href="/sitemap.xml">Sitemap</a>
        </nav>
      </div>
    </footer>
  );
}
