// OLG-565. The archetype library at /archetypes, carried from the Figma page
// "06 / Financial astrology / Archetypes" (Dec 19, 2026). An opening screen,
// all fifteen archetypes as cards, and a closing invitation. A card opens that
// archetype's profile in a dialog. Every colour on a card is mixed from its
// locked accent the way the app mixes its reveal.
//
// OLG-572 (Dec 22). Each card and each profile carries its archetype's animal, Christina's illustrations, in place of the
// short accent line, and the opening sits on the app's field of stars.

import { animalArt } from "@/lib/animals";
import { DIRECTORY } from "@/lib/directory";
import { STARS_SVG } from "./art";
import { BackBar, Invite, SiteFooter } from "./parts";
import { Icon, PLUS } from "./icons";

const tone = (a: { color: string; line?: string }) => ({ "--acc": a.line ?? a.color }) as React.CSSProperties;

export default function ArchetypesPage() {
  const first = DIRECTORY[0];
  return (
    <div className="o2 sub directory-page">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <BackBar location="directory_nav" />

      <main id="main">
        <section className="lib-intro dir-screen" aria-labelledby="dirTitle">
          <div className="starfield" aria-hidden="true" dangerouslySetInnerHTML={{ __html: STARS_SVG }} />
          <div className="wrap">
            <p className="eyebrow">The archetype library</p>
            <h1 id="dirTitle">Meet the 15 trader archetypes</h1>
            <p>Explore how different traders approach risk, conviction and pressure. Your birth chart is the starting point for yours.</p>
          </div>
        </section>

        <section className="library-cards" aria-labelledby="allTitle">
          <div className="wrap">
            <div className="lib-head">
              <h2 id="allTitle" className="eyebrow">
                All 15 archetypes
              </h2>
              <p>
                <span className="wide-copy">Select a card to read more</span>
                <span className="phone-copy">Tap a card</span>
              </p>
            </div>
            <ul className="cards">
              {DIRECTORY.map((a, i) => (
                <li key={a.slug}>
                  <button type="button" className="arch-card" data-read={i} aria-haspopup="dialog" style={tone(a)}>
                    <span className="c-kind" aria-hidden="true">
                      Trader archetype
                    </span>
                    <span className="c-num" aria-hidden="true">
                      {a.number}
                      <span className="c-of"> / 15</span>
                    </span>
                    <i className="c-beast" aria-hidden="true" style={animalArt(a.slug)}></i>
                    <span className="c-name">{a.name}</span>
                    <span className="c-tag">{a.tagline}</span>
                    <span className="c-foot">
                      <span>View profile</span>
                      <Icon d={PLUS} size={18} />
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Invite title="Find your archetype" body="Start with your birth date and birthplace. Add the time if you know it." location="directory_close" />
      </main>

      <SiteFooter />

      <dialog id="profile" className="profile-card" aria-label={`${first.name} profile`} style={tone(first)}>
        <div className="p-top">
          <p className="eyebrow">Trader archetype</p>
          <button className="x close-word" type="button">
            Close
          </button>
        </div>
        {DIRECTORY.map((a, i) => (
          <article key={a.slug} data-reading={i} data-name={a.name} data-color={a.line ?? a.color} data-off={i !== 0 ? "" : undefined}>
            <i className="c-beast" aria-hidden="true" style={animalArt(a.slug)}></i>
            <h2>{a.name}</h2>
            <p className="tagline">{a.tagline}</p>
            <hr />
            <p>{a.profile[0]}</p>
            <p>{a.profile[1]}</p>
          </article>
        ))}
      </dialog>

      <noscript>
        <style>{`.o2 dialog#profile{display:block;position:static;margin:0 auto 4rem;max-height:none}.o2 dialog#profile article[data-off][data-off]{display:block!important;margin-top:2.5rem}.o2 dialog#profile .x{display:none}.o2 .arch-card{pointer-events:none}`}</style>
      </noscript>
    </div>
  );
}
