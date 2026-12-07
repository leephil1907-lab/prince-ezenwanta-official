import Link from "next/link";
import { NAV, SITE, SOCIALS, STREAMING } from "@/lib/site";
import { LEGAL_PAGES } from "@/lib/legal";
import { Wordmark } from "./Crest";
import { BrandIcon } from "./BrandIcon";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer-compact">
      <div className="site-footer-main">
        <div className="site-footer-brand">
          <Link href="/" aria-label="Back to home"><Wordmark orientation="stacked" /></Link>
          <p>Ukwuani highlife. Living heritage.</p>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </div>
        <nav className="site-footer-links" aria-label="Explore">
          <b>Explore</b>
          {NAV.filter((item) => item.href !== "/").slice(0, 6).map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
        </nav>
        <nav className="site-footer-links" aria-label="Listen">
          <b>Listen</b>
          {STREAMING.map((item) => <a className="footer-stream-link" key={item.label} href={item.href} target="_blank" rel="noopener noreferrer"><BrandIcon icon={item.icon} size={15} /> <span>{item.label}</span></a>)}
          <Link href="/contact">Bookings</Link>
        </nav>
        <div className="site-footer-connect">
          <b>Connect</b>
          <div className="site-footer-socials">
            {SOCIALS.map((item) => <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer" aria-label={item.label} title={item.label}><BrandIcon icon={item.icon} size={17} /></a>)}
          </div>
          <a href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent("Hello, I found the official Ezenwata website and would like to connect with the band.")}`} target="_blank" rel="noopener noreferrer" className="site-footer-whatsapp"><BrandIcon icon="whatsapp" size={16} /> <span>Chat with the band on WhatsApp</span> <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div className="site-footer-bottom">
        <span>© {year} {SITE.shortName}</span>
        <span>{SITE.region}</span>
        <nav aria-label="Legal">{LEGAL_PAGES.map((item) => <Link key={item.href} href={item.href}>{item.title}</Link>)}</nav>
      </div>
    </footer>
  );
}
