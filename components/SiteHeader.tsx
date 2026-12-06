"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X, Youtube, Music2 } from "lucide-react";
const links = [["The Band","/band"],["Founder","/founder"],["Music","/music"],["Videos","/videos"],["Gallery","/gallery"],["Events","/events"],["Contact","/contact"]];
const youtube="https://youtube.com/@ezenwantabandofafrica";
const tiktok="https://www.tiktok.com/@de_ezenwantabandofafrica";
export default function SiteHeader() {
  const [open,setOpen]=useState(false);
  return <header className="site-header"><div className="nav-wrap">
    <Link href="/" className="brand" onClick={()=>setOpen(false)}><span className="brand-mark">E</span><span><b>DE EZENWANTA</b><small>DANCE BAND OF AFRICA</small></span></Link>
    <nav className="desktop-nav">{links.map(([label,href])=><Link key={href} href={href}>{label}</Link>)}</nav>
    <div className="header-socials">
      <a className="nav-social" href={youtube} target="_blank" rel="noreferrer" aria-label="Official YouTube channel" title="YouTube"><Youtube size={18}/></a>
      <a className="nav-social" href={tiktok} target="_blank" rel="noreferrer" aria-label="Official TikTok profile" title="TikTok"><Music2 size={18}/></a>
    </div>
    <button className="menu-toggle" onClick={()=>setOpen(!open)} aria-label={open?"Close menu":"Open menu"}>{open?<X/>:<Menu/>}</button>
  </div>{open&&<nav className="mobile-nav">{links.map(([label,href])=><Link key={href} href={href} onClick={()=>setOpen(false)}>{label}</Link>)}<a href={youtube} target="_blank" rel="noreferrer">YouTube channel ↗</a><a href={tiktok} target="_blank" rel="noreferrer">TikTok profile ↗</a></nav>}</header>;
}
