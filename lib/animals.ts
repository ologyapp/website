// OLG-572. The animal each archetype carries in the library. Christina's pairing and her illustrations, from the Figma file
// 2027 Ologyapp.com (Animal illustrations, Dec 22, 2026).
//
// Each drawing is one picture used as a mask (public/v2/animals), so its colour is the archetype's own locked accent and
// never a colour of its own. `w` and `h` are the size the drawing has on her library card at 1440, cut to the drawing
// itself, so every animal starts on the card's text edge. The animal is decoration: a card's name is the archetype.

export type Animal = { animal: string; w: number; h: number };

export const ANIMALS: Record<string, Animal> = {
  "breakout-hunter": { animal: "Cheetah", w: 106.7, h: 31.5 },
  "calibrated-maverick": { animal: "Snow leopard", w: 103.4, h: 37.7 },
  "contrarian-intuit": { animal: "Red fox", w: 58.2, h: 62.6 },
  "intuitive-visionary": { animal: "Humpback whale", w: 105.7, h: 34.2 },
  "momentum-navigator": { animal: "Sailfish", w: 107.5, h: 47.4 },
  "pattern-sentinel": { animal: "Praying mantis", w: 100.3, h: 51.6 },
  "position-architect": { animal: "Acorn woodpecker", w: 32.9, h: 59.3 },
  "reserved-operator": { animal: "Green tree python", w: 102.4, h: 42.8 },
  "rhythm-steward": { animal: "Reindeer", w: 76.6, h: 63.7 },
  "risk-alchemist": { animal: "Octopus", w: 96.2, h: 52.2 },
  "sentiment-analyst": { animal: "Crow", w: 83.3, h: 62.3 },
  "steady-cultivator": { animal: "Bison", w: 89.2, h: 54.6 },
  "timing-purist": { animal: "Kingfisher", w: 70.2, h: 63.5 },
  "trend-tactician": { animal: "Platypus", w: 106.4, h: 29 },
  "volatility-warden": { animal: "Gorilla", w: 79.5, h: 63.2 },
};

/** The mask and the size of one animal, as style for the element that draws it. */
export const animalArt = (slug: string, size: "s" | "l" = "s") => {
  const a = ANIMALS[slug];
  return { "--art": `url(/v2/animals/${slug}-${size}.webp)`, "--bw": a.w, "--bh": a.h } as React.CSSProperties;
};
