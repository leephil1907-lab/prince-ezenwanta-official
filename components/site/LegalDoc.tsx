"use client";

import Link from "next/link";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import type { LegalPage } from "@/lib/legal";
import { Reveal } from "@/components/motion/Reveal";

/**
 * Legal document renderer.
 * Long-form text, so motion is restrained: a reading-progress rail in the
 * margin, sections that rise once, and a sticky contents list.
 */
export function LegalDoc({ page }: { page: LegalPage }) {
  const bodyRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: bodyRef,
    offset: ["start 120px", "end 80%"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.3 });
  const scaleY = useTransform(progress, (v) => Math.min(1, Math.max(0, v)));

  return (
    <div className="legal" ref={bodyRef}>
      <div className="shell legal-grid">
        <aside className="legal-aside" aria-label="On this page">
          <div className="legal-rail" aria-hidden="true">
            <motion.span style={reduce ? { scaleY: 1 } : { scaleY }} />
          </div>
          <nav className="legal-toc">
            <span className="eyebrow eyebrow-flat">On this page</span>
            {page.sections.map((section, i) => (
              <a key={section.id} href={`#${section.id}`}>
                <span className="mono">{String(i + 1).padStart(2, "0")}</span>
                {section.heading}
              </a>
            ))}
          </nav>
        </aside>

        <article className="legal-body">
          {page.sections.map((section, i) => (
            <Reveal as="section" key={section.id} delay={Math.min(i * 0.03, 0.15)}>
              <section id={section.id} className="legal-section">
                <h2>
                  <span className="mono legal-num">{String(i + 1).padStart(2, "0")}</span>
                  {section.heading}
                </h2>
                {section.blocks.map((block, j) =>
                  block.kind === "p" ? (
                    <p key={j}>{block.text}</p>
                  ) : block.kind === "list" ? (
                    <ul key={j}>
                      {block.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="legal-note" key={j}>
                      <span>Note</span>
                      {block.text}
                    </p>
                  ),
                )}
              </section>
            </Reveal>
          ))}

          <div className="legal-foot">
            <span>Last updated {page.updated}</span>
            <div className="legal-switch">
              {[
                { href: "/privacy", label: "Privacy" },
                { href: "/terms", label: "Terms" },
                { href: "/disclosure", label: "Disclosure" },
              ]
                .filter((item) => item.href !== page.href)
                .map((item) => (
                  <Link key={item.href} href={item.href}>
                    {item.label}
                  </Link>
                ))}
              <Link href="/contact">Contact</Link>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
