/**
 * Single source of truth for content. Replace TODO placeholders with real
 * URLs / names / details. Anything below that's not marked TODO is taken from
 * the poster, the synopsis, or established facts about the production.
 */

export const siteConfig = {
  title: "Grown UP: Ký Ức Vĩnh Cửu",
  shortTitle: "Grown UP",
  subtitle: "Ký Ức Vĩnh Cửu",
  tagline: "Honor the past. Embrace the present. Shape the future.",
  description:
    "A fantasy-adventure stage production by the GMU Vietnamese Student Association. The grown-up Russell, Boo, and Raya quest across Vietnam to assemble a mythic suit of armor and stop an evil Jack-Jack from destroying the wilderness. Performed April 1, 2023 at W.T. Woodson High School.",
  url: "https://gmuvsa-cc-2023.vercel.app", // TODO: replace once a real domain is decided
  org: "George Mason University Vietnamese Student Association",
  orgShort: "GMU VSA",
  showDate: "April 1, 2023",
  showDateISO: "2023-04-01",
  venue: "W.T. Woodson High School",
  venueCity: "Fairfax, VA",
} as const;

export const synopsis = {
  heading: "The Story",
  body: `Occurring in the Pixar Universe, the grown-up versions of Russell and Boo, accompanied by Disney's Raya, embark on a quest to retrieve a mystical set of armor based on Vietnamese mythology — to stop the infamous, and now evil, Jack-Jack from destroying the wilderness.`,
  pullQuote: "Honor the past. Embrace the present. Shape the future.",
} as const;

/**
 * YouTube video IDs only (the part after `v=`). The Watch component builds the
 * embed URLs. Leave a value as `null` to render a "coming soon" placeholder.
 */
export const videos = {
  trailer: {
    id: null as string | null, // TODO: paste YouTube ID for the trailer
    title: "Official Trailer",
    duration: null as string | null, // e.g. "1:42" — optional
  },
  fullShow: {
    id: null as string | null, // TODO: paste YouTube ID for the full recording
    title: "Full Performance",
    duration: null as string | null,
  },
  clips: [
    // TODO: fill these with the cropped performance clips
    // { id: "abc123", title: "Opening Number", performer: "Full Cast" },
    // { id: "def456", title: "Bamboo Forest Fight", performer: "Russell vs. Jack-Jack" },
  ] as Array<{ id: string; title: string; performer?: string }>,
} as const;

/**
 * Cast in the order they appear on the poster (top row L→R, then bottom L→R).
 * Swap in real names. Add a `role` to describe the character.
 */
export const cast = [
  { name: "TODO Cast Name", role: "Raya", note: null as string | null },
  { name: "TODO Cast Name", role: "Russell", note: null },
  { name: "TODO Cast Name", role: "Jack-Jack", note: null },
  { name: "TODO Cast Name", role: "Boo", note: null },
  { name: "TODO Cast Name", role: "Featured Role", note: null },
  { name: "TODO Cast Name", role: "Featured Role", note: null },
] as const;

/**
 * Production team. Trim or expand to match the actual credits page from the
 * playbill. Order: directors first, then department heads.
 */
export const crew = [
  { name: "TODO", role: "Director" },
  { name: "TODO", role: "Assistant Director" },
  { name: "TODO", role: "Producer" },
  { name: "TODO", role: "Stage Manager" },
  { name: "TODO", role: "Choreographer" },
  { name: "TODO", role: "Music Director" },
  { name: "TODO", role: "Costume Lead" },
  { name: "TODO", role: "Set Design" },
  { name: "TODO", role: "Lighting & Sound" },
  { name: "TODO", role: "Promotional Media" },
] as const;

/**
 * Sponsors — tiered. Add a `url` if you want the name to link out. Add `logo`
 * (path under /public) for tiers where you want a logo wall instead of text.
 */
export const sponsors = {
  presenting: [
    { name: "TODO Presenting Sponsor", url: null as string | null, logo: null as string | null },
  ],
  gold: [
    { name: "TODO Gold Sponsor", url: null, logo: null },
  ],
  silver: [
    { name: "TODO Silver Sponsor", url: null, logo: null },
  ],
  community: [
    { name: "TODO Community Supporter", url: null, logo: null },
  ],
} as const;

/**
 * Acknowledgments — distinct from sponsors. Use this for parents, advisors,
 * the venue, alumni who came back to help, etc.
 */
export const acknowledgments = [
  "W.T. Woodson High School for hosting our stage",
  "GMU VSA alumni who returned to direct, mentor, and choreograph",
  "Families and friends who fed the cast through every rehearsal",
  "TODO: add specific names from the program's thank-you page",
];

export const contact = {
  email: "gmuvsa@gmu.edu", // TODO: confirm the right inbox
  instagram: "gmu.vsa", // TODO: confirm handle
  facebook: null as string | null, // e.g. "gmuvsa"
  website: "https://www.gmuvsa.org", // TODO: confirm or remove
} as const;
