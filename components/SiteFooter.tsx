import Link from "next/link";
import { Youtube, ArrowUpRight, Mail, Music2 } from "lucide-react";
const links=[
  {label:"YouTube",href:"https://youtube.com/@ezenwantabandofafrica",Icon:Youtube},
  {label:"TikTok",href:"https://www.tiktok.com/@de_ezenwantabandofafrica",Icon:Music2},
  {label:"Audiomack",href:"https://audiomack.com/ezenwatadancebandofafrica",Icon:Music2},
  {label:"Email",href:"mailto:princeudorjiezenwata@gmail.com",Icon:Mail}
];
export default function SiteFooter(){return <footer className="site-footer"><div className="footer-top"><div><div className="brand footer-brand"><span className="brand-mark">E</span><span><b>DE EZENWANTA</b><small>DANCE BAND OF AFRICA</small></span></div><p>Traditional music. Living heritage.<br/>A sound that brings people together.</p></div><div className="footer-links"><Link href="/band">The Band</Link><Link href="/founder">Founder</Link><Link href="/music">Music</Link><Link href="/videos">Videos</Link><Link href="/gallery">Gallery</Link><Link href="/contact">Bookings</Link></div><div className="footer-social" aria-label="Official links">{links.map(({label,href,Icon})=><a key={label} href={href} target={href.startsWith("mailto:")?undefined:"_blank"} rel={href.startsWith("mailto:")?undefined:"noreferrer"} aria-label={label} title={label}><Icon size={19}/></a>)}</div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} De Ezenwanta Dance Band of Africa</span><span>Founded by Prince Udorji Achuka</span></div></footer>}
