import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./motion.css";
import "./cinema.css";
import { SITE } from "@/lib/site";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { ScrollProgress } from "@/components/site/ScrollProgress";
import { AnnouncementBar } from "@/components/site/AnnouncementBar";
import { PageTransition } from "@/components/motion/PageTransition";
import { Preloader } from "@/components/site/Preloader";
import { Letterbox } from "@/components/motion/Cinematic";
import { CommandPalette, CursorRing, type PaletteItem } from "@/components/motion/Interactive";
import { LEGAL_PAGES } from "@/lib/legal";
import { TRACKS } from "@/lib/site";
import { CATALOGUE } from "@/lib/catalogue";
import { MiniPlayer } from "@/components/site/MiniPlayer";
import { SiteActions } from "@/components/site/SiteActions";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.artist} | Official Website`,
    template: `%s · ${SITE.shortName}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.artist }],
  creator: SITE.artist,
  keywords: [
    "Prince Udorji Achuka",
    "De Eze Ewenwata",
    "De Eze Ewenwata Dance Band of Africa",
    "Ukwuani music",
    "Delta State highlife",
    "Nigerian dance band",
    "Nmor Na Kesu",
    "Ukwuani highlife",
    "Nigerian traditional music",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: SITE.locale,
    url: SITE.url,
    siteName: `${SITE.artist} | Official Website`,
    title: `${SITE.artist} | Official Website`,
    description: SITE.description,
    images: [
      {
        url: "/og/og-default.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Prince Udorji Achuka — The Legendary Voice Behind De Ezenwata Dance Band of Africa",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@ezenwataband",
    title: `${SITE.artist} | Official Website`,
    description: SITE.description,
    images: [
      {
        url: "/og/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "Prince Udorji Achuka — official website",
      },
    ],
  },
  icons: {
    icon: [
      { url: "/images/brand/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/images/brand/favicon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/images/brand/emblem-192.png", sizes: "192x192", type: "image/png" },
      { url: "/images/brand/emblem-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/images/brand/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: ["/images/brand/favicon-32.png"],
  },
  manifest: "/manifest.webmanifest",
  /*
   * iOS ignores the web manifest for the home-screen label and the browser
   * chrome colour, so both are declared here as well.
   */
  appleWebApp: {
    capable: true,
    title: "Udorji Achuka",
    statusBarStyle: "black-translucent",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  category: "music",
};

export const viewport: Viewport = {
  themeColor: "#0e0e10",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const SOCIALS_URLS = [
  "https://youtube.com/@ezenwantabandofafrica",
  "https://www.tiktok.com/@de_ezenwatabandofafrica",
  "https://www.boomplay.com/share/shareUser/197465343",
  "https://audiomack.com/ezenwatadancebandofafrica",
  "https://maps.app.goo.gl/XpDd6cPJeHY1jADK7",
];

const orgJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MusicGroup",
      "@id": `${SITE.url}#band`,
      name: SITE.name,
      alternateName: "De Ezenwanta Dance Band of Africa",
      url: SITE.url,
      genre: ["Ukwuani highlife", "Traditional Nigerian music", "Dance band"],
      foundingLocation: {
        "@type": "Place",
        name: SITE.region,
        address: {
          "@type": "PostalAddress",
          streetAddress: SITE.address.street,
          addressLocality: SITE.address.locality,
          postalCode: SITE.address.postalCode,
          addressRegion: SITE.address.region,
          addressCountry: SITE.address.country,
        },
      },
      address: {
        "@type": "PostalAddress",
        streetAddress: SITE.address.street,
        addressLocality: SITE.address.locality,
        postalCode: SITE.address.postalCode,
        addressRegion: SITE.address.region,
        addressCountry: SITE.address.country,
      },
      telephone: `+234${SITE.phonePrimary.slice(1)}`,
      email: SITE.email,
      hasMap: SITE.mapsUrl,
      member: { "@type": "Person", name: SITE.artist },
      sameAs: SOCIALS_URLS,
    },
    {
      "@type": "MusicAlbum",
      "@id": `${SITE.url}#catalogue`,
      name: "The 2024 catalogue",
      byArtist: { "@id": `${SITE.url}#artist` },
      albumReleaseType: "https://schema.org/EPRelease",
      numTracks: CATALOGUE.length,
      datePublished: "2024",
      track: CATALOGUE.map((t) => ({
        "@type": "MusicRecording",
        name: t.title,
        duration: `PT${Math.floor(t.durationMs / 1000)}S`,
        url: t.url,
        position: t.n,
        inAlbum: t.release,
        byArtist: { "@id": `${SITE.url}#artist` },
      })),
    },
    {
      "@type": "Person",
      "@id": `${SITE.url}#artist`,
      name: SITE.artist,
      jobTitle: "Musician · Founder",
      description: `Founder of ${SITE.name}.`,
      url: `${SITE.url}/founder`,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.url}#site`,
      url: SITE.url,
      name: SITE.name,
      inLanguage: "en-NG",
      publisher: { "@id": `${SITE.url}#band` },
    },
  ],
};

/** Everything the ⌘K palette can reach. */
const PALETTE: PaletteItem[] = [
  { label: "Home", href: "/", group: "Pages", hint: "The album and the band" },
  { label: "The Band", href: "/band", group: "Pages", hint: "Who plays" },
  { label: "The Founder", href: "/founder", group: "Pages", hint: "Prince Udorji Achuka" },
  { label: "Music", href: "/music", group: "Pages", hint: "Catalogue and players" },
  { label: "Videos", href: "/videos", group: "Pages", hint: "Official channel" },
  { label: "Gallery", href: "/gallery", group: "Pages", hint: "Photography" },
  { label: "Events", href: "/events", group: "Pages", hint: "Where the band plays" },
  { label: "Contact & Booking", href: "/contact", group: "Pages", hint: "Book the band" },
  { label: "Nmor Na Kesu", href: "/nmor-na-kesu", group: "Pages", hint: "The new album" },
  { label: "Urorji Fans Club", href: "/fans-club", group: "Community", hint: "Membership" },
  { label: "Support the band", href: "/support", group: "Community", hint: "Contributions" },
  ...TRACKS.map((track) => ({
    label: track.title,
    href: "/music",
    group: "Music",
    hint: `${track.release} · ${track.duration ?? ""}`.trim(),
  })),
  ...LEGAL_PAGES.map((page) => ({
    label: page.title,
    href: page.href,
    group: "Legal",
    hint: page.summary.slice(0, 54) + "…",
  })),
  { label: "WhatsApp the band", href: "https://wa.me/2348164470777", group: "Contact", hint: "+234 816 447 0777" },
  { label: "Email the band", href: "mailto:princeudorjiezenwata@gmail.com", group: "Contact", hint: "Bookings and enquiries" },
  { label: "Audiomack", href: "https://audiomack.com/ezenwatadancebandofafrica", group: "Listen", hint: "Official profile" },
  { label: "TikTok", href: "https://www.tiktok.com/@de_ezenwatabandofafrica", group: "Listen", hint: "@de_ezenwatabandofafrica" },
  { label: "Boomplay", href: "https://www.boomplay.com/share/shareUser/197465343", group: "Listen", hint: "Official profile" },
  { label: "YouTube", href: "https://youtube.com/@ezenwantabandofafrica", group: "Listen", hint: "Official channel" },
];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-NG" suppressHydrationWarning>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Preloader />
        <Letterbox />
        <CursorRing />
        <CommandPalette items={PALETTE} />
        <AnnouncementBar />
        <ScrollProgress />
        <SiteHeader />
        <PageTransition>
          <main id="main">{children}</main>
        </PageTransition>
        <SiteFooter />
        <SiteActions />
        <MiniPlayer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </body>
    </html>
  );
}
