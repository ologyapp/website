// OLG-555. The public guide at /financial-astrology, carried from the Figma
// final website page (Dec 18, 2026). A real page at its own address, readable
// as plain HTML. The opening answers what financial astrology is in its first
// sentences, the reading is one demonstration account's Trade DNA, the history
// names each of its five sources, and the way back into Ology is on every
// screen of it.

import { Fragment } from "react";
import { getImageProps } from "next/image";
import Link from "next/link";
import { DNA_DEMO, GALLERY, GUIDE_QUESTIONS, HISTORY, type HistoryRow } from "@/lib/guide";
import { ARCHETYPES } from "@/lib/archetypes";
import { BackBar, DISCLAIMER, Invite, Question } from "./parts";
import { ARROW_LEFT, ARROW_RIGHT, Icon } from "./icons";

const dnaArchetype = ARCHETYPES.find((a) => a.name === DNA_DEMO.archetype);
const dnaTone = dnaArchetype ? (dnaArchetype.line ?? dnaArchetype.color) : "#7fa8d4";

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
  const plate = GALLERY[0];
  const { props: plateImg } = getImageProps({
    src: `/v2/gallery/${plate.slug}.jpg`,
    width: plate.w,
    height: plate.h,
    alt: plate.alt,
    sizes: "(max-width: 859px) 88vw, min(46vw, 744px)",
    quality: 75,
    loading: "eager",
    fetchPriority: "high",
  });
  return (
    <div className="o2 sub guide-page">
      <a className="skip" href="#guide">
        Skip to content
      </a>
      <BackBar location="guide_nav" />

      <main id="guide">
        <article>
          <div className="cover">
            <div className="wrap halves">
              <div className="cover-copy">
                <p className="eyebrow dim">Ology guide</p>
                <h1>Financial astrology for traders</h1>
                <p>Financial astrology is the practice of comparing planetary cycles with events in financial markets.</p>
                <p>At Ology, we start with the birth chart of the person making the trade.</p>
              </div>
              <figure className="plate">
                {/* eslint-disable-next-line @next/next/no-img-element -- the props come from next/image, alt included */}
                <img {...plateImg} alt={plate.alt} />
                <figcaption>
                  <span className="plate-title">{plate.title}</span>
                  <a className="plate-credit" href={plate.source} target="_blank" rel="noopener">
                    {plate.artist}, {plate.year}
                  </a>
                </figcaption>
              </figure>
            </div>
          </div>

          <div className="reading-room">
            <div className="wrap guide-frame cols">
              <aside>
                <div className="contents">
                  <p className="eyebrow dim">In this guide</p>
                  <nav aria-label="Guide contents">
                    {CHAPTERS.map((c, i) => (
                      <a key={c.id} href={`#${c.id}`} data-chapter={c.id} aria-current={i === 0 ? "location" : undefined}>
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
                  {/* The example is one archetype, so the box glows in that archetype's accent. */}
                  <div className="dna-box" style={{ "--tone-line": dnaTone } as React.CSSProperties}>
                    <div className="demo-label">
                      <span className="demo-name">{DNA_DEMO.archetype}</span>
                      <span className="demo-note">Demo reading</span>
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
                        <span className="nojs-dimension" hidden>
                          {r.dimension}
                        </span>
                        <p className="reading-line">{r.line}</p>
                        <div className="ask">
                          <p className="eyebrow dim">A question for your journal</p>
                          <p>{r.ask}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <h3>Looking back at a trade</h3>
                  <p>In Ology’s Journal, you can record what you decided, whether you followed your plan and how you felt that day.</p>
                  <p>Look for two days when you felt pressured. On one you changed your plan. On the other you stuck to it. What was different?</p>
                  <Link href="/#journal" className="arrow-link">
                    See the Journal <Icon d={ARROW_RIGHT} size={21} />
                  </Link>
                </section>

                <section id="history">
                  <h2>Financial astrology in print and research</h2>
                  <p>These records range from an astrologer’s own account to two published studies of lunar phases and markets.</p>
                  <div className="history-list">
                    {HISTORY.map((row) => (
                      <div key={row.year}>
                        <span className="year">{row.year}</span>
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

                <section id="questions">
                  <h2>Common questions</h2>
                  <div className="qs">
                    {GUIDE_QUESTIONS.map((q) => (
                      <Question key={q.question} question={q.question}>
                        <p>{q.answer}</p>
                      </Question>
                    ))}
                  </div>
                </section>
              </div>
            </div>
          </div>
        </article>

        <Invite title="Read your own chart" body="Start with your trader archetype and explore your five Trade DNA dimensions." location="guide_close" />
      </main>

      <footer className="foot slim">
        <div className="wrap">
          <Link className="back" href="/" prefetch={false}>
            <Icon d={ARROW_LEFT} size={21} /> Back to Ology
          </Link>
          <small>{DISCLAIMER}</small>
        </div>
      </footer>

      <noscript>
        <style>{`.o2 .dna-box .reading-panel{grid-row:auto!important;visibility:visible!important}.o2 .reading-panel[data-off][data-off]{margin-top:2rem}.o2 .dna-box [role=tablist]{display:none!important}.o2 .nojs-dimension{display:block!important}`}</style>
      </noscript>
    </div>
  );
}
