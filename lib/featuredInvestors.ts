// OLG-545, OLG-555. Which three investors the home page shows, and how that changes.
//
// The rule Christina set on Dec 17, 2026, with the three she named on Dec 18.
// One seat may rotate each week. A newcomer needs all of these.
//   1. An existing Ology profile with an approved archetype (the beta library).
//   2. The library portrait in public/v2/library with its credit in lib/investors.ts,
//      both taken together from beta-web (public/headshots and data/headshotCredits.json).
//   3. Current interest shown by at least two independent sources dated inside
//      the last 14 days. A stock move alone does not count.
// If nothing qualifies, the week is skipped and the page stays as it is.
//
// `live` is what the page shows. Nothing writes to it but a person. The
// weekly run (npm run featured) only prints a proposal and never writes a
// file. A person copies an approved proposal into `proposal` and `live` in
// a pull request Christina approves, and going back is restoring the
// previous `live` line.

export type Evidence = { title: string; publisher: string; url: string; date: string };

export type Proposal = {
  week: string;
  out: string;
  in: string;
  evidence: Evidence[];
  note: string;
};

export const FEATURED: {
  live: [string, string, string];
  /** Automatic publication. Off until Christina turns it on. */
  autoPublish: false;
  /** The seat that may rotate. */
  rotatingSeat: number;
  proposal: Proposal | null;
  history: { week: string; live: string[]; decidedBy: string }[];
} = {
  live: ["cathie-wood", "michael-saylor", "jensen-huang"],
  autoPublish: false,
  rotatingSeat: 1,
  proposal: null,
  history: [
    { week: "2026-12-14", live: ["cathie-wood", "benjamin-graham", "michael-saylor", "jensen-huang"], decidedBy: "Christina, v2 design" },
    { week: "2026-12-14", live: ["cathie-wood", "michael-saylor", "jensen-huang"], decidedBy: "Christina, Dec 18 brief and Figma comment" },
  ],
};
