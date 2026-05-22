/**
 * Single source of truth for site content. Drop YouTube IDs / bio paths into
 * the TODO slots and the rest of the site picks them up automatically.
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
  posterPath: "/poster.png",
} as const;

export const synopsis = {
  heading: "The Story",
  body: `Occurring in the Pixar Universe, the Grown UP versions of Russell and Boo, accompanied by Disney's Raya, embark on a quest to assemble a magical set of armor based on Vietnamese folklore to stop Jack-Jack from destroying the wilderness. On their journey throughout Vietnam, they encounter fierce beasts, treacherous traps, and personal hardships — using their wit and will to overcome them. As they travel through notable locations throughout Vietnam, they meet a host of characters, making both allies and enemies, and discover the truth about everlasting memories. Will our trio be able to stay one step ahead of Jack-Jack and his destructive ways, or will their efforts be in vain? Only time will tell in this thrilling adventure filled with magic, mystery, and heart.`,
  pullQuote: "Honor the past. Embrace the present. Shape the future.",
} as const;

export const videos = {
  trailer: {
    id: null as string | null, // TODO: YouTube ID for the trailer
    title: "Official Trailer",
  },
  fullShow: {
    id: null as string | null, // TODO: YouTube ID for the full recording
    title: "Full Performance",
  },
  /**
   * Individual performance clips — displayed on the /performances page.
   * Each entry: { id: YouTube video ID, title, performer (optional) }
   */
  clips: [
    // TODO: paste performance clips here as you upload them.
    // { id: "abc123", title: "Opening Number", performer: "Full Cast" },
  ] as Array<{ id: string; title: string; performer?: string }>,
} as const;

export type CastMember = {
  actor: string;
  character: string;
  /**
   * Path under /public to the actor's bio PDF or image. Drop PDFs in
   * public/cast/ — the Cast component renders a "View Bio" link when set.
   * Once converted to JPG/PNG, also works as an inline preview.
   */
  bio: string | null;
};

/** Lead cast — gets large cards, headshot space, and bio links. */
export const mainCast: CastMember[] = [
  { actor: "Alexander Nguyen", character: "Russell Nguyen", bio: null /* TODO: /cast/alexander-nguyen.pdf */ },
  { actor: "Courtney Le", character: "Boo Vu", bio: null /* TODO: /cast/courtney-le.pdf */ },
  { actor: "Sophia Nguyen", character: "Raya Tran", bio: null /* TODO: /cast/sophia-nguyen.pdf */ },
  { actor: "Cece Doan-Ha", character: "Darla", bio: null /* TODO: /cast/cece-doan-ha.pdf */ },
  { actor: "Dylan Dasig", character: "Harris / Hamish / Hubert", bio: null /* TODO: /cast/dylan-dasig.pdf */ },
  { actor: "Shaq Tantu", character: 'Jack-Jack "Vương" Parr', bio: null /* TODO: /cast/shaq-tantu.pdf */ },
];

/** Supporting cast — compact grid, no bio panel. */
export const sideCast: Array<{ actor: string; character: string }> = [
  { actor: "Guppy Vo", character: "Mr. Fredricksen" },
  { actor: "Justin Dang", character: "Hiro Hamada" },
  { actor: "Darwin Rodriguez", character: "Chief Benja Tran" },
  { actor: "Jacquelin Vo", character: "Ma Da Spirit I" },
  { actor: "Sammy Nguyen", character: "Ma Da Spirit II" },
  { actor: "Daniel Nguyen", character: "Kim Quy" },
  { actor: "Nathan Luong", character: "Fisherman" },
  { actor: "Khai Nguyen", character: "Lê Lợi" },
];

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

export type Sponsor = { name: string; url: string | null; logo: string | null };

export const sponsors: {
  platinum: Sponsor[];
  gold: Sponsor[];
  silver: Sponsor[];
} = {
  platinum: [
    { name: "Vietnamese Youth Educational Association of Washington D.C. (VYEA)", url: null, logo: null },
    { name: "Dupont Central Jewelry", url: null, logo: null },
  ],
  gold: [
    { name: "Asian American Community Center", url: null, logo: null },
  ],
  silver: [
    { name: "Eden Center", url: null, logo: null },
    { name: "Noval DC", url: null, logo: null },
    { name: "Drunk Fruit", url: null, logo: null },
    { name: "Len V. Tran", url: null, logo: null },
  ],
};

export const acknowledgments = [
  "W.T. Woodson High School for hosting our stage",
  "GMU VSA alumni who returned to direct, mentor, and choreograph",
  "Families and friends who fed the cast through every rehearsal",
  "TODO: add specific names from the program's thank-you page",
];

export const contact = {
  email: "gmuvsa@gmu.edu", // TODO: confirm the right inbox
  instagram: "gmu.vsa", // TODO: confirm handle
  facebook: null as string | null,
  website: "https://www.gmuvsa.org", // TODO: confirm or remove
} as const;
