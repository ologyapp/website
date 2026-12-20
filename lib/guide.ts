// OLG-565. The words of the public guide at /financial-astrology, carried from
// the Figma page "06 / Financial astrology / Archetypes" (Dec 19, 2026).
//
// Every claim about a study, a market or the sky carries a numbered source.
// Sources are numbered in the order the page first cites them, and every
// number the page prints is one of them (scripts/checks/olg-565-*). Each
// source was opened or found on Dec 19, 2026. What each one says, and the two
// places the Figma wording was narrowed to what its source says, are in the
// pull request and the project record.
//
// The studies looked at markets. None of them says anything about a person's
// reading, and the page says so.

export const GUIDE_TITLE = "Financial Astrology for Traders | Ology";
export const GUIDE_HEADLINE = "Financial Astrology for Traders";
export const GUIDE_DESCRIPTION =
  "What financial astrology is, what published studies of the Moon, Mercury retrograde and markets found, and why Ology starts with the trader instead of the price.";
export const GUIDE_PUBLISHED = "2026-12-17";
export const GUIDE_MODIFIED = "2026-12-19";
export const GUIDE_UPDATED_LABEL = "December 19, 2026";

export type Source = {
  key: string;
  /** Who and what, as a reader would cite it. */
  cite: string;
  /** Where to read it. Books with no online copy have none. */
  href?: string;
  /** What the page uses it for, in plain words. */
  use: string;
};

export const SOURCES: Source[] = [
  {
    key: "bates",
    cite: "Graham Bates, “Financial Astrology in the 20th Century,” The Urania Trust, 2012",
    href: "https://www.uraniatrust.org/astrology/financial-astrology",
    use: "Practitioners who read charts for a company’s incorporation or first trade, and the Sun and Moon cycle in the Dow.",
  },
  {
    key: "usno",
    cite: "U.S. Naval Observatory, “Phases of the Moon and Percent of the Moon Illuminated”",
    href: "https://aa.usno.navy.mil/faq/moon_phases",
    use: "The phases defined by the Moon’s longitude past the Sun’s, at 0, 90, 180 and 270 degrees.",
  },
  {
    key: "moonfact",
    cite: "NASA Goddard Space Flight Center, “Moon Fact Sheet”",
    href: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html",
    use: "The synodic period, 29.53 days from one new moon to the next.",
  },
  {
    key: "aspect",
    cite: "Astro*Index, “Aspect,” Astrology Dictionary",
    href: "https://astrologysoftware.com/community/learn/dictionary/aspect.html",
    use: "The astrological names for the angles. Conjunction 0°, square 90°, opposition 180°.",
  },
  {
    key: "rudhyar",
    cite: "Dane Rudhyar, The Lunation Cycle, 1967",
    use: "The eight phases of the cycle used to describe personality types.",
  },
  {
    key: "qwz",
    cite: "Yanling Qi, Hang Wang and Bohui Zhang, “Cultural Beliefs and Equity Prices: Evidence from Astrological Belief in Mercury Retrograde,” Journal of Banking & Finance 192, 2026",
    href: "https://www.sciencedirect.com/science/article/pii/S0378426626002037",
    use: "Index returns in 48 countries during Mercury retrograde, the belief that it harms commerce and financial gain, and the investors who stay away.",
  },
  {
    key: "getty",
    cite: "Getty Research Institute, “The Art of Alchemy: Symbols”",
    href: "https://www.getty.edu/research/exhibitions_events/exhibitions/alchemy/AoA_symbols.pdf",
    use: "The seven planetary metals, the Sun with gold and the Moon with silver.",
  },
  {
    key: "starchild",
    cite: "NASA StarChild, “What does it mean for Mercury to be in retrograde?”",
    href: "https://starchild.gsfc.nasa.gov/docs/StarChild/questions/question46.html",
    use: "Retrograde as an apparent change in a planet’s motion, seen from Earth.",
  },
  {
    key: "espenak",
    cite: "Fred Espenak, NASA, “Phases of the Moon: 2001 to 2100”",
    href: "https://eclipse.gsfc.nasa.gov/phase/phases2001.html",
    use: "The time of every new and full moon of 2020, including 17:48 Universal Time on March 9.",
  },
  {
    key: "fred",
    cite: "S&P Dow Jones Indices, “S&P 500 (SP500),” FRED, Federal Reserve Bank of St. Louis",
    href: "https://fred.stlouisfed.org/series/SP500",
    use: "The daily closing levels behind every change on the page.",
  },
  {
    key: "halt",
    cite: "Sarah Ponczek and Vildana Hajric, “Market-wide stock trading halts 15 minutes after S&P 500 falls 7%,” Bloomberg via Fortune, March 9, 2020",
    href: "https://fortune.com/2020/03/09/market-wide-stock-trading-halts-after-sp-500-plunges-7-stock-market-crash/",
    use: "The 15 minute halt at 9:34 a.m., and the oil price collapse and virus fears behind the fall.",
  },
  {
    key: "fed",
    cite: "Board of Governors of the Federal Reserve System, “Federal Reserve announces extensive new measures to support the economy,” March 23, 2020",
    href: "https://www.federalreserve.gov/newsevents/pressreleases/monetary20200323b.htm",
    use: "The support measures announced the day before the rebound.",
  },
  {
    key: "dichev",
    cite: "Ilia D. Dichev and Troy D. Janes, “Lunar Cycle Effects in Stock Returns,” Journal of Private Equity, 2003",
    href: "https://doi.org/10.3905/jpe.2003.320053",
    use: "Returns in the 15 days around new moons about double those around full moons, and no reliable effect in volume or volatility.",
  },
  {
    key: "yuan",
    cite: "Kathy Yuan, Lu Zheng and Qiaoqiao Zhu, “Are Investors Moonstruck? Lunar Phases and Stock Returns,” Journal of Empirical Finance, 2006",
    href: "https://doi.org/10.1016/j.jempfin.2005.06.001",
    use: "Lower returns around full moons across 48 countries, a gap of 3% to 5% a year for two global portfolios.",
  },
  {
    key: "reschenhofer",
    cite: "Erhard Reschenhofer and Michaela Lingler, “Detecting Synchronous Cycles in Financial Time Series of Unequal Length,” Journal of Empirical Finance, 2013",
    href: "https://doi.org/10.1016/j.jempfin.2013.07.003",
    use: "No significant relationship between stock returns and the phases of the moon, and earlier findings traced to unsuitable methods and data snooping.",
  },
  {
    key: "mahendra",
    cite: "Ashish Mahendra, Shiba Prasad Mohanty and S. Sudalaimuthu, “Financial Astrology and Behavioral Bias: Evidence from India,” Asia-Pacific Financial Markets, 2021",
    href: "https://doi.org/10.1007/s10690-020-09310-8",
    use: "Daily closes of the Nifty 50 and BSE Sensex, 1998 to 2018, and a positive association between retrograde periods and returns.",
  },
  {
    key: "barber",
    cite: "Brad M. Barber and Terrance Odean, “All That Glitters: The Effect of Attention and News on the Buying Behavior of Individual and Institutional Investors,” Review of Financial Studies, 2008",
    href: "https://doi.org/10.1093/rfs/hhm079",
    use: "Individual investors buying more than they sell of stocks in the news, with unusual volume or extreme one day returns.",
  },
  {
    key: "wyman",
    cite: "Alyssa Jayne Wyman and Stuart Vyse, “Science Versus the Stars,” Journal of General Psychology, 2008",
    href: "https://doi.org/10.3200/GENP.135.3.287-300",
    use: "52 students, who picked their own questionnaire profile above chance and could not pick their own astrological summary.",
  },
  {
    key: "adams",
    cite: "Evangeline Adams, The Bowl of Heaven, 1926, as excerpted by Karen Christino",
    href: "https://karenchristino.com/evangeline-adams/j-p-morgan-and-astrology/",
    use: "Her account of reading J.P. Morgan’s horoscope.",
  },
  {
    key: "bradley",
    cite: "Donald A. Bradley, Stock Market Prediction: The Planetary Barometer and How to Use It, Llewellyn Publications, 1948",
    href: "https://books.google.com/books/about/Stock_Market_Prediction.html?id=AiyuPwAACAAJ",
    use: "The book and its subtitle.",
  },
  {
    key: "crawford",
    cite: "CMT Association, “Arch Crawford,” presenter biography",
    href: "https://cmtassociation.org/presenter/arch-crawford/",
    use: "Crawford Perspectives, his market newsletter, from 1977.",
  },
  {
    key: "harvey",
    cite: "Campbell R. Harvey, Yan Liu and Heqing Zhu, “…and the Cross-Section of Expected Returns,” Review of Financial Studies, 2016",
    href: "https://doi.org/10.1093/rfs/hhv059",
    use: "Why every test tried belongs in the record. Many tests on the same data make a chance result look convincing.",
  },
];

/** The number the page prints for a source, two digits. */
export function sourceNumber(key: string): string {
  const i = SOURCES.findIndex((s) => s.key === key);
  if (i < 0) throw new Error(`No source ${key}`);
  return String(i + 1).padStart(2, "0");
}

/** The six terms that open under the basics. */
export const TERMS: { term: string; text: string; refs: string[] }[] = [
  { term: "Phase angle", text: "How far the Moon has moved past the Sun along the sky, from 0° at a new moon to 180° at a full moon.", refs: ["usno"] },
  { term: "Lunation", text: "One full cycle of phases, from a new moon to the next. It takes about 29.53 days.", refs: ["moonfact"] },
  { term: "Conjunction", text: "Two bodies at the same position, 0° apart. A new moon is a conjunction of the Sun and Moon.", refs: ["aspect", "usno"] },
  { term: "Square", text: "Two bodies 90° apart. The first and last quarter moons are squares.", refs: ["aspect", "usno"] },
  { term: "Opposition", text: "Two bodies 180° apart. A full moon is an opposition of the Sun and Moon.", refs: ["aspect", "usno"] },
  { term: "Retrograde", text: "A planet’s apparent backward motion against the stars, as seen from Earth. The planet itself keeps moving forward.", refs: ["starchild"] },
];

/** Common questions. The answer is plain text, so it can also be marked up for search. */
export const GUIDE_QUESTIONS: { question: string; answer: string; refs: string[] }[] = [
  {
    question: "Can financial astrology predict stock prices?",
    answer:
      "None of the studies on this page shows that a planet’s position moves a price. Some reported differences in average returns around certain dates, and later work found those results fragile. Ology describes conditions and patterns. It never names a price, a direction or a trade.",
    refs: ["dichev", "yuan", "reschenhofer"],
  },
  {
    question: "Is financial astrology the same as technical analysis?",
    answer:
      "No. Technical analysis studies price and volume. Financial astrology compares market history with the positions of the Sun, Moon and planets. Some practitioners have used both, as Donald Bradley’s planetary barometer shows.",
    refs: ["bradley"],
  },
  {
    question: "Do traders use financial astrology?",
    answer:
      "Some have for about a century. Evangeline Adams wrote that she read J.P. Morgan’s horoscope, and Arch Crawford began a market newsletter in 1977. How common it is among traders today is hard to measure.",
    refs: ["adams", "crawford"],
  },
  {
    question: "Does Mercury retrograde move stock prices?",
    answer:
      "Mercury never reverses. Its apparent backward motion comes from how Earth and Mercury move around the Sun. Studies of markets during retrograde periods point in opposite directions, and one proposes that the belief itself is what investors act on.",
    refs: ["starchild", "mahendra", "qwz"],
  },
  {
    question: "Do I need my birth time to use Ology?",
    answer: "No. Your birth date and birthplace are enough to start. You can add your birth time if you know it.",
    refs: [],
  },
  {
    question: "Does Ology tell me what to buy or sell?",
    answer: "No. Ology leaves trading decisions to you.",
    refs: [],
  },
];

/** The five Trade DNA dimensions, in their fixed order, each with one question for the journal entry above them. */
export const TRADE_DNA: { dimension: string; ask: string }[] = [
  { dimension: "Risk", ask: "How much uncertainty felt acceptable before the news broke?" },
  { dimension: "Pressure", ask: "Did I feel rushed before I saw the price, or only afterward?" },
  { dimension: "Conviction", ask: "Which fact would have changed my mind?" },
  { dimension: "Discipline", ask: "What did I plan to do, and what did I actually do?" },
  { dimension: "Horizon", ask: "Did a move that lasted minutes change a plan I made for months?" },
];

// The print that opens the guide. Andreas Cellarius, Harmonia Macrocosmica,
// from the 1708 edition, cut to its circle in the Figma (Dec 19). It shows how
// the sky was mapped and says nothing about markets.
export const COVER_PLATE = {
  src: "/v2/gallery/cellarius-northern-sky.png",
  w: 885,
  h: 885,
  title: "The northern sky",
  credit: "Andreas Cellarius, 1708 edition",
  source: "https://commons.wikimedia.org/wiki/File:Cellarius-map-zodiac.jpg",
  alt: "The northern sky from a 1708 star atlas, its constellations drawn as figures over a globe.",
};
