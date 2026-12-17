// OLG-545. The four public examples from the Investor Profiles library.
//
// The pairings are the library's own labels, read from the beta on Dec 17,
// 2026. The other profiles stay inside the beta. Each reading here is of the
// archetype, written about the archetype and never as a claim about the
// person. No one here is a member or an endorser.
//
// The photo credits are the beta's own credit records. Each portrait is
// shown in monochrome with a responsive crop.

export type Investor = {
  slug: string;
  name: string;
  company: string;
  archetype: string;
  body: string;
  shadow: string;
  photo: {
    credit: string;
    source: string;
    edits: string;
    license: string;
    licenseUrl: string | null;
  };
};

export const INVESTORS: Investor[] = [
  {
    slug: "cathie-wood",
    name: "Cathie Wood",
    company: "ARK Invest",
    archetype: "Momentum Navigator",
    body: "A Momentum Navigator pays close attention to the pace of a move. A slowdown can matter as much as a change in direction.",
    shadow: "When the market drifts sideways, that sensitivity can turn into a lot of second thoughts.",
    photo: {
      credit: "Caroline Wood",
      source: "https://commons.wikimedia.org/wiki/File:Cathie_Wood_ARK_Invest_Photo.jpg",
      edits: "Cropped.",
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
      credit: "an unknown photographer",
      source: "https://commons.wikimedia.org/wiki/File:Benjamin_Graham_%281894-1976%29_portrait_on_23_March_1950.jpg",
      edits: "Cropped and colorized.",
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
      credit: "ReasonTV",
      source: "https://commons.wikimedia.org/wiki/File:Michael_Saylor_2022.png",
      edits: "Cropped.",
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
      credit: "Anderseidesvik",
      source: "https://commons.wikimedia.org/wiki/File:Jensen_Huang_Stanford_2026-04-30_010_%28cropped%29.jpg",
      edits: "Cropped.",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    },
  },
];
