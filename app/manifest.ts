import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

/**
 * Web app manifest.
 *
 * Drives the Android/Chrome install prompt, the home-screen icon and the label
 * under it. `maskable` is a separate render with the emblem inset inside the
 * safe circle, so Android's adaptive icon crop never clips the gold ring.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE.artist} — ${SITE.name}`,
    short_name: "Udorji Achuka",
    description: SITE.description,
    id: "/",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait-primary",
    lang: "en-NG",
    dir: "ltr",
    categories: ["music", "entertainment", "lifestyle"],
    background_color: "#0d152a",
    theme_color: "#0d152a",
    icons: [
      { src: "/images/brand/emblem-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/images/brand/emblem-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/images/brand/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
