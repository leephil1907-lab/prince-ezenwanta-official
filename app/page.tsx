import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import "./pages.css";
import { ALBUM, RELEASES, SITE, STREAMING } from "@/lib/site";
import { BrandIcon } from "@/components/site/BrandIcon";

export const revalidate = 60;

export const metadata: Metadata = {
  title: `${SITE.artist} — Official Website`,
  description: `${SITE.artist} and ${SITE.name}. Discover the band, music, performances and the new album ${ALBUM.title}.`,
  alternates: { canonical: "/" },
};

const destinations = [
  { href: "/band", number: "01", title: "The Band", detail: "The sound, the musicians and the heritage" },
  { href: "/founder", number: "02", title: "The Founder", detail: "The story of Prince Udorji Achuka" },
  { href: "/music", number: "03", title: "Music", detail: "Albums, releases and listening" },
  { href: "/videos", number: "04", title: "Videos", detail: "Performances and official footage" },
  { href: "/gallery", number: "05", title: "Gallery", detail: "Portraits and visual archive" },
  { href: "/events", number: "06", title: "Events", detail: "Appearances and live bookings" },
];

export default function HomePage() {
  const upcoming = Date.now() < new Date(ALBUM.releaseDate).getTime();
  return (
    <div className="home-refined">
      <section className="home-hero" aria-labelledby="home-title">
        <div className="home-hero-image">
          <Image src="/images/prince-udorji-achuka.webp" alt="Prince Udorji Achuka, founder and bandleader" fill priority sizes="(max-width: 760px) 100vw, 54vw" quality={92} />
        </div>
        <div className="home-hero-shade" />
        <div className="home-hero-content">
          <span className="home-kicker">The official website · Abbi, Delta State</span>
          <h1 id="home-title">Prince Udorji<br />Achuka</h1>
          <p className="home-band-name">And De Eze Ewenwata Dance Band Of Africa</p>
          <p className="home-tagline">The Voice of Ukwuani Heritage</p>
          <div className="home-actions">
            <Link href="/music" className="home-button home-button-gold">Explore the music</Link>
            <Link href="/contact" className="home-button home-button-outline">Book the band</Link>
            <a href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent("Hello, I found the official Ezenwata website and would like to connect with the band.")}`} target="_blank" rel="noopener noreferrer" className="home-button home-button-whatsapp"><BrandIcon icon="whatsapp" size={17} /> WhatsApp the band</a>
          </div>
        </div>
        <div className="home-hero-index"><span>01</span><i /> Ukwuani highlife · Living heritage</div>
      </section>

      <section className="home-album" aria-labelledby="home-album-title">
        <Link href="/nmor-na-kesu" className="home-album-art" aria-label={`Explore ${ALBUM.title}`}>
          <Image src={ALBUM.cover} alt={`${ALBUM.title} album cover`} fill sizes="(max-width: 760px) 42vw, 300px" />
        </Link>
        <div className="home-album-copy">
          <span className="home-kicker">{upcoming ? `New album · ${ALBUM.releaseDateLabel}` : "Now available"}</span>
          <h2 id="home-album-title">{ALBUM.title}</h2>
          <p>{ALBUM.blurb}</p>
          <Link href="/nmor-na-kesu" className="home-text-link">Album details <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="home-album-mark" aria-hidden="true">2026</div>
      </section>

      <section className="home-explore" aria-labelledby="home-explore-title">
        <div className="home-section-heading">
          <div><span className="home-kicker">Explore the website</span><h2 id="home-explore-title">Discover Ezenwata.</h2></div>
          <p>Each part of the story has its own space. Choose where you want to begin.</p>
        </div>
        <div className="home-destination-grid">
          {destinations.map((item) => (
            <Link href={item.href} className="home-destination" key={item.href}>
              <span className="home-destination-number">{item.number}</span>
              <span className="home-destination-title">{item.title}</span>
              <span className="home-destination-detail">{item.detail}</span>
              <span className="home-destination-arrow" aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-booking">
        <div><span className="home-kicker">Live performances & enquiries</span><h2>Bring the sound<br />to your occasion.</h2></div>
        <div className="home-booking-side"><p>For cultural celebrations, weddings, ceremonies and event bookings, contact the band directly.</p><Link href="/contact" className="home-button home-button-gold">Contact & bookings</Link></div>
      </section>

      <section className="home-listen" aria-labelledby="home-listen-title">
        <div className="home-listen-heading">
          <span className="home-kicker">Official artist profiles</span>
          <h2 id="home-listen-title">Follow the music.<br /><em>Keep the culture moving.</em></h2>
          <p>Follow Prince Udorji Achuka and De Eze Ewenwata Dance Band Of Africa on the band's official streaming profiles. Stream releases, follow the artist pages and share the music.</p>
        </div>
        <div className="home-listen-actions">
          {STREAMING.filter((platform) => platform.icon === "boomplay" || platform.icon === "audiomack").map((platform) => (
            <a key={platform.label} href={platform.href} target="_blank" rel="noopener noreferrer" className={`home-platform-card home-platform-${platform.icon}`}>
              <span className="home-platform-mark"><BrandIcon icon={platform.icon} size={28} /></span>
              <span className="home-platform-copy"><small>Official artist profile</small><b>{platform.label}</b><span>{platform.icon === "boomplay" ? "Follow and stream on Boomplay" : "Listen and follow on Audiomack"}</span></span>
              <span className="home-platform-arrow" aria-hidden="true">↗</span>
            </a>
          ))}
          <a href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent("Hello, I found the official Ezenwata website and would like to connect with the band.")}`} target="_blank" rel="noopener noreferrer" className="home-platform-card home-platform-whatsapp">
            <span className="home-platform-mark"><BrandIcon icon="whatsapp" size={27} /></span>
            <span className="home-platform-copy"><small>Direct contact</small><b>WhatsApp</b><span>Message the band and management</span></span>
            <span className="home-platform-arrow" aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
    </div>
  );
}
