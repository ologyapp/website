// OLG-565. The public guide at /financial-astrology, carried from the Figma page
// "06 / Financial astrology / Archetypes" (Dec 19, 2026). A real page at its
// own address, readable as plain HTML. It opens with what financial astrology
// is, tests one famous coincidence against its exact times, sets out what the
// published research found, and ends with the trader, the part a price chart
// leaves out. Every claim about a study, a market or the sky carries a
// numbered source, and the sources are listed at its foot.

import Image from "next/image";
import Link from "next/link";
import { COVER_PLATE, GUIDE_QUESTIONS, GUIDE_UPDATED_LABEL, SOURCES, TERMS, TRADE_DNA, sourceNumber } from "@/lib/guide";
import { ROWS_2020, inView, pct, summary, type View } from "@/lib/moon2020";
import { BackBar, DISCLAIMER, Invite, Question } from "./parts";
import { ARROW_DOWN, ARROW_RIGHT, ARROW_UP, Icon } from "./icons";
import { RING_SVG, phaseSvg, type PhaseName } from "./guideArt";

const CHAPTERS = [
  { id: "basics", label: "The basics" },
  { id: "case", label: "The 2020 case" },
  { id: "studies", label: "The studies" },
  { id: "trader", label: "The trader" },
  { id: "history", label: "History" },
  { id: "sources", label: "Sources" },
];

/** Superscript source numbers. Each opens its record in the list at the foot of the guide. */
function Ref({ k }: { k: string[] }) {
  if (!k.length) return null;
  return (
    <span className="refs">
      {k.map((key) => {
        const n = sourceNumber(key);
        return (
          <a key={key} href={`#src-${n}`} className="ref" aria-label={`Source ${Number(n)}`}>
            {n}
          </a>
        );
      })}
    </span>
  );
}

function Brow({ children, light }: { children: React.ReactNode; light?: boolean }) {
  return <p className={light ? "brow ink" : "brow"}>{children}</p>;
}

const PHASES: { p: PhaseName; name: string; deg: string }[] = [
  { p: "new", name: "New moon", deg: "0°" },
  { p: "first", name: "First quarter", deg: "90°" },
  { p: "full", name: "Full moon", deg: "180°" },
  { p: "last", name: "Last quarter", deg: "270°" },
];

// ---------- the 2020 chart. Drawn once, on one scale, for all three views.
const VIEWS: { v: View; label: string }[] = [
  { v: "year", label: "Full year" },
  { v: "march", label: "March only" },
  { v: "rest", label: "No March" },
];
const W = 515;
const H = 200;
const PAD_L = 0;
const YMAX = 10;
const yOf = (pctChange: number) => H / 2 - (Math.max(-YMAX, Math.min(YMAX, pctChange)) / YMAX) * (H / 2 - 6);
const dayOfYear = (iso: string) => (Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10)) - Date.UTC(2020, 0, 1)) / 86400000;
const xOf = (iso: string) => PAD_L + 18 + (dayOfYear(iso) / 365) * (W - PAD_L - 36);
const MONTHS = [
  { m: "Jan", d: "2020-01-15" },
  { m: "Mar", d: "2020-03-15" },
  { m: "Jun", d: "2020-06-15" },
  { m: "Sep", d: "2020-09-15" },
  { m: "Dec", d: "2020-12-15" },
];

/** What a view's numbers say, worked out from the numbers so the words can never disagree with them. */
function readOf(v: View) {
  if (v === "march") return "March holds one of each. The full moon fell on the day of the halt and the new moon on the day of the rebound.";
  const n = summary(v, "new");
  const f = summary(v, "full");
  const newAhead = n.mean > f.mean;
  const avg = newAhead ? "New moons had the higher average." : "Full moons had the higher average.";
  const nShare = n.up / n.n;
  const fShare = f.up / f.n;
  const up = nShare > fShare ? "New moons had more positive sessions." : nShare < fShare ? "Full moons had more positive sessions." : "Each phase was positive as often.";
  if (v === "year") return `${avg} ${up}${newAhead !== nShare > fShare && nShare !== fShare ? " The answer depends on what you mean by “better.”" : ""}`;
  const yearNewAhead = summary("year", "new").mean > summary("year", "full").mean;
  return `${avg} ${up} ${newAhead === yearNewAhead ? "Taking out March leaves the order of the averages as it was." : "Two sessions in March were enough to turn the averages around."}`;
}

function Chart() {
  return (
    <figure className="moon-chart">
      <div className="stats">
        {(["new", "full"] as const).map((phase) => (
          <div key={phase} className="stat">
            <p className="legend">
              <i className={phase === "new" ? "dot hollow" : "dot"} aria-hidden="true"></i>
              {phase === "new" ? "New moon" : "Full moon"}
            </p>
            {VIEWS.map(({ v }) => {
              const s = summary(v, phase);
              return (
                <p key={v} className="figure" data-view={v}>
                  <span className="big">{pct(s.mean)}</span>
                  <span className="count">
                    {s.up} of {s.n} positive
                  </span>
                </p>
              );
            })}
          </div>
        ))}
      </div>
      <div className="plot">
        <div className="y-axis" aria-hidden="true">
          {[10, 5, 0, -5, -10].map((y) => (
            <span key={y} style={{ top: `${(yOf(y) / H) * 100}%` }}>
              {y > 0 ? `+${y}%` : y < 0 ? `−${-y}%` : "0%"}
            </span>
          ))}
        </div>
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby="chartTitle chartDesc">
          <title id="chartTitle">S&amp;P 500 change on each new and full moon session of 2020</title>
          <desc id="chartDesc">
            {ROWS_2020.map((r) => `${r.session}, ${r.phase} moon, ${pct(r.change)}`).join(". ")}
          </desc>
          {[10, 5, 0, -5, -10].map((y) => (
            <line key={y} className={y === 0 ? "zero" : "grid"} x1="0" x2={W} y1={yOf(y)} y2={yOf(y)} />
          ))}
          {ROWS_2020.map((r) => {
            const x = xOf(r.session);
            const y = yOf(r.change);
            const views = VIEWS.filter(({ v }) => inView(r, v))
              .map(({ v }) => v)
              .join(" ");
            return (
              <g key={r.session + r.phase} className={`pt ${r.phase}`} data-views={views}>
                <line x1={x} x2={x} y1={yOf(0)} y2={y} />
                <circle cx={x} cy={y} r="4.2" />
              </g>
            );
          })}
        </svg>
        <div className="x-axis" aria-hidden="true">
          {MONTHS.map((m) => (
            <span key={m.m} style={{ left: `${(xOf(m.d) / W) * 100}%` }}>
              {m.m}
            </span>
          ))}
        </div>
      </div>
      {VIEWS.map(({ v }) => (
        <figcaption key={v} data-view={v}>
          {readOf(v)}
        </figcaption>
      ))}
    </figure>
  );
}

const fmtDay = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
const fmtWeekday = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { weekday: "short", timeZone: "UTC" });
const fmtUtc = (iso: string) => {
  const d = new Date(iso);
  return `${d.toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" })}, ${iso.slice(11, 16)}`;
};

export default function GuidePage() {
  const march9 = ROWS_2020.find((r) => r.session === "2020-03-09")!;
  const march24 = ROWS_2020.find((r) => r.session === "2020-03-24")!;
  return (
    <div className="o2 sub guide-page">
      <a className="skip" href="#guide">
        Skip to content
      </a>
      <BackBar location="guide_nav" />

      <main id="guide">
        <article>
          {/* ---------- 00 the cover */}
          <header className="cover">
            <div className="wrap halves cover-grid">
              <div className="cover-copy">
                <Brow>
                  Ology research <span aria-hidden="true">/</span> Preface
                </Brow>
                <h1>
                  Financial astrology <span className="ice">for traders</span>
                </h1>
                <p className="standfirst">
                  Financial astrology is the practice of comparing celestial cycles with events in financial markets. At Ology, we also study the person
                  making the decision.
                </p>
                <p>On March 9, 2020, U.S. stocks plunged on the day of a full moon. Which came first, the trading halt or the full moon?</p>
                <a className="down-link" href="#case">
                  Explore the 2020 case study <Icon d={ARROW_DOWN} size={18} />
                </a>
              </div>
              <figure className="sky-plate">
                <div className="sky-disc">
                  <span className="sky-ring" dangerouslySetInnerHTML={{ __html: RING_SVG }} />
                  <Image
                    src={COVER_PLATE.src}
                    width={COVER_PLATE.w}
                    height={COVER_PLATE.h}
                    alt={COVER_PLATE.alt}
                    sizes="(max-width: 859px) 260px, min(31vw, 520px)"
                    quality={75}
                    priority
                  />
                </div>
                <figcaption>
                  {COVER_PLATE.title} <i aria-hidden="true">·</i>{" "}
                  <a href={COVER_PLATE.source} target="_blank" rel="noopener">
                    {COVER_PLATE.credit}
                  </a>
                </figcaption>
              </figure>
            </div>
            <nav className="wrap chapter-nav" aria-label="Guide chapters">
              {CHAPTERS.map((c, i) => (
                <a key={c.id} href={`#${c.id}`}>
                  <span>{String(i + 1).padStart(2, "0")}</span> {c.label}
                </a>
              ))}
            </nav>
          </header>

          {/* ---------- 01 the basics */}
          <section id="basics" className="band paper" aria-labelledby="basicsTitle">
            <div className="wrap">
              <div className="halves split">
                <div>
                  <Brow light>
                    01 <span aria-hidden="true">/</span> The basics
                  </Brow>
                  <h2 id="basicsTitle">How financial astrology works</h2>
                </div>
                <div className="prose">
                  <p>
                    A financial astrologer might draw a chart for the date a company first offered shares, then compare it with the sky on an earnings
                    day. Another might track an entire index through each lunar cycle.
                    <Ref k={["bates"]} />
                  </p>
                  <p>The Moon is a useful place to start. Its phases have precise times, and anyone can compare them with a public record of market prices.</p>
                </div>
              </div>

              <div className="cycle-box">
                <div>
                  <h3>One lunar cycle</h3>
                  <p>
                    About 29½ days pass from one new moon to the next. Picture a 360° scale around the sky. These angles show the Moon’s position relative
                    to the Sun on that scale, as seen from Earth.
                    <Ref k={["usno", "moonfact"]} />
                  </p>
                </div>
                <ol className="phases">
                  {PHASES.map((ph) => (
                    <li key={ph.p}>
                      <span className="phase-art" dangerouslySetInnerHTML={{ __html: phaseSvg(ph.p) }} />
                      <span className="phase-name">{ph.name}</span>
                      <span className="phase-deg">{ph.deg}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="three">
                <div>
                  <h3>What we can measure</h3>
                  <p>
                    At a full moon, the Sun and Moon are 180° apart on that scale. Astronomers can calculate when that happens. Astrologers call that angle
                    an opposition.
                    <Ref k={["usno", "aspect"]} />
                  </p>
                </div>
                <div>
                  <h3>What it might mean</h3>
                  <p>
                    In one astrological tradition, each phase has a symbolic meaning. Dane Rudhyar divided the cycle into eight stages and used them to
                    describe temperament.
                    <Ref k={["rudhyar"]} />
                  </p>
                </div>
                <div>
                  <h3>What we can test</h3>
                  <p>
                    Choose a measure. Do closing prices change more around one phase than another? To study temperament, we would need different
                    evidence, such as decisions recorded as they happen.
                  </p>
                </div>
              </div>

              <div className="cols split ruled">
                <h3 className="h-mid">Why Mercury comes up in financial astrology</h3>
                <div className="prose">
                  <p>
                    Some practitioners associate Mercury with commerce, the Sun with gold and the Moon with silver. Those are symbolic pairings from a
                    tradition. They give us a reason to ask a particular question, but no evidence about how a price will move.
                    <Ref k={["qwz", "getty"]} />
                  </p>
                  <p>
                    Consider the claim that silver is “more active” at a full moon. Does that mean more contracts changed hands, or that prices moved
                    farther? The first question concerns trading volume. The second concerns the size of price changes. Choose one before opening a chart.
                  </p>
                </div>
              </div>

              <details className="fold">
                <summary>
                  <span>Six terms for reading a chart</span>
                  <i aria-hidden="true"></i>
                </summary>
                <dl className="terms">
                  {TERMS.map((t) => (
                    <div key={t.term}>
                      <dt>{t.term}</dt>
                      <dd>
                        {t.text}
                        <Ref k={t.refs} />
                      </dd>
                    </div>
                  ))}
                </dl>
              </details>
            </div>
          </section>

          {/* ---------- 02 the 2020 case */}
          <section id="case" className="band deep" aria-labelledby="caseTitle">
            <div className="wrap">
              <Brow>
                02 <span aria-hidden="true">/</span> Case study <span aria-hidden="true">/</span> S&amp;P 500
              </Brow>
              <h2 id="caseTitle">The full moon and the 2020 crash</h2>
              <p className="standfirst narrow">
                The S&amp;P 500 fell {Math.abs(march9.change).toFixed(2)}% on the day of a full moon. A daily chart puts both events on March 9.
                Their exact times tell us which came first.
                <Ref k={["espenak", "fred"]} />
              </p>

              <ol className="moments">
                <li>
                  <p className="when">
                    March 9, 2020 <i aria-hidden="true">·</i> New York
                  </p>
                  <p className="big-num">9:34 a.m.</p>
                  <h3>Trading stops</h3>
                  <p>
                    The S&amp;P 500 fell 7% from the previous close, triggering a 15-minute halt. Pandemic fears and a collapse in oil prices had already
                    shaken markets.
                    <Ref k={["halt"]} />
                  </p>
                </li>
                <li>
                  <p className="when">Later that day</p>
                  <p className="big-num">1:48 p.m.</p>
                  <h3>The Moon reaches full phase</h3>
                  <p>
                    NASA lists the full moon at 17:48 Universal Time. By then, more than four hours had passed since the halt. A date alone hides that
                    sequence.
                    <Ref k={["espenak"]} />
                  </p>
                </li>
                <li>
                  <p className="when">
                    March 24, 2020 <i aria-hidden="true">·</i> New moon
                  </p>
                  <p className="big-num">{pct(march24.change)}</p>
                  <h3>The market rebounds</h3>
                  <p>
                    The index rose sharply the day after the Federal Reserve announced new support measures. Assigning the rebound to the Moon would
                    leave that news out.
                    <Ref k={["espenak", "fred", "fed"]} />
                  </p>
                </li>
              </ol>

              <div className="data-box" data-view="year">
                <div className="data-copy">
                  <Brow>
                    Explore the data <span aria-hidden="true">/</span> 2020
                  </Brow>
                  <h3 className="h-mid">How much does March matter?</h3>
                  <p>Start with every new and full moon in 2020. Isolate March, then take it out. Compare the average price changes.</p>
                  <div className="views" role="group" aria-label="Which sessions to include">
                    {VIEWS.map(({ v, label }) => (
                      <button key={v} type="button" data-set-view={v} aria-pressed={v === "year"}>
                        {label}
                      </button>
                    ))}
                  </div>
                  <p className="note">
                    Each dot marks one close-to-close price change. The large numbers show the simple average for each phase. The scale stays the same
                    across all three views.
                  </p>
                </div>
                <Chart />
              </div>

              <details className="fold">
                <summary>
                  <span>Check the method and all 25 dates</span>
                  <i aria-hidden="true"></i>
                </summary>
                <div className="method">
                  <p>
                    Every new and full moon of 2020 is placed on a New York trading session. A phase before the 4 p.m. close counts on that day’s session. A
                    phase after the close, or on a day the market was shut, counts on the next session. The change is that session’s close against the
                    one before it. The large numbers are simple averages, with no weighting and no adjustment.
                    <Ref k={["espenak", "fred"]} />
                  </p>
                  <div className="table-scroll" tabIndex={0} role="region" aria-label="The 25 sessions, with each change">
                    <table>
                      <caption className="sr">The 25 sessions, with each change</caption>
                      <thead>
                        <tr>
                          <th scope="col">Phase</th>
                          <th scope="col">Exact (UT)</th>
                          <th scope="col">Session</th>
                          <th scope="col">Close</th>
                          <th scope="col">Change</th>
                        </tr>
                      </thead>
                      <tbody>
                        {ROWS_2020.map((r) => (
                          <tr key={r.session + r.phase}>
                            <td>
                              {r.phase === "new" ? "New" : "Full"}
                              <span className="wide"> moon</span>
                            </td>
                            <td>{fmtUtc(r.utc)}</td>
                            <td>
                              <span className="wide">{fmtWeekday(r.session)}, </span>
                              {fmtDay(r.session)}
                            </td>
                            <td>{r.close.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                            <td>{pct(r.change)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </details>

              <p className="credit-line">
                Ology calculations <i aria-hidden="true">·</i> NASA phase tables <i aria-hidden="true">/</i> S&amp;P Dow Jones Indices via FRED
              </p>
            </div>
          </section>

          {/* ---------- 03 the studies */}
          <section id="studies" className="band paper" aria-labelledby="studiesTitle">
            <div className="wrap cols split start">
              <div className="studies-lede">
                <Brow light>
                  03 <span aria-hidden="true">/</span> The studies
                </Brow>
                <h2 id="studiesTitle">What the research found</h2>
                <p>
                  A correlation means two things vary together. It can give us a question worth pursuing. On its own, it cannot explain why they move
                  together.
                </p>
                <p>Start with the question each study actually asked. A test of stock returns tells us very little about a particular trader.</p>
                <a className="down-link ink" href="#sources">
                  Browse the sources <Icon d={ARROW_DOWN} size={18} />
                </a>
              </div>

              <div className="study-groups">
                <div className="study-group">
                  <p className="topic">Moon phases</p>
                  <h3 className="h-mid">Do stocks rise more around a new moon?</h3>
                  <ol className="studies">
                    <li>
                      <p className="year">2003</p>
                      <p className="study-who">Dichev &amp; Janes</p>
                      <p className="what">
                        The authors compared 15-day periods around new and full moons. They reported higher average returns around new moons. They found
                        little reliable evidence of a difference in trading volume or volatility.
                        <Ref k={["dichev"]} />
                      </p>
                    </li>
                    <li>
                      <p className="year">2006</p>
                      <p className="study-who">Yuan, Zheng &amp; Zhu</p>
                      <p className="what">
                        Across 48 countries, the authors also found lower average returns around full moons. For two global portfolios, they estimated an
                        annualized gap of 3 to 5 percentage points. That figure describes a difference scaled to a year, far longer than a single trading
                        day.
                        <Ref k={["yuan"]} />
                      </p>
                    </li>
                    <li>
                      <p className="year">2013</p>
                      <p className="study-who">Reschenhofer &amp; Lingler</p>
                      <p className="what">
                        A different test looked for a shared cycle across markets with histories of different lengths. It found no evidence of a lunar
                        effect. The authors traced earlier findings to unsuitable methods and to data snooping, where trying many variations on the same
                        data produces a convincing result by chance.
                        <Ref k={["reschenhofer"]} />
                      </p>
                    </li>
                  </ol>
                  <p className="takeaway">
                    Comparing windows of dates and searching for a repeating rhythm are different tests. The evidence is mixed even before we ask what could
                    cause a difference.
                  </p>
                </div>

                <div className="study-group">
                  <p className="topic">Mercury retrograde</p>
                  <h3 className="h-mid">Does Mercury retrograde affect the stock market?</h3>
                  <p className="group-lead">
                    Mercury’s apparent reversal comes from the relative motion of Earth and Mercury around the Sun. Both continue along their orbits.
                    <Ref k={["starchild"]} />
                  </p>
                  <ol className="studies">
                    <li>
                      <p className="year">2021</p>
                      <p className="study-who">Mahendra, Mohanty &amp; Sudalaimuthu</p>
                      <p className="what">
                        The researchers looked at daily closing levels for two Indian stock indexes, the Nifty 50 and the BSE Sensex, from 1998 through
                        2018. They reported a positive association between retrograde periods and returns.
                        <Ref k={["mahendra"]} />
                      </p>
                    </li>
                    <li>
                      <p className="year">2026</p>
                      <p className="study-who">Qi, Wang &amp; Zhang</p>
                      <p className="what">
                        Across stock indexes in 48 countries, these authors reported lower returns during retrograde periods. They proposed that investors
                        who expect the period to bring losses stay out of the market.
                        <Ref k={["qwz"]} />
                      </p>
                    </li>
                  </ol>
                  <p className="takeaway">
                    The estimates point in opposite directions. The markets and methods differ. A belief about a date could influence decisions even if the
                    planet itself has no influence on prices.
                  </p>
                </div>

                <div className="study-group">
                  <p className="topic">Investor behavior</p>
                  <h3 className="h-mid">What draws an investor’s attention?</h3>
                  <ol className="studies">
                    <li>
                      <p className="year">2008</p>
                      <p className="study-who">Barber &amp; Odean</p>
                      <p className="what">
                        Individual investors in this study tended to buy more than they sold of stocks that stood out in the news, had unusually high
                        trading volume or made extreme one-day moves. The study examined attention, without testing astrology.
                        <Ref k={["barber"]} />
                      </p>
                    </li>
                    <li>
                      <p className="year">2008</p>
                      <p className="study-who">Wyman &amp; Vyse</p>
                      <p className="what">
                        In a separate double-blind study, 52 students tried to pick their own personality summary from a pair. They identified
                        questionnaire profiles above chance, but could not reliably identify their own computer-generated astrological readings.
                        <Ref k={["wyman"]} />
                      </p>
                    </li>
                  </ol>
                  <p className="takeaway">
                    A market index cannot tell us who felt rushed. A familiar-sounding profile cannot establish how someone traded. For that question, we need
                    a record of decisions.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* ---------- 04 the trader */}
          <section id="trader" className="band deep" aria-labelledby="traderTitle">
            <div className="wrap">
              <Brow>
                04 <span aria-hidden="true">/</span> The trader <span aria-hidden="true">/</span> Ology’s philosophy
              </Brow>
              <h2 id="traderTitle">
                The price is public. <span className="ice line">The decision is personal.</span>
              </h2>
              <div className="halves pair">
                <p>
                  Two people can watch the same stock jump after an earnings report. One has followed the company for months. The other learned its name
                  five minutes ago. A price chart makes those two experiences look identical.
                </p>
                <p>
                  Ology starts with your birth chart and describes a possible trading temperament through one of 15 archetypes. The reading gives you a
                  place to start. Your own decisions can support it, complicate it or contradict it.
                </p>
              </div>

              <div className="dna-panel">
                <div className="entry">
                  <Brow>An illustrative journal entry</Brow>
                  <blockquote>
                    <p>“I’d planned to read the earnings report first. When I saw the price jump, I decided the report could wait.”</p>
                  </blockquote>
                  <p className="entry-note">
                    One explanation is time pressure. Another is that the headline contained enough new information to change the plan. The difference is
                    worth recording.
                  </p>
                </div>
                <div className="dna-list">
                  <h3>Trade DNA</h3>
                  <p className="dna-sub">Five ways to examine that decision</p>
                  <dl>
                    {TRADE_DNA.map((d) => (
                      <div key={d.dimension}>
                        <dt>{d.dimension}</dt>
                        <dd>{d.ask}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              <div className="halves pair check">
                <h3 className="h-mid">How to check a reading against your own record</h3>
                <div>
                  <p>
                    Before the next earnings report, write down what would count as a change of plan. Record what you knew, when you felt rushed and what you
                    did. Include the days you felt pressure and followed your plan anyway.
                  </p>
                  <p>
                    Ology brings daily timing and market context alongside your Journal. Compare similar days in your Behavioral Record. If the pattern rests
                    on one vivid entry, leave the question open.
                  </p>
                  <Link className="down-link" href="/archetypes">
                    Explore the 15 trader archetypes <Icon d={ARROW_RIGHT} size={18} />
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* ---------- 05 history */}
          <section id="history" className="band paper" aria-labelledby="historyTitle">
            <div className="wrap">
              <div className="halves split">
                <div>
                  <Brow light>
                    05 <span aria-hidden="true">/</span> History
                  </Brow>
                  <h2 id="historyTitle">Financial astrology in print</h2>
                </div>
                <div className="prose">
                  <p>
                    These records tell us how people have used astrology in finance. A memoir, a published method and a market newsletter each establish
                    something different.
                  </p>
                </div>
              </div>
              <ol className="three print">
                <li>
                  <p className="print-year">1926</p>
                  <h3>A memoir</h3>
                  <p>
                    In <em>The Bowl of Heaven</em>, Evangeline Adams wrote that she read J.P. Morgan’s horoscope and sent him regular reports. Her account
                    leaves open how he used them.
                    <Ref k={["adams"]} />
                  </p>
                </li>
                <li>
                  <p className="print-year">1948</p>
                  <h3>A market method</h3>
                  <p>
                    Donald A. Bradley published <em>Stock Market Prediction</em>. Its subtitle, <em>The Planetary Barometer and How to Use It</em>, made his
                    aim explicit.
                    <Ref k={["bradley"]} />
                  </p>
                </li>
                <li>
                  <p className="print-year">1977</p>
                  <h3>A newsletter</h3>
                  <p>
                    Arch Crawford published the first issue of <em>Crawford Perspectives</em>, bringing his interest in astrology and market cycles to a
                    regular readership.
                    <Ref k={["crawford"]} />
                  </p>
                </li>
              </ol>
            </div>
          </section>

          {/* ---------- 06 the open question */}
          <section id="question" className="band night" aria-labelledby="questionTitle">
            <div className="wrap halves split">
              <div>
                <Brow>Ology research</Brow>
                <h2 id="questionTitle">What would change our minds?</h2>
              </div>
              <div className="prose">
                <p>
                  Suppose we want to know whether oil prices move more than usual when Mercury appears to change direction. First we have to decide what
                  “more than usual” means.
                </p>
                <p>
                  We could compare the size of each daily move, up or down, with moves on nearby dates that fall on the same weekday. We would need to
                  specify the dates, the oil benchmark and the comparison days before looking at prices.
                </p>
                <p>
                  Then we could ask whether the result holds for a second benchmark and in years we kept out of the first test. If we tried dozens of other
                  combinations, those attempts belong in the record too.
                  <Ref k={["harvey"]} />
                </p>
                <p className="brow-end">An open research question</p>
              </div>
            </div>
          </section>

          {/* ---------- 07 questions and sources */}
          <section id="sources" className="band paper" aria-labelledby="questionsTitle">
            <div className="wrap">
              <div className="cols split start">
                <div>
                  <Brow light>
                    06 <span aria-hidden="true">/</span> Reference desk
                  </Brow>
                  <h2 id="questionsTitle">Common questions</h2>
                </div>
                <div className="qs">
                  {GUIDE_QUESTIONS.map((q) => (
                    <Question key={q.question} question={q.question}>
                      <p>
                        {q.answer}
                        <Ref k={q.refs} />
                      </p>
                    </Question>
                  ))}
                </div>
              </div>

              <details className="fold" id="source-list">
                <summary>
                  <span>
                    Sources and further reading <small>{SOURCES.length} records</small>
                  </span>
                  <i aria-hidden="true"></i>
                </summary>
                <ol className="source-list">
                  {SOURCES.map((s, i) => {
                    const n = String(i + 1).padStart(2, "0");
                    return (
                      <li key={s.key} id={`src-${n}`}>
                        <span className="n">{n}</span>
                        <div>
                          <p className="cite">
                            {s.href ? (
                              <a href={s.href} target="_blank" rel="noopener">
                                {s.cite}
                              </a>
                            ) : (
                              s.cite
                            )}
                          </p>
                          <p className="use">{s.use}</p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </details>
              <p className="guide-byline">
                By Ology <i aria-hidden="true">·</i> Updated {GUIDE_UPDATED_LABEL}
              </p>
            </div>
          </section>
        </article>

        <Invite title="How do you respond to pressure?" body="Read your trader archetype and compare it with a decision you remember." location="guide_close" />
      </main>

      <footer className="foot slim">
        <div className="wrap">
          <nav aria-label="Footer">
            <a href="#guide" className="back">
              Back to top <Icon d={ARROW_UP} size={16} />
            </a>
            <Link href="/privacy-policy" prefetch={false}>
              Privacy
            </Link>
            <Link href="/Terms-of-service" prefetch={false}>
              Terms
            </Link>
          </nav>
          <small>{DISCLAIMER}</small>
        </div>
      </footer>

      <noscript>
        <style>{`.o2 .views{display:none}`}</style>
      </noscript>
    </div>
  );
}
