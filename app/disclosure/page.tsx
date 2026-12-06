import type { Metadata } from "next";
import "@/app/pages.css";
import { SITE } from "@/lib/site";
import { DISCLOSURE } from "@/lib/legal";
import { LegalDoc } from "@/components/site/LegalDoc";

export const metadata: Metadata = {
  title: "Disclosure",
  description: "How the band is funded, where contributions go, and the promises behind the claims.",
  alternates: { canonical: "/disclosure" },
  robots: { index: true, follow: true },
};

export default function Page() {
  const page = DISCLOSURE;
  return (
    <>
      <section className="page-hero legal-hero">
        <div className="shell">
          <span className="eyebrow eyebrow-flat">Disclosure</span>
          <h1 className="page-title">Disclosure</h1>
          <p className="legal-lede">How the band is funded, where contributions go, and the promises behind the claims.</p>
          <p className="legal-stamp">
            Last updated {page.updated} · {SITE.shortName}
          </p>
        </div>
      </section>
      <LegalDoc page={page} />
    </>
  );
}
