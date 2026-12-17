// OLG-545. The four public examples from the Investor Profiles library.
//
// The pairings are the library's own labels, read from the beta on Dec 17,
// 2026. The other profiles stay inside the beta. Each reading here is of the
// archetype, written about the archetype and never as a claim about the
// person. No one here is a member or an endorser.
//
// The portraits are the files in public/v2/portraits, with the credits
// Christina supplied on Dec 17 (PORTRAITS.md in the round 1 feedback). Each
// is shown in monochrome. `crop` is the one place a face is framed, and the
// grid and the opened profile both read it, so a face sits the same in both.
//
// The four framings were solved together (Dec 17, round 2) from each file's
// eye centre and eye-to-chin distance, so the eyes share one line at 34
// percent of the tile and the faces share one size. Graham's head meets the
// top of his 1950 photograph, so his face is drawn about a sixth larger to
// reach the same eye line. His 485 by 600 file is never enlarged into a new
// file. At the widest grid it shows about 285 of its pixels across a tile
// 284 pixels wide.
//
// Which four show is decided in lib/featuredInvestors.ts.

import { FEATURED } from "./featuredInvestors";

export type Investor = {
  slug: string;
  name: string;
  company: string;
  archetype: string;
  body: string;
  shadow: string;
  photo: {
    /** The file in public/v2/portraits and its real size. */
    w: number;
    h: number;
    /** object-position, transform-origin and scale. One framing for every size. */
    crop: { focus: string; origin: string; scale: number };
    credit: string;
    source: string;
    edits: string;
    license: string;
    licenseUrl: string | null;
  };
};

/** Every public example with a cleared portrait. The page shows the four named in lib/featuredInvestors.ts. */
export const INVESTOR_POOL: Investor[] = [
  {
    slug: "cathie-wood",
    name: "Cathie Wood",
    company: "ARK Invest",
    archetype: "Momentum Navigator",
    body: "A Momentum Navigator pays close attention to the pace of a move. A slowdown can matter as much as a change in direction.",
    shadow: "When the market drifts sideways, that sensitivity can turn into a lot of second thoughts.",
    photo: {
      w: 1445,
      h: 1790,
      crop: { focus: "50% 50%", origin: "61.5% 20.7%", scale: 1.935 },
      credit: "Caroline Wood",
      source: "https://commons.wikimedia.org/wiki/File:Cathie_Wood_ARK_Invest_Photo.jpg",
      edits: "Responsive crop.",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    },
  },
  {
    slug: "benjamin-graham",
    name: "Benjamin Graham",
    company: "Graham-Newman",
    archetype: "Steady Cultivator",
    body: "A Steady Cultivator is comfortable staying with a small number of ideas for years.",
    shadow: "The harder part is noticing when the original reason for holding on has changed.",
    photo: {
      w: 485,
      h: 600,
      crop: { focus: "50% 0%", origin: "43% 0%", scale: 1.704 },
      credit: "an unknown photographer",
      source: "https://commons.wikimedia.org/wiki/File:Benjamin_Graham_%281894-1976%29_portrait_on_23_March_1950.jpg",
      edits: "Responsive crop.",
      license: "Public domain",
      licenseUrl: null,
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
      w: 3840,
      h: 2561,
      crop: { focus: "51.9% 50%", origin: "50% 5.8%", scale: 1.287 },
      credit: "Gage Skidmore",
      source: "https://commons.wikimedia.org/wiki/File:Michael_Saylor_%2854559554574%29.jpg",
      edits: "Responsive crop.",
      license: "CC BY-SA 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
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
      w: 2375,
      h: 3166,
      crop: { focus: "50% 27.6%", origin: "6.5% 50%", scale: 1.155 },
      credit: "Anders Eidesvik",
      source: "https://commons.wikimedia.org/wiki/File:Jensen_huang_stanford_2026-04-30_010.jpg",
      edits: "Responsive crop.",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    },
  },
];


/** The four on the page, in the order the featured file gives. */
export const INVESTORS: Investor[] = FEATURED.live.map((slug) => {
  const found = INVESTOR_POOL.find((p) => p.slug === slug);
  if (!found) throw new Error(`featuredInvestors names ${slug}, which has no public example`);
  return found;
});
