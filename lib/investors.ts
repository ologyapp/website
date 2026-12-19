// OLG-555. The three public examples from the Investor Profiles library.
//
// Cathie Wood, Michael Saylor and Jensen Huang, as the Dec 18, 2026 brief
// names them. The pairings are the library's own labels, read from the beta.
// Each reading here is of the archetype, written about the archetype and never
// as a claim about the person. No one here is a member or an endorser.
//
// The portraits are the library's own files, copied unchanged from
// public/headshots in beta-web (512 by 512, already cropped square), so the
// site and the app show the same picture. The credit beside each is the one
// on file for that picture in beta-web (data/headshotCredits.json). A portrait
// and its credit move together: to change a face, change both here.
//
// Which three show is decided in lib/featuredInvestors.ts.

import { FEATURED } from "./featuredInvestors";

export type Investor = {
  slug: string;
  name: string;
  company: string;
  archetype: string;
  body: string;
  shadow: string;
  photo: {
    /** The file in public/v2/library, a square of this many pixels. */
    size: number;
    credit: string;
    source: string;
    edits: string;
    /** How the square file sits in its frame, so every face shares one eye line (halfway down) and one size.
        zoom is the file's width over the frame's. x and y are the left and top of the shown part, as a share of the frame.
        The file itself is never recut. */
    frame: { zoom: number; x: number; y: number };
    license: string;
    licenseUrl: string | null;
  };
};

/** Every public example with a library portrait. The page shows the three named in lib/featuredInvestors.ts. */
export const INVESTOR_POOL: Investor[] = [
  {
    slug: "cathie-wood",
    name: "Cathie Wood",
    company: "ARK Invest",
    archetype: "Momentum Navigator",
    body: "A Momentum Navigator pays close attention to the pace of a move. A slowdown can matter as much as a change in direction.",
    shadow: "When the market drifts sideways, that sensitivity can turn into a lot of second thoughts.",
    photo: {
      size: 512,
      credit: "Caroline Wood",
      source: "https://commons.wikimedia.org/wiki/File:Cathie_Wood_ARK_Invest_Photo.jpg",
      edits: "Cropped. Shown in black and white.",
      frame: { zoom: 1.85, x: 0.5604, y: 0.1214 },
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    },
  },
  {
    slug: "michael-saylor",
    name: "Michael Saylor",
    company: "Strategy",
    archetype: "Contrarian Intuit",
    body: "A Contrarian Intuit gets curious when a roomful of people agree. What might everyone be missing?",
    shadow: "Going against the crowd can become a habit of its own. Sometimes the room has a point.",
    photo: {
      size: 512,
      credit: "ReasonTV",
      source: "https://commons.wikimedia.org/wiki/File:Michael_Saylor_2022.png",
      edits: "Cropped. Shown in black and white.",
      frame: { zoom: 1.06, x: 0.06, y: 0.0321 },
      license: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
    },
  },
  {
    slug: "jensen-huang",
    name: "Jensen Huang",
    company: "NVIDIA",
    archetype: "Calibrated Maverick",
    body: "A Calibrated Maverick is comfortable with an idea that sounds unlikely to other people.",
    shadow: "The test comes when the idea feels personal. It can be harder to question a view you’ve spent months defending.",
    photo: {
      size: 512,
      credit: "Anderseidesvik",
      source: "https://commons.wikimedia.org/wiki/File:Jensen_Huang_Stanford_2026-04-30_010_%28cropped%29.jpg",
      edits: "Cropped. Shown in black and white.",
      frame: { zoom: 1.137, x: 0, y: 0.1197 },
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    },
  },
];

/** The three on the page, in the order the featured file gives. */
export const INVESTORS: Investor[] = FEATURED.live.map((slug) => {
  const found = INVESTOR_POOL.find((p) => p.slug === slug);
  if (!found) throw new Error(`featuredInvestors names ${slug}, which has no public example`);
  return found;
});
