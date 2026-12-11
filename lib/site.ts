/**
 * SINGLE SOURCE OF TRUTH
 * ----------------------
 * Every name, link, address, release and offer lives here. Components import
 * from this file; nothing is hard-coded twice.
 *
 * Only verified / supplied links are listed. Apple Music and Audiomack are the
 * two catalogue homes; Amazon Music, SoundCloud and Shazam stay off the site.
 */

import { asTrackList } from "@/lib/catalogue";

export const SITE = {
  /** Canonical production URL. Render injects NEXT_PUBLIC_SITE_URL from
   *  RENDER_EXTERNAL_URL (see render.yaml); set it manually for local builds. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://deezeewenwata.com",
  name: "De Eze Ewenwata Dance Band of Africa",
  shortName: "De Eze Ewenwata",
  artist: "Prince Udorji Achuka",
  tagline: "The Legendary Voice Behind De Ezenwata Dance Band of Africa",
  description:
    "The official home of Prince Udorji Achuka and De Eze Ewenwata Dance Band of Africa — Ukwuani highlife, dance-band tradition and living heritage from Abbi, Delta State, Nigeria.",
  region: "Abbi, Delta State, Nigeria",
  address: {
    street: "No. 3 Ebokubor Street",
    locality: "Abbi",
    postalCode: "322104",
    region: "Delta State",
    country: "NG",
  },
  email: "princeudorjiezenwata@gmail.com",
  phonePrimary: "08024971357",
  phoneSecondary: "08164470777",
  whatsapp: "2348024971357",
  /**
   * The message that arrives when a visitor taps WhatsApp. It is a booking
   * enquiry rather than a bare hello, so the first reply already has something
   * to work with: event, date and place, with the blanks left for them to fill.
   */
  whatsappEnquiry:
    "Hello Prince Udorji Achuka, I'm reaching out from your website to enquire about booking De Eze Ewenwata Dance Band of Africa. Event: ___  Date: ___  Venue / town: ___  Could you let me know your availability and fee?",
  locale: "en_NG",
  mapsUrl: "https://maps.app.goo.gl/XpDd6cPJeHY1jADK7",
} as const;

export type NavItem = { label: string; href: string };

export const NAV: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "The Band", href: "/band" },
  { label: "Founder", href: "/founder" },
  { label: "Music", href: "/music" },
  { label: "Videos", href: "/videos" },
  { label: "Gallery", href: "/gallery" },
  { label: "Events", href: "/events" },
  { label: "Contact", href: "/contact" },
];

/** Surfaced in the header utility area, the mobile sheet and the footer. */
export const SECONDARY_NAV: NavItem[] = [
  { label: "Fans Club", href: "/fans-club" },
  { label: "Support", href: "/support" },
];

/** The release the whole site is currently built around. */
export const ALBUM = {
  title: "Nmor Na Kesu",
  subtitle: "The album",
  artist: SITE.artist,
  band: SITE.name,
  releaseDate: "2026-12-12T00:00:00+01:00",
  releaseDateLabel: "12 December 2026",
  year: "2026",
  format: "Digital album · CD",
  imprint: "De Eze Ewenwata Music",
  cover: "/images/albums/nmor-na-kesu-cover.webp",
  coverWebp: "/images/albums/nmor-na-kesu-cover.webp",
  disc: "/images/albums/nmor-na-kesu-disc.webp",
  /** Add track titles here when confirmed — the layout adapts automatically. */
  tracks: [] as string[],
  blurb:
    "The new album from Prince Udorji Achuka and De Eze Ewenwata Dance Band of Africa. Ukwuani highlife, live horns and dance-band percussion, recorded with the living dance-band line-up.",
} as const;

export type ReleaseItem = {
  title: string;
  type: string;
  year: string;
  status: "upcoming" | "released";
  cover: string | null;
  href: string;
  blurb: string;
};

export const RELEASES: ReleaseItem[] = [
  {
    title: "Nmor Na Kesu",
    type: "Album",
    year: "2026",
    status: "upcoming",
    cover: "/images/albums/nmor-na-kesu-cover.webp",
    href: "/nmor-na-kesu",
    blurb: "New album — 12 December 2026.",
  },
  {
    title: "Atuwe Eka Uwa",
    type: "EP",
    year: "2024",
    status: "released",
    cover: null,
    href: "/music",
    blurb: "EP released 2 February 2024.",
  },
  {
    title: "Nne Bu Nne",
    type: "EP",
    year: "2024",
    status: "released",
    cover: null,
    href: "/music",
    blurb: "EP available on the official profiles.",
  },
];

export type IconKey =
  | "youtube"
  | "tiktok"
  | "instagram"
  | "facebook"
  | "x"
  | "whatsapp"
  | "phone"
  | "mail"
  | "location"
  | "google"
  | "audiomack"
  | "boomplay"
  | "spotify";

export type SocialLink = {
  label: string;
  href: string;
  icon: IconKey;
  kind: "social" | "streaming" | "contact";
  handle?: string;
  note?: string;
};

/* -------------------------------------------------------------------------- */
/*  Streaming — only the platforms confirmed by the owner.                    */
/* -------------------------------------------------------------------------- */

/**
 * Streaming and video — only accounts the artist controls.
 *
 * Apple Music, Amazon Music and Deezer also carry these recordings, but through a
 * distributor's profile the artist cannot log into. They are deliberately left
 * off the site so nothing here points at an account that is not his.
 */
export const STREAMING: SocialLink[] = [
  {
    label: "Audiomack",
    href: "https://audiomack.com/ezenwatadancebandofafrica",
    icon: "audiomack",
    kind: "streaming",
    note: "Home of the catalogue",
  },
  {
    label: "Boomplay",
    href: "https://www.boomplay.com/share/shareUser/197465343",
    icon: "boomplay",
    kind: "streaming",
    note: "Official artist profile",
  },
  {
    label: "YouTube",
    href: "https://youtube.com/@ezenwantabandofafrica",
    icon: "youtube",
    kind: "streaming",
    note: "Official channel",
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@de_ezenwatabandofafrica",
    icon: "tiktok",
    kind: "streaming",
    note: "@de_ezenwatabandofafrica",
  },
];

/* -------------------------------------------------------------------------- */
/*  Social                                                                     */
/* -------------------------------------------------------------------------- */

export const SOCIALS: SocialLink[] = [
  {
    label: "YouTube",
    href: "https://youtube.com/@ezenwantabandofafrica",
    icon: "youtube",
    kind: "social",
    handle: "@ezenwantabandofafrica",
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@de_ezenwatabandofafrica",
    icon: "tiktok",
    kind: "social",
    handle: "@de_ezenwatabandofafrica",
  },
  {
    label: "Boomplay",
    href: "https://www.boomplay.com/share/shareUser/197465343",
    icon: "boomplay",
    kind: "social",
    handle: "Prince Udorji Achuka",
  },
  {
    label: "Audiomack",
    href: "https://audiomack.com/ezenwatadancebandofafrica",
    icon: "audiomack",
    kind: "social",
    handle: "ezenwatadancebandofafrica",
  },
];

/* -------------------------------------------------------------------------- */
/*  Contact                                                                    */
/* -------------------------------------------------------------------------- */

export const CONTACT_CHANNELS: SocialLink[] = [
  {
    label: "WhatsApp",
    href: `https://wa.me/${SITE.whatsapp}`,
    icon: "whatsapp",
    kind: "contact",
    handle: "+234 802 497 1357",
  },
  {
    label: "Email",
    href: `mailto:${SITE.email}`,
    icon: "mail",
    kind: "contact",
    handle: SITE.email,
  },
  {
    label: "Call — primary",
    href: `tel:+234${SITE.phonePrimary.slice(1)}`,
    icon: "phone",
    kind: "contact",
    handle: SITE.phonePrimary,
  },
  {
    label: "Call — alternate",
    href: `tel:+234${SITE.phoneSecondary.slice(1)}`,
    icon: "phone",
    kind: "contact",
    handle: SITE.phoneSecondary,
  },
  {
    label: "Studio & office",
    href: SITE.mapsUrl,
    icon: "location",
    kind: "contact",
    handle: `${SITE.address.street}, ${SITE.address.locality}, ${SITE.address.region}`,
  },
  {
    label: "Google Business Profile",
    href: SITE.mapsUrl,
    icon: "google",
    kind: "contact",
    handle: "Find us on Google Maps",
  },
];

/* -------------------------------------------------------------------------- */
/*  Fans club                                                                  */
/* -------------------------------------------------------------------------- */

export const FANS_CLUB = {
  name: "Urorji Fans Club Worldwide",
  shortName: "Urorji Fans Club",
  motto: "Eka nebe na kwo ibe",
  mottoTranslation: "A hand washes the other — we rise together.",
  intro:
    "The official worldwide home of Prince Udorji Achuka's fans. One family across Delta State and the diaspora, carrying the music and carrying each other.",
  whatsapp: `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(
    "Hello! I would like to join Urorji Fans Club Worldwide."
  )}`,
  email: `mailto:${SITE.email}?subject=${encodeURIComponent("Urorji Fans Club — membership")}`,
  benefits: [
    {
      title: "First to hear",
      body: "New releases, previews and album news reach club members before they are announced publicly.",
      icon: "spark",
    },
    {
      title: "Member events",
      body: "Fans-club gatherings, listening sessions and meet-ups around the band's live dates.",
      icon: "stage",
    },
    {
      title: "Behind the music",
      body: "Studio footage, rehearsal clips and the stories behind the songs.",
      icon: "drum",
    },
    {
      title: "Carry the culture",
      body: "Help preserve and promote Ukwuani music — the club's whole purpose, in the motto.",
      icon: "kola",
    },
  ],
  chapters: [
    { name: "Delta State", note: "Abbi · Obiaruku · Kwale" },
    { name: "Lagos", note: "Mainland & Island" },
    { name: "Abuja", note: "FCT chapter" },
    { name: "United Kingdom", note: "Diaspora chapter" },
    { name: "North America", note: "Diaspora chapter" },
    { name: "Worldwide online", note: "Anywhere you are" },
  ],
  tiers: [
    {
      name: "Member",
      price: "Free",
      note: "Join the family",
      perks: ["Release news first", "Members-only updates", "Fans-club events"],
    },
    {
      name: "Gold Member",
      price: "₦10,000 / year",
      note: "Support the music",
      perks: ["Everything in Member", "Early ticket access", "Name on the supporters wall"],
      featured: true,
    },
    {
      name: "Patron",
      price: "₦50,000 / year",
      note: "Carry the legacy",
      perks: ["Everything in Gold", "Signed album copy", "Meet-and-greet at a live show"],
    },
  ],
  /** Populate the wall as members join — it stays hidden while empty. */
  wall: [] as { name: string; place: string }[],
} as const;

/* -------------------------------------------------------------------------- */
/*  Catalogue — tracks confirmed to exist on the band's official profiles.    */
/*  Audio plays through the platform's own official embed: nothing is         */
/*  re-hosted, so the band keeps every stream, view and royalty.              */
/* -------------------------------------------------------------------------- */

export type Track = {
  title: string;
  /** Cleaned title for URL/alt use */
  slug: string;
  release: string;
  year: string;
  duration?: string;
  cover: string;
  audiomackUrl?: string;
  /** Official Audiomack player. Omit to link out instead. */
  embedUrl?: string;
  youtubeId?: string;
  note?: string;
  /** Populated by lib/audiomack.ts */
  genre?: string;
  tags?: string[];
};

/**
 * The catalogue itself lives in `lib/catalogue.json`, generated from the band's
 * own releases (see `lib/catalogue.ts`). Everything downstream — the home rail,
 * the players, the music page, structured data — reads from here.
 */
export const TRACKS: Track[] = asTrackList();

/** Official videos. */
export const VIDEOS = [
  {
    id: "UWu4exyHKYg",
    title: "Album Release: Nmor Na Kesu",
    note: "Official YouTube",
    thumb: "https://i.ytimg.com/vi/UWu4exyHKYg/hqdefault.jpg",
  },
] as const;

/**
 * A video the band posted itself, hosted on this site.
 *
 * Taken from the band's own Facebook page (Ukwuani Trumpet) with the family's
 * permission and re-encoded for the web: 720p, faststart, no third-party
 * player. Portable and poster-framed with a real frame from the session so it
 * never shows a black box on a slow connection.
 */
export const FILM = {
  title: "The making of Nmor Na Kesu",
  note: "Studio session · Ukwuani Trumpet Record Label",
  caption:
    "Prince Udorji Achuka and the band in the studio, putting the finishing touches to the album.",
  src: "/media/making-of-nmor-na-kesu-web.mp4",
  poster: "/images/video/making-poster.jpg",
  duration: "3:01",
  width: 405,
  height: 720,
} as const;

/* -------------------------------------------------------------------------- */
/*  Supporter / donation                                                      */
/* -------------------------------------------------------------------------- */

export const SUPPORT = {
  eyebrow: "Support the music",
  title: "Keep the sound alive.",
  intro:
    "Recording a full dance band is expensive work — studio time, session players, mixing and pressing. Every contribution goes straight into the music and the band that performs it.",
  reasons: [
    { title: "Record the next project", body: "Studio time, session musicians and mastering for the records after Nmor Na Kesu." },
    { title: "Keep the band on the road", body: "Transport, instruments and sound for performances across Delta State." },
    { title: "Carry the heritage", body: "Documenting and teaching the Ukwuani repertoire so it survives the next generation." },
  ],
  /** Bank details are shown only when supplied — never invented. */
  bank: {
    bankName: "",
    accountName: "",
    accountNumber: "",
  },
  /** Optional external giving links. */
  links: [] as { label: string; href: string; note?: string }[],
  thanksNote:
    "Supporters are named on the fans-club wall (with permission). No contribution is too small, and none is taken for granted.",
} as const;

/* -------------------------------------------------------------------------- */
/*  Misc content                                                               */
/* -------------------------------------------------------------------------- */

/**
 * Homepage proof strip. Deliberately contains no invented career claims —
 * swap in verified figures (years active, records sold, awards) once confirmed.
 */
export const STATS = [
  { value: "2026", label: "New album", note: "Nmor Na Kesu" },
  { value: "14", label: "Releases", note: "Streaming now" },
  { value: "01", label: "Dance band", note: "Full live ensemble" },
  { value: "Δ", label: "Ukwuani", note: "Delta State, Nigeria" },
];

export const SERVICES = [
  {
    title: "Live performances",
    body: "Vocals, horns, guitars, bass, drums and traditional percussion for weddings, coronations, cultural festivals and civic events across Delta State and beyond.",
    icon: "stage",
  },
  {
    title: "Traditional ceremonies",
    body: "Ukwuani ceremony repertoire — the music that carries an owha, a naming, a title-taking or a homecoming.",
    icon: "kola",
  },
  {
    title: "Private & corporate",
    body: "Anniversaries, launches and state occasions, performed by a full live dance band.",
    icon: "spark",
  },
];

export const FAQ = [
  {
    q: "How do we book the band?",
    a: "Send an enquiry with your date, venue or city, event type and expected audience. The band's management confirms availability and fees directly, usually within 48 hours.",
  },
  {
    q: "How large is the band?",
    a: "The full De Eze Ewenwata Dance Band of Africa travels with vocalists, horns, guitars, bass, drums and traditional percussion. A reduced ensemble can be arranged for smaller venues.",
  },
  {
    q: "Where does the band travel?",
    a: "The band is based in Abbi, Delta State, and performs throughout Nigeria. International bookings are considered with advance notice.",
  },
  {
    q: "Where can we hear the music?",
    a: "The new album Nmor Na Kesu arrives on 12 December 2026. Earlier releases Atuwe Eka Uwa and Nne Bu Nne are on Boomplay and Audiomack — and two tracks from Nne Bu Nne play directly on this site from the Music page.",
  },
];


/* -------------------------------------------------------------------------- */
/*  Cultural marks                                                            */
/* -------------------------------------------------------------------------- */

/**
 * The symbols the band is built on — drum, gong, kola, feather, calabash and the
 * crest's carved shell. Shared between the homepage, which shows the first three
 * as a taster, and the band page, which carries the whole set.
 */
export type CulturalMark =
  | "talking-drum" | "gong" | "kola" | "feather" | "calabash"
  | "ancilla" | "palm" | "spark";

export const HERITAGE: { mark: CulturalMark; title: string; body: string }[] = [
  {
    mark: "talking-drum",
    title: "The talking drum",
    body: "The hourglass drum that speaks in tones — the band's heartbeat and its oldest voice.",
  },
  {
    mark: "gong",
    title: "Ogene and gong",
    body: "Forged iron that calls a gathering, marks a title-taking and opens the dance floor.",
  },
  {
    mark: "kola",
    title: "Kola nut",
    body: "Presented before any serious word is spoken: welcome, respect, and the bond of a community.",
  },
  {
    mark: "feather",
    title: "Eagle feather",
    body: "Worn in the red cap of a titled man — honour earned in the community, not claimed.",
  },
  {
    mark: "calabash",
    title: "Calabash and palm wine",
    body: "The vessel of offering and celebration, shared in order of age and title.",
  },
  {
    mark: "ancilla",
    title: "Ancilla mark",
    body: "The carved shell on the band's crest, carrying the memory of those who came before.",
  },
];
