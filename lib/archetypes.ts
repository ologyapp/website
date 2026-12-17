// OLG-545. The fifteen sample archetypes of the public site.
//
// Names, taglines and accents are the locked set from the brand system.
// Nothing here is a visitor's reading and nothing here says how a chart is
// read. `line` is the colour an accent takes when it is drawn as a thin line
// or as type on the dark ground. Only Calibrated Maverick has one, its
// accent is too deep to read as a line.
//
// The order is the order of the wheel.

export type Archetype = {
  name: string;
  slug: string;
  color: string;
  line?: string;
  tagline: string;
  summary: string;
  shadow: string;
};

export const ARCHETYPES: Archetype[] = [
  {
    name: "Volatility Warden",
    slug: "volatility-warden",
    color: "#45A79E",
    tagline: "Calmest when the market is bleeding.",
    summary: "A sharp drop can bring a trade into focus for you. Even when the price is moving fast, you can take your time.",
    shadow: "You’ve seen a lot of drops reverse. It can be easy to assume this one will, too.",
  },
  {
    name: "Contrarian Intuit",
    slug: "contrarian-intuit",
    color: "#E23C9E",
    tagline: "Gets nervous when everyone agrees.",
    summary: "When everyone agrees on a trade, you get curious about the other side of it.",
    shadow: "You can spend so much time looking for what the crowd missed that you overlook what they got right.",
  },
  {
    name: "Pattern Sentinel",
    slug: "pattern-sentinel",
    color: "#3A72FF",
    tagline: "No setup, no trade. No exceptions.",
    summary: "You know exactly what you want to see before you trade. If a piece is missing, you’re comfortable sitting out.",
    shadow: "It can be hard to spot the difference between a rule that keeps you disciplined and one you’ve outgrown.",
  },
  {
    name: "Rhythm Steward",
    slug: "rhythm-steward",
    color: "#D96438",
    tagline: "Patience is the whole position.",
    summary: "You pay attention to how long a move usually lasts. Waiting for a familiar point in the cycle comes naturally.",
    shadow: "A turn can feel overdue just because it came sooner the last few times.",
  },
  {
    name: "Position Architect",
    slug: "position-architect",
    color: "#7C9BD1",
    tagline: "Never bets it all on one trade.",
    summary: "You think about how each position fits with everything else you own.",
    shadow: "The more time you spend weighing the whole portfolio, the harder it may be to act on one idea.",
  },
  {
    name: "Steady Cultivator",
    slug: "steady-cultivator",
    color: "#F2A93C",
    tagline: "Buys it once, holds it for years.",
    summary: "You’d happily spend months getting to know one company and stay with it for years.",
    shadow: "When you’ve owned something for a long time, it can take a while to notice your reasons for keeping it have changed.",
  },
  {
    name: "Momentum Navigator",
    slug: "momentum-navigator",
    color: "#D97F2E",
    tagline: "Knows exactly when to leave the party.",
    summary: "You’re most comfortable when a move is already under way. A change in pace gets your attention.",
    shadow: "When the market drifts sideways, you may find yourself changing your mind with every small move.",
  },
  {
    name: "Calibrated Maverick",
    slug: "calibrated-maverick",
    color: "#510011",
    line: "#E0446A",
    tagline: "Crazy thesis, cold execution.",
    summary: "You can sit with an unpopular idea. The harder part is keeping your standards for it as high as they are for everyone else’s.",
    shadow: "Once an idea feels like yours, it can be hard to hear a good argument against it.",
  },
  {
    name: "Intuitive Visionary",
    slug: "intuitive-visionary",
    color: "#9957FF",
    tagline: "Looks wrong, until the chart catches up.",
    summary: "You can see how an idea might play out long before it looks obvious to anyone else.",
    shadow: "A long time horizon can make it hard to tell when an idea needs a second look.",
  },
  {
    name: "Breakout Hunter",
    slug: "breakout-hunter",
    color: "#F03D3D",
    tagline: "Lives for the moment it rips.",
    summary: "You notice the second a price moves out of a range it’s been in for days. That first move is the part you want to catch.",
    shadow: "After a long wait, even a brief move can feel like the break you had in mind.",
  },
  {
    name: "Sentiment Analyst",
    slug: "sentiment-analyst",
    color: "#2AA6B5",
    tagline: "Trades on everyone else's emotions.",
    summary: "You’re thinking about the people on the other side of the trade. Who got in late? Who’s starting to get nervous?",
    shadow: "You may have a good read on the crowd and still be surprised by how long the mood lasts.",
  },
  {
    name: "Timing Purist",
    slug: "timing-purist",
    color: "#2E9CD6",
    tagline: "Would rather miss the trade than enter it wrong.",
    summary: "You can love an idea and spend the whole day waiting for the moment you had in mind.",
    shadow: "Once the moment passes, you may keep comparing every opportunity with the one you missed.",
  },
  {
    name: "Trend Tactician",
    slug: "trend-tactician",
    color: "#24B6F5",
    tagline: "Feels the turn before the chart does.",
    summary: "You tend to notice a change in pace before you can explain what caught your attention.",
    shadow: "A brief change can feel like a turning point. What made you see a pattern the last time that happened?",
  },
  {
    name: "Risk Alchemist",
    slug: "risk-alchemist",
    color: "#FB6B25",
    tagline: "Loses small on purpose, wins big by design.",
    summary: "You’re drawn to situations where the possible gain looks large next to the risk you’ve considered.",
    shadow: "A plan can feel more reliable than the assumptions behind it. Which assumption would be hardest to revisit?",
  },
  {
    name: "Reserved Operator",
    slug: "reserved-operator",
    color: "#2EE6A8",
    tagline: "Quiet for months, then all in.",
    summary: "You’re comfortable going months without a trade. Once an idea clears the bar, you can commit quickly.",
    shadow: "After a long stretch on the sidelines, it’s easy to find one more reason to wait.",
  },
];
