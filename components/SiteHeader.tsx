"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X, Youtube } from "lucide-react";
const links = [["The Band","/band"],["Founder","/founder"],["Music","/music"],["Videos","/videos"],["Gallery","/gallery"],["Events","/events"],["Contact","/contact"]];
export default function SiteHeader() {
  const [open,setOpen]=useState(false);
  return <header className="site-header"><div className="nav-wrap">
    <Link href="/" className="brand" onClick={()=>setOpen(false)}><span className="brand-mark">E</span><span><b>DE EZENWANTA</b><small>DANCE BAND OF AFRICA</small></span></Link>
    <nav className="desktop-nav">{links.map(([label,href])=><Link key={href} href={href}>{label}</Link>)}</nav>
    <a className="nav-social" href="https://youtube.com/@ezenwantabandofafrica" target="_blank" rel="noreferrer" aria-label="YouTube"><Youtube size={18}/></a>
    <button className="menu-toggle" onClick={()=>setOpen(!open)} aria-label={open?"Close menu":"Open menu"}>{open?<X/>:<Menu/>}</button>
  </div>{open&&<nav className="mobile-nav">{links.map(([label,href])=><Link key={href} href={href} onClick={()=>setOpen(false)}>{label}</Link>)}<a href="https://youtube.com/@ezenwantabandofafrica" target="_blank" rel="noreferrer">YouTube channel ↗</a></nav>}</header>;
}