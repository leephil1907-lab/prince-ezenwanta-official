import type { Metadata } from "next";
import "@/app/pages.css";
import { SITE } from "@/lib/site";
import { TERMS } from "@/lib/legal";
import { LegalDoc } from "@/components/site/LegalDoc";

export const metadata: Metadata = {
  title: "Terms of use",
  description: "The rules for using this site, booking the band and joining the fans club.",
  alternates: { canonical: "/terms" },
  robots: { index: true, follow: true },
};

export default function Page() {
  const page = TERMS;
  return (
    <>
      <section className="page-hero legal-hero">
        <div className="shell">
          <span className="eyebrow eyebrow-flat">Legal</span>
          <h1 className="page-title">Terms of use</h1>
          <p className="legal-lede">The rules for using this site, booking the band and joining the fans club.</p>
          <p className="legal-stamp">
            Last updated {page.updated} · {SITE.shortName}
          </p>
        </div>
      </section>
      <LegalDoc page={page} />
    </>
  );
}
