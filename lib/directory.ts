// OLG-555. The words of the archetype directory at /archetypes.
//
// The fifteen names, signatures and accents come from lib/archetypes.ts, the
// locked set. This file adds only what the directory itself says: one journal
// prompt for each archetype, and the three example reactions that open the
// page. A prompt is a question to bring to a journal entry. It describes no
// one and tells no one what to trade. The words are from the Figma final
// website page (Dec 18, 2026).

import { ARCHETYPES, type Archetype } from "./archetypes";

export const DIRECTORY_TITLE = "Trader Archetypes: 15 Types | Ology";
export const DIRECTORY_DESCRIPTION =
  "Browse Ology’s 15 trader archetypes. Each one comes with a signature and a question you can bring to your next journal entry.";
export const DIRECTORY_PUBLISHED = "2026-12-18";

const PROMPTS: Record<string, string> = {
  "breakout-hunter": "Did I feel rushed by the speed of the move?",
  "calibrated-maverick": "Which fact would challenge my strongest belief?",
  "contrarian-intuit": "Would I see it differently if nobody agreed?",
  "intuitive-visionary": "What evidence would support that first instinct?",
  "momentum-navigator": "When did the move start to lose strength?",
  "pattern-sentinel": "Which part of my setup was still missing?",
  "position-architect": "Did each decision fit my overall plan?",
  "reserved-operator": "What turned a long wait into a quick decision?",
  "rhythm-steward": "What was I waiting to see change?",
  "risk-alchemist": "What loss had I prepared for in advance?",
  "sentiment-analyst": "Where did the crowd’s mood enter my thinking?",
  "steady-cultivator": "When did I last revisit the original idea?",
  "timing-purist": "What would have made the timing feel right?",
  "trend-tactician": "Which change first caught my attention?",
  "volatility-warden": "Did the risk change while I stayed calm?",
};

export type DirectoryRow = Archetype & { prompt: string };

/** All fifteen, in alphabetical order, each with its journal prompt. */
export const DIRECTORY: DirectoryRow[] = [...ARCHETYPES]
  .sort((a, b) => a.name.localeCompare(b.name))
  .map((a) => {
    const prompt = PROMPTS[a.slug];
    if (!prompt) throw new Error(`The directory has no journal prompt for ${a.slug}`);
    return { ...a, prompt };
  });

// One selloff, three reactions. Each is an illustration of an archetype, in
// the first person, and belongs to no real trader. `photo` is the file in
// public/v2/reactions with its real size. `at` is where the picture is held
// when the card crops it.
export type Reaction = {
  slug: string;
  name: string;
  quote: string;
  photo: { file: string; w: number; h: number; at: string };
};

export const REACTIONS: Reaction[] = [
  {
    slug: "volatility-warden",
    name: "Volatility Warden",
    quote: "I’m calm about the drop. Does my original reason for staying in still hold?",
    photo: { file: "wave", w: 1400, h: 933, at: "50% 50%" },
  },
  {
    slug: "momentum-navigator",
    name: "Momentum Navigator",
    quote: "I noticed the rebound slowing down before I noticed how far the price had fallen.",
    photo: { file: "road", w: 1024, h: 1024, at: "50% 20%" },
  },
  {
    slug: "pattern-sentinel",
    name: "Pattern Sentinel",
    quote: "I’m still looking for the same setup I wrote down this morning. I haven’t seen it yet.",
    photo: { file: "ridges", w: 1024, h: 1024, at: "50% 30%" },
  },
];
