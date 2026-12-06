import type { Metadata } from "next";
import "@/app/pages.css";
import { SITE } from "@/lib/site";
import { PRIVACY } from "@/lib/legal";
import { LegalDoc } from "@/components/site/LegalDoc";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "What this website collects, why, and how to have it removed.",
  alternates: { canonical: "/privacy" },
  robots: { index: true, follow: true },
};

export default function Page() {
  const page = PRIVACY;
  return (
    <>
      <section className="page-hero legal-hero">
        <div className="shell">
          <span className="eyebrow eyebrow-flat">Legal</span>
          <h1 className="page-title">Privacy policy</h1>
          <p className="legal-lede">What this website collects, why, and how to have it removed.</p>
          <p className="legal-stamp">
            Last updated {page.updated} · {SITE.shortName}
          </p>
        </div>
      </section>
      <LegalDoc page={page} />
    </>
  );
}
