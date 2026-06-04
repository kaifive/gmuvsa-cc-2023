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
  eventbriteUrl:
    "https://www.eventbrite.com/e/grown-up-ky-uc-vinh-cuu-gmuvsa-2023-culture-show-registration-514974792467",
} as const;

export const synopsis = {
  heading: "The Story",
  body: `Occurring in the Pixar Universe, the Grown UP versions of Russell and Boo, accompanied by Disney's Raya, embark on a quest to assemble a magical set of armor based on Vietnamese folklore to stop Jack-Jack from destroying the wilderness. On their journey throughout Vietnam, they encounter fierce beasts, treacherous traps, and personal hardships — using their wit and will to overcome them. As they travel through notable locations throughout Vietnam, they meet a host of characters, making both allies and enemies, and discover the truth about everlasting memories. Will our trio be able to stay one step ahead of Jack-Jack and his destructive ways, or will their efforts be in vain? Only time will tell in this thrilling adventure filled with magic, mystery, and heart.`,
} as const;

export const videos = {
  trailer: {
    id: "idD1DCLmpI8" as string | null,
    title: "Official Trailer",
  },
  fullShow: {
    id: "V5Iw1Mx7ovI" as string | null,
    title: "Full Performance",
    /** Where the play itself begins (Act I Scene I) — used by Hero CTA. */
    showStart: "37:02",
  },
} as const;

/**
 * Helper to convert "mm:ss" / "h:mm:ss" timestamps to seconds for YouTube's
 * embed `start` / `end` URL params.
 */
export function parseTimestamp(t: string): number {
  const parts = t.split(":").map(Number);
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  return parts[0] || 0;
}

/**
 * Generic "deep-link into the full show at a timestamp" clip — used by both
 * the Scenes and Performances galleries.
 */
export type Clip = {
  /** Display title (e.g. "The Wilderness Explorer") */
  title: string;
  /** Optional chapter label rendered as an eyebrow above the title */
  chapter?: string;
  /** Optional performer / performance descriptor (rendered italic) */
  performer?: string;
  /** Timestamp in "mm:ss" or "h:mm:ss" */
  start: string;
  /** Optional end timestamp — auto-stops playback at this point */
  end?: string;
};

/**
 * Show structure — every scene + ceremony in narrative order. Each card opens
 * the full-show recording at its timestamp.
 */
export const scenes: Clip[] = [
  { title: "Lion Dance", start: "0:00" },
  { title: "Opening Ceremony", start: "9:54" },
  { chapter: "Act I · Scene I", title: "The Wilderness Explorer", performer: "Martial Arts I", start: "37:02" },
  { chapter: "Act I · Scene II", title: "The Calm", performer: "Variety Act · Carmella Dadulla Cuneo", start: "41:36" },
  { chapter: "Act I · Scene III", title: "The Storm", performer: "Modern Fashion", start: "48:03" },
  { chapter: "Act I · Scene IV", title: "Someone has to Help", start: "58:06" },
  { chapter: "Act II.a · Scene I", title: "The First Step", performer: "Traditional Dance I", start: "1:02:30" },
  { chapter: "Act II.a · Scene II", title: "Allegiance", start: "1:10:29" },
  { chapter: "Act II.a · Scene III", title: "Belly of the Beast", performer: "Variety Act · Lion Dance", start: "1:14:24" },
  { chapter: "Act II.a · Scene IV", title: "Giggles and Riddles", performer: "Traditional Fashion", start: "1:19:22" },
  { chapter: "Act II.a · Scene V", title: "Loose Ends", performer: "Modern Dance I", start: "1:33:07" },
  { chapter: "Act II.b · Scene VI", title: "Once Upon a Time", start: "1:41:08" },
  { chapter: "Act II.b · Scene VII", title: "The Legend of Lê Lợi", performer: "Martial Arts II", start: "1:42:40" },
  { chapter: "Act II.b · Scene VIII", title: "Out of the Past", start: "1:48:29" },
  { chapter: "Act II.b · Scene IX", title: "The Lost Sword", performer: "Traditional Dance II", start: "1:50:24" },
  { chapter: "Act II.b · Scene X", title: "Ambush", start: "1:56:04" },
  { chapter: "Act III · Scene I", title: "Russell Alone", start: "2:00:37" },
  { chapter: "Act III · Scene II", title: "The Truth Shall Set You Free", start: "2:02:00" },
  { chapter: "Act III · Scene III", title: "Civil War", start: "2:05:01" },
  { chapter: "Act III · Scene IV", title: "In Loving Memory", start: "2:06:33" },
  { chapter: "Act III · Scene V", title: "All That Really Matters", performer: "Modern Dance II · Variety Act · Board Dance", start: "2:10:03" },
  { title: "Closing Ceremony", start: "2:18:14" },
];

/**
 * Standalone performance highlights — dance / fashion / martial arts / variety
 * acts pulled out of the show for a focused gallery.
 */
export type Performance = Clip & {
  /** Discipline tag — displayed as the colored category badge. */
  category?: "martial" | "dance" | "fashion" | "variety";
  /** Modern vs Traditional designation — displayed as a tag */
  style?: "modern" | "traditional";
  /** Director credits (rendered "Dir. X, Y, Z") */
  directors?: string[];
  /** Choreographer credits (rendered "Chor. X, Y") */
  choreographers?: string[];
  /** Presenting group credit (e.g. lion dance troupe) */
  presentedBy?: string;
};

export const performances: Performance[] = [
  {
    title: "Lion Dance I",
    category: "variety",
    style: "traditional",
    start: "0:00",
    end: "9:19",
    presentedBy: "Lạc Long Quân Lion Dance Team",
  },
  {
    title: "Martial Arts I",
    category: "martial",
    style: "modern",
    start: "38:21",
    end: "39:04",
    directors: ["Khai Nguyễn"],
    choreographers: ["Khai Nguyễn"],
  },
  {
    title: "Fight Scene I",
    category: "martial",
    style: "modern",
    start: "39:49",
    end: "40:34",
    directors: ["Khai Nguyễn"],
    choreographers: ["Khai Nguyễn"],
  },
  {
    title: "Carmella Dadulla Cuneo",
    category: "variety",
    style: "modern",
    start: "41:36",
    end: "43:56",
  },
  {
    title: "Modern Fashion",
    category: "fashion",
    style: "modern",
    start: "48:55",
    end: "54:12",
    directors: ["Ethan Thái", "Britney Nguyễn", "Katherine Phan"],
  },
  {
    title: "Traditional Dance I",
    category: "dance",
    style: "traditional",
    start: "1:03:09",
    end: "1:07:08",
    directors: ["Daniel Nguyễn", "Don Trần", "Megan Trần", "Lara Trần"],
    choreographers: ["Daniel Nguyễn", "Don Trần", "Megan Trần", "Lara Trần"],
  },
  {
    title: "Lion Dance II",
    category: "variety",
    style: "traditional",
    start: "1:16:24",
    end: "1:17:52",
    presentedBy: "Lạc Long Quân Lion Dance Team",
  },
  {
    title: "Traditional Fashion",
    category: "fashion",
    style: "traditional",
    start: "1:21:50",
    end: "1:28:43",
    directors: ["Ethan Thái", "Britney Nguyễn", "Katherine Phan"],
  },
  {
    title: "Modern Dance I",
    category: "dance",
    style: "modern",
    start: "1:36:15",
    end: "1:38:00",
    directors: ["Jack Vương", "Darwin Rodriguez", "Jacqueline Võ"],
    choreographers: ["Phillip Nguyễn", "Hailey Lee"],
  },
  {
    title: "Martial Arts II",
    category: "martial",
    style: "modern",
    start: "1:44:04",
    end: "1:44:59",
    directors: ["Khai Nguyễn"],
    choreographers: ["Khai Nguyễn"],
  },
  {
    title: "Fight Scene II",
    category: "martial",
    style: "modern",
    start: "1:46:14",
    end: "1:46:41",
    directors: ["Khai Nguyễn"],
    choreographers: ["Khai Nguyễn"],
  },
  {
    title: "Traditional Dance II",
    category: "dance",
    style: "traditional",
    start: "1:51:19",
    end: "1:54:10",
    directors: ["Daniel Nguyễn", "Don Trần", "Megan Trần", "Lara Trần"],
    choreographers: ["Dinah Lê"],
  },
  {
    title: "Modern Dance II",
    category: "dance",
    style: "modern",
    start: "2:12:14",
    end: "2:14:30",
    directors: ["Jack Vương", "Darwin Rodriguez", "Jacqueline Võ"],
    choreographers: ["Jay Hutchinson", "Dhanzel Mangona"],
  },
  {
    title: "Board Dance",
    category: "variety",
    style: "modern",
    start: "2:14:53",
    end: "2:17:58",
    choreographers: ["Jay Hutchinson"],
  },
];

export type CastMember = {
  actor: string;
  character: string;
  /** Path under /public to the character's poster image (inline on the card). */
  bio: string | null;
};

/** Lead cast — large cards with the character poster inline. */
export const mainCast: CastMember[] = [
  { actor: "Alexander Nguyễn", character: "Russell Nguyễn", bio: "/cast/russell poster-1.png" },
  { actor: "Courtney Lê", character: "Boo Vũ", bio: "/cast/boo poster-1.png" },
  { actor: "Sophia Nguyễn", character: "Raya Trần", bio: "/cast/RAYA POSTER-1.png" },
  { actor: "Cece Đoàn-Hà", character: "Darla", bio: "/cast/darla poster-1.png" },
  { actor: "Shaq Tantu", character: 'Jack-Jack "Vương" Parr', bio: "/cast/jackjack poster-1.png" },
  { actor: "Dylan Dasig", character: "Harris / Hamish / Hubert", bio: "/cast/dylan poster-1.png" },
];

/** Supporting cast — compact grid, no bio panel. */
export const sideCast: Array<{ actor: string; character: string }> = [
  { actor: "Guppy Võ", character: "Mr. Fredricksen" },
  { actor: "Justin Đặng", character: "Hiro Hamada" },
  { actor: "Darwin Rodriguez", character: "Chief Benja Trần" },
  { actor: "Jacqueline Võ", character: "Ma Da Spirit I" },
  { actor: "Sammy Nguyễn", character: "Ma Da Spirit II" },
  { actor: "Daniel Nguyễn", character: "Kim Quy" },
  { actor: "Nathan Lương", character: "Fisherman" },
  { actor: "Khai Nguyễn", character: "Lê Lợi" },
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
    { name: "Asian American Community Center (AACC)", url: null, logo: null },
    { name: "Asian & Pacific Islander American Vote (APIAVote)", url: null, logo: null },
  ],
  silver: [
    { name: "Eden Center", url: null, logo: null },
    { name: "Noval DC", url: null, logo: null },
    { name: "Drunk Fruit", url: null, logo: null },
    { name: "Len V. Trần", url: null, logo: null },
  ],
};

export const schedule: Array<{
  time: string;
  title: string;
  description: string;
  /** When true, the description renders as a button that opens the full-show modal. */
  openFullShow?: boolean;
}> = [
  { time: "2:00 PM", title: "Doors Open to the Public", description: "Come when doors open to participate in our preshow entertainment" },
  { time: "3:00 PM", title: "Opening Ceremonies", description: "Featuring guest performances and speeches from our officers" },
  { time: "3:30 PM", title: "Act I & Act II.a", description: "Meet our characters and follow the beginning of an unforgettable journey throughout Vietnam" },
  { time: "4:30 PM", title: "Intermission", description: "Don't miss a word from our sponsors and participate in our exciting raffles" },
  { time: "4:50 PM", title: "Act II.b & Act III", description: "Watch as our story unfolds as our characters continue their journey and uncover the truth" },
  { time: "5:30 PM", title: "Closing Ceremonies", description: "Stay for our curtain call" },
  {
    time: "6:00 PM",
    title: "Doors Close to the Public",
    description: "Rewatch our Culture Show recording",
    openFullShow: true,
  },
];

export const scheduleNote =
  "Schedule is subject to change. Check back here for the most up to date information.";

export const faqs: Array<{ question: string; answer: string[] }> = [
  {
    question: "Who can attend Culture Show?",
    answer: [
      "Our show is publicly open! The plot of Grown UP: Ký Ức Vĩnh Cửu, is designed to be enjoyable for people of all ages, genders, and ethnic backgrounds. While a majority of the production will be in English, each scene will be accompanied by a Vietnamese summary that audience members can read to follow along with the show. The production is also open to individuals outside of the Vietnamese-American community who seek to learn more about Vietnamese culture and traditions.",
    ],
  },
  {
    question: "Do I need to RSVP?",
    answer: [
      "Yes, you will need to RSVP in order to attend Culture Show. This will ensure that we have an accurate headcount and can make the necessary preparations for our production. Please make sure to RSVP through our RSVP link as soon as possible, as spots may fill up quickly. Sponsors and special guests will be provided with a promo code in order to have their seats reserved ahead of time.",
    ],
  },
  {
    question: "How can I support GMUVSA and Culture Show?",
    answer: [
      "Attending our Culture Show is the easiest way of supporting GMUVSA and the Culture Show. Be sure to use the RSVP link to reserve your ticket before the show.",
      "For GMU students and alumni who wish to participate in the show, reach out to our organization for more information. You do not need to be in the Vietnamese Student Association (VSA) to participate in the show.",
      "For information regarding our sponsorship packages, please contact our Culture Chairs Khai Nguyễn & Jen Phạm at the following email address: gmuvsa.culturechair@gmail.com.",
    ],
  },
  {
    question: "Does Culture Show cost money?",
    answer: [
      "No! GMUVSA promotes inclusivity by making attendance at Culture Show completely free of charge. Concessions, raffle tickets, and merchandise will be available for sale prior to the show when doors open, as well as during our intermission. All proceeds from sales will be donated to our Collective Philanthropy Project: One Body Village.",
    ],
  },
  {
    question: "What is the Collective Philanthropy Project?",
    answer: [
      "Every academic year, UNAVSA selects a new Collective Philanthropy Project (CPP) for VSAs to dedicate our efforts and funds to. This 2022-2023 academic year will be dedicated to The One Body Village. The mission of the One Body Village is to improve the lives of high-risk and sexually exploited children by giving them shelter, education, medical care, psychological counseling, and vocational training — and to prevent child sexual exploitation by educating and empowering communities to be catalysts for change.",
      "One Body Village, founded in 1999, is a non-profit organization that aims to rescue, restore, and rebuild the lives of sexually exploited children in Southeast Asia, including Vietnam and Cambodia. Its name was derived from an African proverb, “It takes a village to raise a child” — meaning it takes an entire community of different people interacting with children in order for a child to experience and grow in a safe environment.",
      "In partnership with One Body Village Canada and One Body Village Vietnam (known as Nhịp Cầu Hạnh Phúc), they deliver programs aimed at rescue, restoration, and prevention of child sexual exploitation. This year, OBV's project is to help the child survivors of sexual abuse and exploitation regain their human dignity, realize their self-worth, and restore their self-esteem through art therapy.",
    ],
  },
];

export const contact = {
  email: "gmuvsa@gmu.edu", // TODO: confirm the right inbox
  instagram: "gmu.vsa", // TODO: confirm handle
  facebook: null as string | null,
  website: "https://www.gmuvsa.org", // TODO: confirm or remove
} as const;
