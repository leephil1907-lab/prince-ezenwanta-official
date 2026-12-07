/**
 * SINGLE SOURCE OF TRUTH
 * ----------------------
 * Every name, link, address, release and offer lives here. Components import
 * from this file; nothing is hard-coded twice.
 *
 * Only verified / supplied links are listed. Apple Music, Amazon Music,
 * SoundCloud and Shazam have been removed at the owner's request.
 */

export const SITE = {
  /** Canonical production URL. Override with NEXT_PUBLIC_SITE_URL in production. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://prince-ezenwanta-official-ifxt.onrender.com",
  name: "Prince Udorji Achuka and De Eze Ewenwata Dance Band Of Africa",
  shortName: "De Eze Ewenwata",
  artist: "Prince Udorji Achuka",
  tagline: "The Voice of Ukwuani Heritage",
  description:
    "The official home of Prince Udorji Achuka and De Eze Ewenwata Dance Band Of Africa — Ukwuani highlife, dance-band tradition and living heritage from Abbi, Delta State, Nigeria.",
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
  whatsapp: "2348164470777",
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

export const SECONDARY_NAV: NavItem[] = [
  { label: "Fans Club", href: "/fans-club" },
  { label: "Support", href: "/support" },
];

export const ALBUM = {
  title: "Nmor Na Kesu",
  subtitle: "The album",
  artist: SITE.artist,
  band: SITE.name,
  releaseDate: "2026-12-12T00:00:00+01:00",
  releaseDateLabel: "12 December 2026",
  year: "2026",
  format: "Digital album",
  cover: "/images/albums/nmor-na-kesu-cover.jpg",
  coverWebp: "/images/albums/nmor-na-kesu-cover.webp",
  disc: "/images/albums/nmor-na-kesu-disc.webp",
  tracks: [] as string[],
  blurb:
    "The new album from Prince Udorji Achuka and De Eze Ewenwata Dance Band Of Africa. Ukwuani highlife, live horns and dance-band percussion, recorded with the living dance-band line-up.",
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
    cover: "/images/albums/nmor-na-kesu-cover.jpg",
    href: "/nmor-na-kesu",
    blurb: "Album release — 12 December 2026.",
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
  | "youtube" | "tiktok" | "instagram" | "facebook" | "x"
  | "whatsapp" | "phone" | "mail" | "location" | "google"
  | "audiomack" | "boomplay";

export type SocialLink = {
  label: string;
  href: string;
  icon: IconKey;
  kind: "social" | "streaming" | "contact";
  handle?: string;
  note?: string;
};

const BOOMPLAY_ARTIST_URL = "https://www.boomplay.com/share/artist/EQJj86GS8OgEJE3xtdPylMFP?share_platform=an&srList=ANDROID&srModel=COPYLINK&share_channel=copylink&share_content=artist";

export const STREAMING: SocialLink[] = [
  {
    label: "Boomplay",
    href: BOOMPLAY_ARTIST_URL,
    icon: "boomplay",
    kind: "streaming",
    note: "Official artist profile",
  },
  {
    label: "Audiomack",
    href: "https://audiomack.com/ezenwatadancebandofafrica",
    icon: "audiomack",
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
];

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
    href: BOOMPLAY_ARTIST_URL,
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

export const CONTACT_CHANNELS: SocialLink[] = [
  {
    label: "WhatsApp",
    href: `https://wa.me/${SITE.whatsapp}`,
    icon: "whatsapp",
    kind: "contact",
    handle: "+234 816 447 0777",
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
    { title: "First to hear", body: "New releases, previews and album news reach club members before they are announced publicly.", icon: "spark" },
    { title: "Member events", body: "Fans-club gatherings, listening sessions and meet-ups around the band's live dates.", icon: "stage" },
    { title: "Behind the music", body: "Studio footage, rehearsal clips and the stories behind the songs.", icon: "drum" },
    { title: "Carry the culture", body: "Help preserve and promote Ukwuani music — the club's whole purpose, in the motto.", icon: "kola" },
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
    { name: "Member", price: "Free", note: "Join the family", perks: ["Release news first", "Members-only updates", "Fans-club events"] },
    { name: "Gold Member", price: "₦10,000 / year", note: "Support the music", perks: ["Everything in Member", "Early ticket access", "Name on the supporters wall"], featured: true },
    { name: "Patron", price: "₦50,000 / year", note: "Carry the legacy", perks: ["Everything in Gold", "Signed album copy", "Meet-and-greet at a live show"] },
  ],
  wall: [] as { name: string; place: string }[],
} as const;

export type Track = {
  title: string;
  slug: string;
  release: string;
  year: string;
  duration?: string;
  cover: string;
  audiomackUrl?: string;
  embedUrl?: string;
  youtubeId?: string;
  note?: string;
  genre?: string;
  tags?: string[];
};

export const TRACKS: Track[] = [
  {
    title: "Nne Bu Nne",
    slug: "nne-bu-nne",
    release: "Nne Bu Nne",
    year: "2024",
    duration: "17:15",
    cover: "/images/tracks/nne-bu-nne-600.webp",
    audiomackUrl: "https://audiomack.com/ezenwatadancebandofafrica/song/nne-bu-nne",
    embedUrl: "https://audiomack.com/embed/song/ezenwatadancebandofafrica/nne-bu-nne",
    note: "Title track of the EP",
  },
  {
    title: "Nwakego",
    slug: "nwakego",
    release: "Earlier catalogue",
    year: "",
    cover: "/images/tracks/nne-bu-nne-600.webp",
  },
  {
    title: "Nwannem",
    slug: "nwannem",
    release: "Earlier catalogue",
    year: "",
    cover: "/images/tracks/nne-bu-nne-600.webp",
  },
  {
    title: "Nmmegbu Adini Anieze",
    slug: "nmmegbu-adini-anieze",
    release: "Earlier catalogue",
    year: "",
    cover: "/images/tracks/nne-bu-nne-600.webp",
  },
  {
    title: "Onye Emefiene",
    slug: "onye-emefiene",
    release: "Earlier catalogue",
    year: "",
    cover: "/images/tracks/nne-bu-nne-600.webp",
  },
  {
    title: "Onyeweni Ifenokwu",
    slug: "onyeweni-ifenokwu",
    release: "Earlier catalogue",
    year: "",
    cover: "/images/tracks/nne-bu-nne-600.webp",
  },
  {
    title: "Onye Na Za Okwu",
    slug: "onye-na-za-okwu",
    release: "Earlier catalogue",
    year: "",
    cover: "/images/tracks/nne-bu-nne-600.webp",
  },
  {
    title: "Ukor Ngbo Kunje",
    slug: "ukor-ngbo-kunje",
    release: "Earlier catalogue",
    year: "",
    cover: "/images/tracks/nne-bu-nne-600.webp",
  },
  {
    title: "Solu Okwuneku",
    slug: "solu-okwuneku",
    release: "Earlier catalogue",
    year: "",
    cover: "/images/tracks/nne-bu-nne-600.webp",
  },
  {
    title: "Odozienu Special",
    slug: "odozienu-special",
    release: "Earlier catalogue",
    year: "",
    cover: "/images/tracks/nne-bu-nne-600.webp",
  },
  {
    title: "Nwa Wazu",
    slug: "nwa-wazu",
    release: "Earlier catalogue",
    year: "",
    cover: "/images/tracks/nne-bu-nne-600.webp",
  },
  {
    title: "Ifeuwa Special",
    slug: "ifeuwa-special",
    release: "Earlier catalogue",
    year: "",
    cover: "/images/tracks/nne-bu-nne-600.webp",
  },
  {
    title: "Nli Bu Ndu",
    slug: "nli-bu-ndu",
    release: "Earlier catalogue",
    year: "",
    cover: "/images/tracks/nne-bu-nne-600.webp",
  },
  {
    title: "Emu Dini Eze",
    slug: "emu-dini-eze",
    release: "Earlier catalogue",
    year: "",
    cover: "/images/tracks/nne-bu-nne-600.webp",
  },
  {
    title: "Ndokwa Pillars",
    slug: "ndokwa-pillars",
    release: "Earlier catalogue",
    year: "",
    cover: "/images/tracks/nne-bu-nne-600.webp",
  },
  {
    title: "Okwu Uwa Dike",
    slug: "okwu-uwa-dike",
    release: "Earlier catalogue",
    year: "",
    cover: "/images/tracks/nne-bu-nne-600.webp",
  },
  {
    title: "Onwu Ifido",
    slug: "onwu-ifido",
    release: "Earlier catalogue",
    year: "",
    cover: "/images/tracks/nne-bu-nne-600.webp",
  },
  {
    title: "Chi Ne Chieze",
    slug: "chi-ne-chieze",
    release: "Earlier catalogue",
    year: "",
    cover: "/images/tracks/nne-bu-nne-600.webp",
  },
  {
    title: "Echi Ebuke",
    slug: "echi-ebuke",
    release: "Earlier catalogue",
    year: "",
    cover: "/images/tracks/nne-bu-nne-600.webp",
  },
  {
    title: "Ife Chukwu Deni",
    slug: "ife-chukwu-deni",
    release: "Nne Bu Nne",
    year: "2024",
    duration: "16:26",
    cover: "/images/tracks/ife-chukwu-deni-600.webp",
    audiomackUrl: "https://audiomack.com/ezenwatadancebandofafrica/song/ifechukwudeni",
    embedUrl: "https://audiomack.com/embed/song/ezenwatadancebandofafrica/ifechukwudeni",
  }
];
export const VIDEOS = [
  {
    id: "UWu4exyHKYg",
    title: "Album Release: Nmor Na Kesu",
    note: "Official YouTube",
    thumb: "https://i.ytimg.com/vi/UWu4exyHKYg/hqdefault.jpg",
  },
] as const;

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
  bank: { bankName: "", accountName: "", accountNumber: "" },
  links: [] as { label: string; href: string; note?: string }[],
  thanksNote:
    "Supporters are named on the fans-club wall (with permission). No contribution is too small, and none is taken for granted.",
} as const;

export const STATS = [
  { value: "2026", label: "New album", note: "Nmor Na Kesu" },
  { value: "02", label: "EPs", note: "Released & streaming" },
  { value: "01", label: "Dance band", note: "Full live ensemble" },
  { value: "Δ", label: "Ukwuani", note: "Delta State, Nigeria" },
];

export const SERVICES = [
  { title: "Live performances", body: "Vocals, horns, guitars, bass, drums and traditional percussion for weddings, coronations, cultural festivals and civic events across Delta State and beyond.", icon: "stage" },
  { title: "Traditional ceremonies", body: "Ukwuani ceremony repertoire — the music that carries an owha, a naming, a title-taking or a homecoming.", icon: "kola" },
  { title: "Private & corporate", body: "Anniversaries, launches and state occasions, performed by a full live dance band.", icon: "spark" },
];

export const FAQ = [
  { q: "How do we book the band?", a: "Send an enquiry with your date, venue or city, event type and expected audience. The band's management confirms availability and fees directly, usually within 48 hours." },
  { q: "How large is the band?", a: "The full De Eze Ewenwata Dance Band Of Africa travels with vocalists, horns, guitars, bass, drums and traditional percussion. A reduced ensemble can be arranged for smaller venues." },
  { q: "Where does the band travel?", a: "The band is based in Abbi, Delta State, and performs throughout Nigeria. International bookings are considered with advance notice." },
  { q: "Where can we hear the music?", a: "Nmor Na Kesu is dated 12 December 2026. Earlier releases Atuwe Eka Uwa and Nne Bu Nne are on Boomplay and Audiomack — and two tracks from Nne Bu Nne play directly on this site from the Music page." },
];
