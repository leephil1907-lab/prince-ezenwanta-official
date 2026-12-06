import type { MetadataRoute } from "next";
import { NAV, SECONDARY_NAV, SITE } from "@/lib/site";
import { LEGAL_PAGES } from "@/lib/legal";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const paths = [
    ...NAV.map((n) => n.href),
    ...SECONDARY_NAV.map((n) => n.href),
    "/nmor-na-kesu",
    ...LEGAL_PAGES.map((page) => page.href),
  ];

  return Array.from(new Set(paths)).map((path) => ({
    url: `${SITE.url}${path === "/" ? "" : path}`,
    lastModified: now,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority:
      path === "/" ? 1 : path === "/nmor-na-kesu" ? 0.9 : LEGAL_PAGES.some((p) => p.href === path) ? 0.2 : 0.7,
  }));
}
