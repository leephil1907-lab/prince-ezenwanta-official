/**
 * Legal content.
 *
 * Written to describe what this website actually does — no boilerplate claims,
 * no invented company details. The operator is the band itself (a Nigerian
 * musical act, not a registered company), so that is what the pages say.
 *
 * Before go-live, only the marked REVIEW items need a human eye: the retention
 * period and the governing-law venue.
 */

import { CONTACT_CHANNELS, SITE } from "@/lib/site";

export const LEGAL_UPDATED = "6 December 2026";
export const LEGAL_CONTACT = SITE.email;
export const LEGAL_WHATSAPP = CONTACT_CHANNELS.find((c) => c.icon === "whatsapp")?.href ?? "";

export type LegalBlock =
  | { kind: "p"; text: string }
  | { kind: "list"; items: string[] }
  | { kind: "note"; text: string };

export type LegalSection = {
  id: string;
  heading: string;
  blocks: LegalBlock[];
};

export type LegalPage = {
  slug: string;
  href: string;
  title: string;
  eyebrow: string;
  summary: string;
  updated: string;
  sections: LegalSection[];
};

/* -------------------------------------------------------------------------- */
/*  Privacy                                                                    */
/* -------------------------------------------------------------------------- */

export const PRIVACY: LegalPage = {
  slug: "privacy",
  href: "/privacy",
  eyebrow: "Legal",
  title: "Privacy policy",
  summary:
    "What this website collects when you visit it, message the band or join the fans club — and what happens to it afterwards.",
  updated: LEGAL_UPDATED,
  sections: [
    {
      id: "who-we-are",
      heading: "Who is responsible for your data",
      blocks: [
        {
          kind: "p",
          text: `This website is operated by ${SITE.artist} and ${SITE.name}, based at ${SITE.address.street}, ${SITE.address.locality} ${SITE.address.postalCode}, ${SITE.address.region}, Nigeria. For the purposes of the Nigeria Data Protection Act 2023, the band is the data controller for the information described below.`,
        },
        {
          kind: "p",
          text: "The site is small and self-run: there is no advertising network, no data broker and no profile-building on visitors.",
        },
      ],
    },
    {
      id: "what-we-collect",
      heading: "What we collect",
      blocks: [
        {
          kind: "list",
          items: [
            "Booking, fans-club and supporter enquiries — the name, email address, phone number and message you choose to type into a form.",
            "Fans-club sign-ups — your name, contact details and the tier you selected. No payment card details are collected on this website.",
            "Supporters — if you ask for the transfer details, the message you send the band on WhatsApp, which the band may keep as a record of your contribution.",
            "Technical basics — the pages you visit and the date and time, kept by the hosting provider in standard server logs for security and troubleshooting.",
          ],
        },
        {
          kind: "p",
          text: "We do not ask for and do not want sensitive information — health details, religious belief, biometric data or government identifiers. Please do not send them through the forms.",
        },
      ],
    },
    {
      id: "why",
      heading: "Why we use it",
      blocks: [
        {
          kind: "list",
          items: [
            "To answer your enquiry and quote or arrange a performance.",
            "To run the Urorji Fans Club — confirming membership and sending club updates.",
            "To thank supporters and, only with your permission, name you on the supporters wall.",
            "To keep the site working and secure.",
          ],
        },
        {
          kind: "p",
          text: "We rely on your consent (which you give by submitting a form) and on the band's legitimate interest in responding to people who contact it. You can withdraw consent at any time by writing to us.",
        },
      ],
    },
    {
      id: "cookies",
      heading: "Cookies and local storage",
      blocks: [
        {
          kind: "p",
          text: "This website sets no advertising or analytics cookies. It does not use Google Analytics, a Facebook pixel or any tracker of that kind.",
        },
        {
          kind: "p",
          text: "Two small items are stored in your own browser and never sent to us: a session flag that remembers the opening animation has played, and your reduced-motion or theme preference where your device provides one. Clearing your browser data removes them.",
        },
      ],
    },
    {
      id: "third-parties",
      heading: "Third parties we link to or embed",
      blocks: [
        {
          kind: "p",
          text: "Some parts of the site load content from other companies. Those companies may see your IP address and set their own cookies once the content loads. We load them only after you interact where the platform allows it.",
        },
        {
          kind: "list",
          items: [
            "Audiomack — the music player. Opening a track loads Audiomack's embed; playing it is counted on the band's Audiomack profile.",
            "YouTube (Google) — the video player on the Videos page, loaded behind a click-to-play poster.",
            "Boomplay and TikTok — links out to the band's official profiles.",
            "Google Maps — a link to the band's business listing; we do not embed a map.",
            "Render, which hosts the website and stores enquiry records in its private PostgreSQL database. If management configures an external notification webhook, that provider receives the enquiry details needed for notification.",
          ],
        },
        {
          kind: "p",
          text: "Each of those services has its own privacy policy, which applies once you use them.",
        },
      ],
    },
    {
      id: "sharing",
      heading: "Sharing and storage",
      blocks: [
        {
          kind: "p",
          text: "We never sell your information and never share it for advertising. Enquiry records are stored in the band's private Render PostgreSQL database. Database access is restricted to authorised account administrators. If an external notification webhook is configured, the relevant enquiry details are also sent to that provider.",
        },
        {
          kind: "p",
          text: "Enquiry records are kept only as long as they are useful — while an event is being planned, or while you remain a fans-club member — and are then deleted. Some providers store data outside Nigeria; where that happens it is protected by their standard contractual terms.",
        },
        {
          kind: "note",
          text: "Retention to be confirmed on launch: the band intends to keep booking enquiries for 24 months after the event and fans-club records until a member asks to leave.",
        },
      ],
    },
    {
      id: "your-rights",
      heading: "Your rights",
      blocks: [
        {
          kind: "p",
          text: "Under the Nigeria Data Protection Act you may ask for a copy of what we hold about you, ask us to correct or delete it, object to how it is used, or withdraw consent. Write to the address below and we will respond within 30 days.",
        },
        {
          kind: "p",
          text: "If you are not satisfied with our answer you may complain to the Nigeria Data Protection Commission (ndpc.gov.ng).",
        },
      ],
    },
    {
      id: "children",
      heading: "Children",
      blocks: [
        {
          kind: "p",
          text: "The site is not directed at children under 13. We do not knowingly collect their information; if a child has sent us details, write to us and we will delete them.",
        },
      ],
    },
    {
      id: "contact",
      heading: "Contacting us about privacy",
      blocks: [
        {
          kind: "p",
          text: `Email ${LEGAL_CONTACT}, or message the band on WhatsApp. Postal address: ${SITE.address.street}, ${SITE.address.locality} ${SITE.address.postalCode}, ${SITE.address.region}, Nigeria.`,
        },
        {
          kind: "p",
          text: "If this policy changes, the date at the top of the page changes with it.",
        },
      ],
    },
  ],
};

/* -------------------------------------------------------------------------- */
/*  Terms                                                                      */
/* -------------------------------------------------------------------------- */

export const TERMS: LegalPage = {
  slug: "terms",
  href: "/terms",
  eyebrow: "Legal",
  title: "Terms of use",
  summary:
    "The rules for using this website, booking the band and taking part in the fans club.",
  updated: LEGAL_UPDATED,
  sections: [
    {
      id: "agreement",
      heading: "Using this website",
      blocks: [
        {
          kind: "p",
          text: `By browsing this site you accept these terms. If you do not accept them, please stop using the site. The site is published by ${SITE.artist} and ${SITE.name}.`,
        },
      ],
    },
    {
      id: "content",
      heading: "Our content",
      blocks: [
        {
          kind: "p",
          text: "The name De Ezenwata Dance Band of Africa, the crest and monogram, the photography, the artwork and the recordings are the band's property or are used with permission. You are welcome to share links and to quote short passages with credit; you may not copy the site wholesale, re-upload the music, or use the band's name and imagery to suggest an endorsement that does not exist.",
        },
        {
          kind: "p",
          text: "Music plays through the band's official platform profiles. Audio is not hosted on this website, so a stream is governed by the platform's own terms as well as these.",
        },
      ],
    },
    {
      id: "bookings",
      heading: "Bookings and quotes",
      blocks: [
        {
          kind: "list",
          items: [
            "Information on this site — dates, availability, repertoire and prices — is an invitation to talk, not a binding offer.",
            "A booking exists only once the band has confirmed it in writing and any agreed deposit has cleared.",
            "Deposits, cancellation and rescheduling are agreed per event in the written confirmation. Unless stated there, a deposit holds the date and is not refundable.",
            "Travel outside Delta State, accommodation and equipment hire may be quoted separately.",
          ],
        },
      ],
    },
    {
      id: "fans-club",
      heading: "Urorji Fans Club",
      blocks: [
        {
          kind: "p",
          text: "The fans club is a membership community run by the band. Membership is personal to you and cannot be transferred or resold. Tier benefits and any membership fees are described on the fans-club page and may change for future periods; a change will not affect a period you have already paid for.",
        },
        {
          kind: "note",
          text: "Tier prices are shown as placeholders while the membership is being finalised; the confirmed amounts will be published before any payment is requested.",
        },
      ],
    },
    {
      id: "support",
      heading: "Supporters and contributions",
      blocks: [
        {
          kind: "p",
          text: "Contributions made through the supporters page are voluntary gifts towards the band's recordings, equipment and performances. They are not investments, they do not buy equity, and they do not create a right to a refund once spent. Where a contribution is made for something specific, the band will say how it was used.",
        },
        {
          kind: "p",
          text: "Only ever send money to account details you obtained from this website or directly from the band. If anything looks wrong, stop and call the numbers below.",
        },
      ],
    },
    {
      id: "acceptable",
      heading: "What you may not do",
      blocks: [
        {
          kind: "list",
          items: [
            "Submit false bookings, spam, or someone else's details.",
            "Attempt to break into, overload, scrape at volume, or interfere with the site.",
            "Impersonate the band or the fans club, or misuse the band's marks.",
          ],
        },
        {
          kind: "p",
          text: "We may remove anything submitted that breaks these terms and may refuse further use of the site.",
        },
      ],
    },
    {
      id: "liability",
      heading: "Availability and liability",
      blocks: [
        {
          kind: "p",
          text: "The site is provided as it is. Links to other websites, and embeds from streaming platforms, are outside our control and we are not responsible for their content. To the extent Nigerian law allows, the band is not liable for indirect losses arising from use of this website; nothing here limits liability for fraud or for anything that cannot lawfully be limited.",
        },
      ],
    },
    {
      id: "law",
      heading: "Governing law",
      blocks: [
        {
          kind: "p",
          text: "These terms are governed by the laws of the Federal Republic of Nigeria, and the courts of Delta State have jurisdiction over any dispute.",
        },
        {
          kind: "note",
          text: "Venue to be confirmed with the band's adviser before launch.",
        },
      ],
    },
    {
      id: "contact-terms",
      heading: "Questions",
      blocks: [
        {
          kind: "p",
          text: `Write to ${LEGAL_CONTACT} or call ${SITE.phonePrimary}. The band's address is ${SITE.address.street}, ${SITE.address.locality} ${SITE.address.postalCode}, ${SITE.address.region}, Nigeria.`,
        },
      ],
    },
  ],
};

/* -------------------------------------------------------------------------- */
/*  Disclosure                                                                 */
/* -------------------------------------------------------------------------- */

export const DISCLOSURE: LegalPage = {
  slug: "disclosure",
  href: "/disclosure",
  eyebrow: "Legal",
  title: "Disclosure",
  summary:
    "How the band earns money, how supporters' contributions are used, and the promises behind the claims made on this site.",
  updated: LEGAL_UPDATED,
  sections: [
    {
      id: "honest",
      heading: "What we promise about the facts on this site",
      blocks: [
        {
          kind: "p",
          text: "Everything here describes the band's own work: real recordings, real platforms, real contact details. Where a fact is not yet confirmed — a membership price, a bank account, a release date that could move — the site says so rather than dressing it up as settled.",
        },
        {
          kind: "p",
          text: "No awards, sales figures, chart positions or audience numbers are claimed on this site, because none are being asserted at this time.",
        },
      ],
    },
    {
      id: "platforms",
      heading: "Music platforms",
      blocks: [
        {
          kind: "p",
          text: "The band publishes its music on Audiomack, Boomplay and YouTube. When you play a song on this website it is played through Audiomack's official player; the stream is counted there and any revenue Audiomack pays goes to the band. This website does not re-host the audio and takes no cut of a stream.",
        },
        {
          kind: "p",
          text: "Platform logos and names belong to those companies and are used only to point to the band's official profiles. Their presence is not an endorsement of the band by the platform, and no partnership is implied.",
        },
      ],
    },
    {
      id: "money",
      heading: "How the band is funded",
      blocks: [
        {
          kind: "list",
          items: [
            "Live bookings — the main income: weddings, coronations, festivals and civic events.",
            "Fans-club membership, once tiers are confirmed.",
            "Voluntary contributions from supporters.",
            "Whatever the streaming platforms pay for streams and downloads.",
          ],
        },
        {
          kind: "p",
          text: "The band does not currently sell advertising space on this website, does not run sponsored posts, and has no affiliate links. If that ever changes, the change will appear on this page and the sponsored item will be labelled as such.",
        },
      ],
    },
    {
      id: "contributions",
      heading: "Where supporters' money goes",
      blocks: [
        {
          kind: "p",
          text: "Contributions are spent on the things the supporters page lists: studio time, session musicians, mixing and mastering, transport and equipment for performances, and documenting the Ukwuani repertoire. They are received into the band's own account — never a third party's.",
        },
        {
          kind: "p",
          text: "The band will publish a short summary of what contributions funded. Contributors are named on the supporters wall only if they ask to be.",
        },
        {
          kind: "note",
          text: "Bank details are published only after the band has confirmed them in writing. Until then the site offers a verified request path instead of an unverified account number.",
        },
      ],
    },
    {
      id: "endorsements",
      heading: "Endorsements and third parties",
      blocks: [
        {
          kind: "p",
          text: "The band has not paid for, and does not publish, testimonials from clients on this site at present. Any testimonial added later will be from a real event, published with the client's permission, and will not be edited to say more than the client said.",
        },
        {
          kind: "p",
          text: "References to locations, festivals or ceremonies describe the kind of work the band does. They are not a claim that a particular event has already been performed unless it is described as past.",
        },
      ],
    },
    {
      id: "corrections",
      heading: "Corrections",
      blocks: [
        {
          kind: "p",
          text: `If something on this site is wrong or out of date, tell us and it will be corrected. Email ${LEGAL_CONTACT} or message the band on WhatsApp.`,
        },
      ],
    },
  ],
};

export const LEGAL_PAGES: LegalPage[] = [PRIVACY, TERMS, DISCLOSURE];
