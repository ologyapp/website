// OLG-545. The words of the public guide at /financial-astrology.
//
// The Trade DNA lines are one demonstration account's reading, in the
// product's own words and in the fixed order Risk, Pressure, Conviction,
// Discipline, Horizon. The journal questions are editorial suggestions.
//
// Every history row names what its source says and no more. Each source
// was opened on Dec 17, 2026 (see the pull request for what each one says).
// The studies looked at markets. Neither says anything about a person's
// reading, and the page says so.

export const GUIDE_TITLE = "Financial Astrology for Traders | Ology";
export const GUIDE_HEADLINE = "Financial Astrology for Traders";
export const GUIDE_DESCRIPTION =
  "Learn how traders use financial astrology, what lunar studies examined and how a birth chart can prompt reflection on a trading decision.";
export const GUIDE_PUBLISHED = "2026-12-17";
export const GUIDE_MODIFIED = "2026-12-17";

export const DNA_DEMO = {
  archetype: "Volatility Warden",
  // Which reading shows first. Pressure, as in the approved design.
  open: 1,
  readings: [
    {
      dimension: "Risk",
      line: "You weigh both sides before committing and hedge by instinct. Lopsided exposure makes you uneasy.",
      ask: "How much uncertainty felt comfortable before the price started moving?",
    },
    {
      dimension: "Pressure",
      line: "Under pressure your pride gets into the position. Letting go of a winner feels like losing face.",
      ask: "When the trade turned, were you thinking about your original plan or how far ahead you’d been?",
    },
    {
      dimension: "Conviction",
      line: "Your conviction is built on process. You stake yourself on the rigor, not on the outcome of any single trade.",
      ask: "What would have changed your mind?",
    },
    {
      dimension: "Discipline",
      line: "Your discipline is systematic, made for strategies that are rule-bound and unconventional at the same time.",
      ask: "Which part of your plan was hardest to follow?",
    },
    {
      dimension: "Horizon",
      line: "Your natural clock adapts to the market.",
      ask: "How long did you expect to be in the trade when you first opened it?",
    },
  ],
};

export type HistoryRow = {
  year: string;
  /** What kind of record this is, shown under the date. */
  kind: string;
  /** Plain words. `title`, when set, is a work named inside `text` and is set in italics. */
  text: string;
  title?: string;
  sources: { label: string; href: string }[];
};

export const HISTORY: HistoryRow[] = [
  {
    year: "1926",
    kind: "Memoir",
    text: "In her memoir The Bowl of Heaven, Evangeline Adams wrote that she had read J.P. Morgan’s horoscope and regularly described planetary movements to him.",
    title: "The Bowl of Heaven",
    sources: [{ label: "Memoir excerpt", href: "https://karenchristino.com/evangeline-adams/j-p-morgan-and-astrology/" }],
  },
  {
    year: "1948",
    kind: "Book",
    text: "Donald A. Bradley published a book on planetary cycles and the stock market.",
    sources: [{ label: "Publication record", href: "https://books.google.com/books/about/Stock_Market_Prediction.html?id=AiyuPwAACAAJ" }],
  },
  {
    year: "1977",
    kind: "Newsletter",
    text: "Arch Crawford began publishing Crawford Perspectives, a market newsletter that included astrology.",
    title: "Crawford Perspectives",
    sources: [{ label: "CMT Association biography", href: "https://cmtassociation.org/presenter/arch-crawford/" }],
  },
  {
    year: "2003 & 2006",
    kind: "Published research",
    text: "Two studies reported differences in average stock returns around new and full moons.",
    sources: [
      { label: "Dichev and Janes, 2003", href: "https://doi.org/10.3905/jpe.2003.320053" },
      { label: "Yuan, Zheng and Zhu, 2006", href: "https://doi.org/10.1016/j.jempfin.2005.06.001" },
    ],
  },
];

export const GUIDE_QUESTIONS = [
  {
    question: "Do traders use financial astrology?",
    answer:
      "Some market commentators have used it for decades. Arch Crawford’s newsletter is one example. How common it is among traders today is hard to measure.",
  },
  {
    question: "Does Mercury retrograde move stock prices?",
    answer:
      "Researchers haven’t established that Mercury’s motion causes stock prices to change. During retrograde, Mercury appears to move backward against the stars as seen from Earth.",
  },
  {
    question: "Does Ology tell me what to buy or sell?",
    answer: "No. Ology leaves trading decisions to you.",
  },
  {
    question: "Do I need to know astrology?",
    answer: "No. Your birth date and birthplace are enough to start. You can add your birth time if you know it.",
  },
];

// The three prints that open the guide. Andreas Cellarius, Harmonia
// Macrocosmica. Titles, dates and source records as supplied in GALLERY.md
// on Dec 17, 2026. They show how the sky was mapped and say nothing about
// markets. Each sheet is shown whole.
export type Plate = {
  slug: string;
  w: number;
  h: number;
  title: string;
  artist: string;
  year: string;
  source: string;
  alt: string;
  detail: string;
};

export const GALLERY: Plate[] = [
  {
    slug: "zodiac",
    w: 1200,
    h: 1020,
    title: "The northern sky",
    artist: "Andreas Cellarius",
    year: "1708 edition",
    source: "https://commons.wikimedia.org/wiki/File:Cellarius-map-zodiac.jpg",
    alt: "A map of constellations over a globe, with figures at its corners.",
    detail: "Look closely at the animals near the pole. Cellarius marked the stars directly on their bodies.",
  },
  {
    slug: "orbits",
    w: 1280,
    h: 1110,
    title: "The planetary orbits",
    artist: "Andreas Cellarius",
    year: "1660",
    source: "https://commons.wikimedia.org/wiki/File:1660_model_of_orbits_of_the_planets_by_Andreas_Cellarius.jpg",
    alt: "A set of interlocking orbital bands on a cream ground.",
    detail: "Trace one colored band all the way around. As it crosses the others, you can see how Cellarius gave the orbits depth on a flat page.",
  },
  {
    slug: "luna",
    w: 2890,
    h: 2465,
    title: "Theoria Lunae",
    artist: "Andreas Cellarius",
    year: "1708 edition",
    source: "https://commons.wikimedia.org/wiki/File:Andreas_Cellarius%27_Theoria_Lunae.jpg",
    alt: "A diagram with the Earth at the center and small views of the Moon around its edge.",
    detail: "Start at the Earth in the middle. Around the edge, the illuminated portion of the Moon changes from one position to the next.",
  },
];
