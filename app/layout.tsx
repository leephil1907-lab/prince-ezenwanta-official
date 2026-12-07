import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./motion.css";
import "./cinema.css";
import "./refined.css";
import { sans, display } from "@/lib/fonts";
import { SITE } from "@/lib/site";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { ScrollProgress } from "@/components/site/ScrollProgress";
import { PageTransition } from "@/components/motion/PageTransition";
import { Preloader } from "@/components/site/Preloader";
import { Letterbox } from "@/components/motion/Cinematic";
import { CommandPalette, CursorRing, type PaletteItem } from "@/components/motion/Interactive";
import { LEGAL_PAGES } from "@/lib/legal";
import { TRACKS } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — Official Website`,
    template: `%s · ${SITE.shortName}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.artist }],
  creator: SITE.artist,
  keywords: [
    "Prince Udorji Achuka",
    "De Eze Ewenwata",
    "De Eze Ewenwata Dance Band Of Africa",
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
    siteName: SITE.name,
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
    images: [
      {
        url: "/og/nmor-na-kesu-1200x630.jpg",
        width: 1200,
        height: 630,
        alt: "Nmor Na Kesu — the new album from Prince Udorji Achuka",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
    images: ["/og/nmor-na-kesu-1200x630.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  category: "music",
};

export const viewport: Viewport = {
  themeColor: "#120d0b",
  colorScheme: "dark light",
  width: "device-width",
  initialScale: 1,
};

const SOCIALS_URLS = [
  "https://youtube.com/@ezenwantabandofafrica",
  "https://www.tiktok.com/@de_ezenwatabandofafrica",
  "https://www.boomplay.com/share/artist/EQJj86GS8OgEJE3xtdPylMFP?share_platform=an&srList=ANDROID&srModel=COPYLINK&share_channel=copylink&share_content=artist",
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
      alternateName: "De Eze Ewenwata Dance Band Of Africa",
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
  { label: "Boomplay", href: "https://www.boomplay.com/share/artist/EQJj86GS8OgEJE3xtdPylMFP?share_platform=an&srList=ANDROID&srModel=COPYLINK&share_channel=copylink&share_content=artist", group: "Listen", hint: "Official profile" },
  { label: "YouTube", href: "https://youtube.com/@ezenwantabandofafrica", group: "Listen", hint: "Official channel" },
];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-NG" className={`${display.variable} ${sans.variable}`} suppressHydrationWarning>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Preloader />
        <Letterbox />
        <CursorRing />
        <CommandPalette items={PALETTE} />
        <ScrollProgress />
        <SiteHeader />
        <PageTransition>
          <main id="main">{children}</main>
        </PageTransition>
        <SiteFooter />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </body>
    </html>
  );
}
