// OLG-572. The bodies that ride the home wheel, and which of them each archetype shows.
//
// Christina, Dec 22, 2026. The planets on the archetype graphic change with the archetype in view, after the bodies its
// own chapter names. Source: The Fifteen Archetypes, each chapter's own list of bodies, read in the order the chapter
// names them. A body is listed for an archetype only when that chapter names it.
//
// Pictures only. A body is drawn as the app's own planet art with no name, no sign and no words beside it, and it is
// never set against a sign on the wheel, so the drawing says which bodies and nothing about how a chart is read
// (ruling of Nov 1, 2026).
//
// `at` is the body's own place on the ring, in degrees clockwise from the top. Every body keeps its place, so a body
// two archetypes share never moves when one gives way to the other. The Moon and Saturn keep the places they had in the
// approved drawing. `w` and `h` are in the wheel's own units (the ring is 287 out from the centre).

export type Body = "sun" | "moon" | "mercury" | "mars" | "saturn" | "uranus" | "neptune" | "pluto";

export const BODIES: { name: Body; at: number; w: number; h: number }[] = [
  { name: "mercury", at: 10, w: 24, h: 24 },
  { name: "saturn", at: 58, w: 86, h: 42 },
  { name: "pluto", at: 100, w: 22, h: 22 },
  { name: "sun", at: 145, w: 44, h: 44 },
  { name: "neptune", at: 183, w: 40, h: 40 },
  { name: "mars", at: 221, w: 30, h: 30 },
  { name: "uranus", at: 268, w: 36, h: 36 },
  { name: "moon", at: 318, w: 36, h: 36 },
];

/** By archetype slug. */
export const WHEEL_BODIES: Record<string, Body[]> = {
  "volatility-warden": ["mars", "moon", "saturn"],
  "contrarian-intuit": ["sun", "moon", "mars", "saturn"],
  "pattern-sentinel": ["mars", "moon", "sun", "saturn", "mercury"],
  "rhythm-steward": ["mars", "sun", "moon", "saturn"],
  "position-architect": ["mars", "sun", "moon", "saturn"],
  "steady-cultivator": ["mars", "sun", "moon", "saturn"],
  "momentum-navigator": ["mars", "moon", "sun"],
  "calibrated-maverick": ["uranus", "sun", "moon", "saturn", "mercury"],
  "intuitive-visionary": ["mars", "sun", "moon", "saturn", "neptune"],
  "breakout-hunter": ["mars", "sun"],
  "sentiment-analyst": ["mars", "sun", "moon"],
  "timing-purist": ["mars", "sun", "moon", "saturn"],
  "trend-tactician": ["mars", "sun", "moon", "saturn"],
  "risk-alchemist": ["mars", "sun", "moon", "saturn", "pluto"],
  "reserved-operator": ["mars", "sun", "moon", "saturn", "mercury"],
};
