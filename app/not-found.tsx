import Link from "next/link";
import type { Metadata } from "next";
import "./pages.css";
import { NAV } from "@/lib/site";
import { Crest } from "@/components/site/Crest";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="nf">
      <div className="nf-ring" aria-hidden="true" />
      <div className="nf-ring" aria-hidden="true" />
      <div className="nf-ring" aria-hidden="true" />
      <div className="nf-inner">
        <Reveal y={12}>
          <Crest size={64} />
        </Reveal>
        <Reveal delay={0.06}>
          <span className="eyebrow eyebrow-flat">Off the set list</span>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="nf-code" aria-hidden="true">
            404
          </p>
        </Reveal>
        <Reveal delay={0.16}>
          <h1 className="h2" style={{ maxWidth: "18ch" }}>
            This page isn&rsquo;t <span className="accent">in the arrangement.</span>
          </h1>
        </Reveal>
        <Reveal delay={0.22}>
          <p className="lede" style={{ textAlign: "center", marginInline: "auto" }}>
            The link may be old, or the page may have moved. Everything else is still on stage.
          </p>
        </Reveal>
        <Reveal delay={0.28}>
          <div className="hero-actions" style={{ justifyContent: "center" }}>
            <Link href="/" className="btn btn-solid">
              <span>Back to the homepage</span>
            </Link>
            <Link href="/nmor-na-kesu" className="btn">
              <span>Nmor Na Kesu</span>
            </Link>
          </div>
        </Reveal>
        <Reveal delay={0.34}>
          <nav aria-label="Quick links" className="nf-links">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href}>
                {n.label}
              </Link>
            ))}
          </nav>
        </Reveal>
      </div>
    </section>
  );
}
