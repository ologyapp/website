// OLG-565. The archetype library at /archetypes, carried from the Figma page
// "06 / Financial astrology / Archetypes" (Dec 19, 2026).
//
// The fifteen names, taglines and accents come from lib/archetypes.ts, the
// locked set. This file adds only what the library says about each one: the
// two short paragraphs its profile opens to, in the words of the Figma
// profile overlays. The first describes a tendency, the second the blind spot
// that can come with it. Neither describes a reader or tells anyone what to
// trade.
//
// Order. Alphabetical, numbered 01 to 15. The Figma numbers Calibrated
// Maverick before Breakout Hunter, the one card out of alphabetical order, and
// the library puts it back in its place (reversible on Christina's word).

import { ARCHETYPES, type Archetype } from "./archetypes";

export const DIRECTORY_TITLE = "The 15 Trader Archetypes | Ology";
export const DIRECTORY_DESCRIPTION =
  "Meet Ology’s 15 trader archetypes. See how different traders approach risk, conviction and pressure, and open each profile to read more.";
export const DIRECTORY_PUBLISHED = "2026-12-18";
export const DIRECTORY_MODIFIED = "2026-12-19";

const PROFILES: Record<string, [string, string]> = {
  "breakout-hunter": [
    "You’re quick to notice a price breaking out of a range. You may have watched it bounce between the same two levels for days.",
    "After all that waiting, a few seconds above the high can feel like enough evidence.",
  ],
  "calibrated-maverick": [
    "You’re comfortable backing an idea that few people agree with. You can spell out exactly what would have to happen for it to work.",
    "Once you’ve made your case, it can be harder to give the evidence against it the same attention.",
  ],
  "contrarian-intuit": [
    "When everyone agrees on a trade, you get curious about the other side of it.",
    "You can spend so much time looking for what the crowd missed that you overlook what they got right.",
  ],
  "intuitive-visionary": [
    "You can see how an idea might play out long before it looks obvious to anyone else.",
    "A long time horizon can make it hard to tell when an idea needs a second look.",
  ],
  "momentum-navigator": [
    "You’re most comfortable when a move is already under way. A change in pace gets your attention.",
    "When the market drifts sideways, you may find yourself changing your mind with every small move.",
  ],
  "pattern-sentinel": [
    "You know exactly what you want to see before you trade. If a piece is missing, you’re comfortable sitting out.",
    "It can be hard to spot the difference between a rule that keeps you disciplined and one you’ve outgrown.",
  ],
  "position-architect": [
    "You think about how each position fits with everything else you own.",
    "The more time you spend weighing the whole portfolio, the harder it may be to act on one idea.",
  ],
  "reserved-operator": [
    "You’re comfortable going months without a trade. Once an idea clears the bar, you can commit quickly.",
    "After a long stretch on the sidelines, it’s easy to find one more reason to wait.",
  ],
  "rhythm-steward": [
    "You pay attention to how long a move usually lasts. Waiting for a familiar point in the cycle comes naturally.",
    "A turn can feel overdue just because it came sooner the last few times.",
  ],
  "risk-alchemist": [
    "You’re drawn to situations where the possible gain looks large next to the risk you’ve considered.",
    "Even a careful plan can hide a risk you took for granted.",
  ],
  "sentiment-analyst": [
    "You’re thinking about the people on the other side of the trade. Who got in late? Who’s starting to get nervous?",
    "You may have a good read on the crowd and still be surprised by how long the mood lasts.",
  ],
  "steady-cultivator": [
    "You’d happily spend months getting to know one company and stay with it for years.",
    "When you’ve owned something for a long time, it can take a while to notice your reasons for keeping it have changed.",
  ],
  "timing-purist": [
    "You can love an idea and spend the whole day waiting for the moment you had in mind.",
    "Once the moment passes, you may keep comparing every opportunity with the one you missed.",
  ],
  "trend-tactician": [
    "You tend to notice a change in pace before you can explain what caught your attention.",
    "A small change in pace can look like the start of a reversal that never comes.",
  ],
  "volatility-warden": [
    "A sharp drop can bring a trade into focus for you. Even when the price is moving fast, you can take your time.",
    "You’ve seen a lot of drops reverse. It can be easy to assume this one will, too.",
  ],
};

export type DirectoryRow = Archetype & { profile: [string, string]; number: string };

/** All fifteen, in alphabetical order, numbered, each with its profile. */
export const DIRECTORY: DirectoryRow[] = [...ARCHETYPES]
  .sort((a, b) => a.name.localeCompare(b.name))
  .map((a, i) => {
    const profile = PROFILES[a.slug];
    if (!profile) throw new Error(`The library has no profile for ${a.slug}`);
    return { ...a, profile, number: String(i + 1).padStart(2, "0") };
  });
