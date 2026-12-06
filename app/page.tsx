import Link from "next/link";
import { ArrowUpRight, Play, Music2, Youtube, CalendarDays, Menu, Headphones } from "lucide-react";

const links = [
  ["LEGACY","/band"],["MUSIC","/music"],["VIDEOS","/videos"],["GALLERY","/gallery"],["EVENTS","/events"],["CONTACT","/contact"]
] as const;

export default function Home() {
  return <main className="legacy-home">
    <section className="legacy-hero">
      <div className="legacy-photo" role="img" aria-label="Portrait of Prince Udorji Achuka" />
      <div className="legacy-photo-shade" />
      <div className="legacy-hero-content">
        <div className="legacy-eyebrow"><span/> THE OFFICIAL WEBSITE</div>
        <h1><span>PRINCE UDORJI</span><strong>ACHUKA</strong><i>&amp; DE EZENWANTA<br/>DANCE BAND OF AFRICA</i></h1>
        <p className="legacy-tagline">The Voice of Ukwuani Heritage.</p>
        <p className="legacy-description">Traditional music. Living heritage. A sound that brings people together.</p>
        <div className="legacy-actions">
          <Link href="/music" className="legacy-btn legacy-btn-primary"><Headphones size={17}/> Listen Now</Link>
          <Link href="/contact" className="legacy-btn legacy-btn-outline"><CalendarDays size={17}/> Book the Band</Link>
        </div>
        <div className="legacy-proof">
          <div><span>01</span><small>THE FOUNDER</small></div>
          <div><span>02</span><small>THE MUSIC</small></div>
          <div><span>03</span><small>THE HERITAGE</small></div>
        </div>
      </div>
      <div className="legacy-hero-caption"><span>PRINCE UDORJI ACHUKA</span><i/> FOUNDER · DE EZENWANTA</div>
      <div className="legacy-scroll">SCROLL TO EXPLORE <span>↓</span></div>
    </section>
    <section className="legacy-intro">
      <div className="legacy-kicker">A CULTURAL LEGACY</div>
      <div className="legacy-intro-grid"><h2>A timeless sound.<br/><em>A living heritage.</em></h2><div><p>Welcome to the official home of Prince Udorji Achuka and De Ezenwanta Dance Band of Africa — a musical identity rooted in Ukwuani culture and carried forward through rhythm, performance and tradition.</p><Link href="/band" className="legacy-text-link">Discover the legacy <ArrowUpRight size={16}/></Link></div></div>
    </section>
    <section className="legacy-discover">
      <div className="legacy-kicker">EXPLORE THE WORLD OF EZENWANTA</div>
      <div className="legacy-discover-grid">
        <Link href="/music"><Music2/><span>01 / MUSIC</span><b>Listen to the legacy</b><ArrowUpRight/></Link>
        <Link href="/videos"><Youtube/><span>02 / VIDEOS</span><b>See the band in motion</b><ArrowUpRight/></Link>
        <Link href="/contact"><CalendarDays/><span>03 / BOOKINGS</span><b>Bring the band to your event</b><ArrowUpRight/></Link>
      </div>
    </section>
    <section className="legacy-connect"><div><div className="legacy-kicker">KEEP THE RHYTHM CLOSE</div><h2>Stay connected<br/><em>to the legacy.</em></h2></div><div className="legacy-connect-links"><a href="https://youtube.com/@ezenwantabandofafrica" target="_blank" rel="noreferrer"><Youtube/> YouTube <ArrowUpRight/></a><a href="https://www.tiktok.com/@de_ezenwatabandofafrica" target="_blank" rel="noreferrer"><Music2/> TikTok <ArrowUpRight/></a><a href="https://audiomack.com/ezenwatadancebandofafrica" target="_blank" rel="noreferrer"><Music2/> Audiomack <ArrowUpRight/></a></div></section>
  </main>;
}
