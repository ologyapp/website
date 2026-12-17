// OLG-545. The public guide at /financial-astrology, carried from the
// approved interactive design. A real page at its own address. The opening
// answers what financial astrology is in its first sentences, the reading
// is one demonstration account's Trade DNA, the history names each source,
// and the way back into Ology is on every screen of it.

import { Fragment } from "react";
import Link from "next/link";
import { DNA_DEMO, GUIDE_QUESTIONS, HISTORY, type HistoryRow } from "@/lib/guide";
import { PLATE_SVG } from "./art";
import JoinCta from "./JoinCta";
import { ARROW_LEFT, ARROW_RIGHT, Icon } from "./icons";

const WORDMARK = "/v2/brand/ology-wordmark-inverse-lunar-haze.svg";

const CHAPTERS = [
  { id: "trader", label: "The trader" },
  { id: "demo", label: "Trade DNA" },
  { id: "history", label: "History and research" },
  { id: "questions", label: "Common questions" },
];

function rowText(row: HistoryRow) {
  if (!row.title) return row.text;
  const at = row.text.indexOf(row.title);
  return (
    <>
      {row.text.slice(0, at)}
      <em>{row.title}</em>
      {row.text.slice(at + row.title.length)}
    </>
  );
}

export default function GuidePage() {
  return (
    <div className="o2 articlePage">
      <a className="skip" href="#guide">
        Skip to content
      </a>
      <div className="guide-nav">
        <div className="wrap">
          <Link className="guide-home" href="/" aria-label="Ology home">
            {/* eslint-disable-next-line @next/next/no-img-element -- the official SVG, served as it is */}
            <img width={128} height={53} src={WORDMARK} alt="Ology" />
          </Link>
          <Link href="/" className="return" aria-label="Back to Ology">
            <Icon d={ARROW_LEFT} /> Back to Ology
          </Link>
          <JoinCta location="guide_nav" />
        </div>
      </div>

      <main className="guide" id="guide">
        <article>
          <div className="guide-head">
            <div className="wrap">
              <div className="cover-copy">
                <div className="label">Ology guide</div>
                <h1 id="bookTitle">
                  Financial astrology
                  <br />
                  for traders
                </h1>
                <p>Financial astrology is the practice of comparing planetary cycles with events in financial markets.</p>
                <p>Some astrologers also look at the birth chart of the person making the trade. That’s where Ology starts.</p>
              </div>
              <div className="plate" aria-hidden="true" dangerouslySetInnerHTML={{ __html: PLATE_SVG }} />
            </div>
          </div>

          <div className="guide-frame wrap">
            <aside>
              <div className="guide-contents">
                <span className="label">In this guide</span>
                <nav aria-label="Guide contents">
                  {CHAPTERS.map((c) => (
                    <a key={c.id} href={`#${c.id}`} data-chapter={c.id}>
                      {c.label}
                    </a>
                  ))}
                </nav>
              </div>
            </aside>

            <div className="chapters">
              <section id="trader">
                <h2>The trader’s birth chart</h2>
                <p>
                  A birth chart is a map of the sky at the time and place you were born. Ology uses it to describe how you might respond to risk and
                  pressure. Your trader archetype is the first part of that reading.
                </p>
                <p>
                  Take the Volatility Warden. This is someone who can stay calm through a sharp fall. That same calm can make it harder to recognize
                  when the reason for staying in a trade has changed.
                </p>
              </section>

              <section id="demo">
                <h2>A closer look at Trade DNA</h2>
                <p>
                  Two Volatility Wardens might handle pressure differently. Trade DNA describes five tendencies specific to your chart. Choose one to
                  see how it reads for a single trader.
                </p>
                <div className="dna-box">
                  <div className="demo-label">
                    <span>{DNA_DEMO.archetype}</span>
                    <span>Demo reading</span>
                  </div>
                  <div role="tablist" aria-label="Trade DNA dimensions">
                    {DNA_DEMO.readings.map((r, i) => (
                      <button
                        key={r.dimension}
                        type="button"
                        role="tab"
                        id={`d${i}`}
                        aria-controls={`reading${i}`}
                        aria-selected={i === DNA_DEMO.open}
                        tabIndex={i === DNA_DEMO.open ? 0 : -1}
                      >
                        {r.dimension}
                      </button>
                    ))}
                  </div>
                  {DNA_DEMO.readings.map((r, i) => (
                    <div key={r.dimension} className="reading-panel" role="tabpanel" id={`reading${i}`} aria-labelledby={`d${i}`} data-off={i !== DNA_DEMO.open ? "" : undefined}>
                      <blockquote>“{r.line}”</blockquote>
                      <div className="ask">
                        <p className="label">A question for your journal</p>
                        <p>{r.ask}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <h3>Looking back at a trade</h3>
                <p>In Ology’s Journal, you can record what you decided, whether you followed your plan and how you felt that day.</p>
                <p>Look for two days when you felt pressured. On one you changed your plan. On the other you stuck to it. What was different?</p>
                <Link href="/#journal" className="line to-journal">
                  See the Journal <Icon d={ARROW_RIGHT} />
                </Link>
              </section>

              <section id="history">
                <h2>Financial astrology in print and research</h2>
                <p>These records range from an astrologer’s own account to two published studies of lunar phases and markets.</p>
                <div className="history-list">
                  {HISTORY.map((row) => (
                    <div key={row.year}>
                      <span>{row.year}</span>
                      <p>
                        {rowText(row)}
                        {row.sources.map((s) => (
                          <Fragment key={s.href}>
                            <br />
                            <a href={s.href} target="_blank" rel="noopener">
                              {s.label}
                            </a>
                          </Fragment>
                        ))}
                      </p>
                    </div>
                  ))}
                </div>
                <h3>What the studies measured</h3>
                <p>
                  The researchers grouped dates by lunar phase and compared historical stock returns. The studies leave open what caused the
                  differences. Neither tested whether a birth chart describes an individual trader.
                </p>
              </section>

              <section className="guide-questions" id="questions">
                <h2>Common questions</h2>
                <div>
                  {GUIDE_QUESTIONS.map((q) => (
                    <details key={q.question}>
                      <summary>
                        {q.question}
                        <i></i>
                      </summary>
                      <p>{q.answer}</p>
                    </details>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </article>

        <section className="guide-close band">
          <h2>Read your own chart</h2>
          <p>Start with your trader archetype and explore your five Trade DNA dimensions.</p>
          <JoinCta location="guide_close" />
          <small>Free beta · United States · Ages 18+</small>
        </section>

        <div className="wrap guide-end">
          <Link href="/">
            <Icon d={ARROW_LEFT} /> Back to Ology
          </Link>
          <small>
            <Link href="/privacy-policy" prefetch={false}>
              Privacy
            </Link>{" "}
            ·{" "}
            <Link href="/Terms-of-service" prefetch={false}>
              Terms
            </Link>
            <br />
            Ology Intelligence, Inc. is not an investment adviser, and nothing in Ology is financial advice.
          </small>
        </div>
      </main>

      <noscript>
        <style>{`.o2 .reading-panel[data-off][data-off]{display:block;margin-top:2rem}.o2 .dna-box [role=tablist]{display:none!important}`}</style>
      </noscript>
    </div>
  );
}
