// OLG-565. The archetype library at /archetypes, carried from the Figma page
// "06 / Financial astrology / Archetypes" (Dec 19, 2026). An opening screen,
// all fifteen archetypes as cards, and a closing invitation. A card opens that
// archetype's profile in a dialog. Every colour on a card is mixed from its
// locked accent the way the app mixes its reveal.
//
// OLG-572 (Dec 22). Each card and each profile carries its archetype's animal, Christina's illustrations, in place of the
// short accent line, and the opening sits on the app's field of stars.
//
// OLG-575 (Dec 22), a proposal. The opening takes the site's two columns, her words at the left and a plate at the right.
// The plate shows one archetype's animal large in its accent and moves through the fifteen in the library's own order,
// one every 5.5 seconds like the wheel on home. Christina, Dec 22, found a plain fade too basic, so the change is drawn.
// The drawing is drawn across behind a soft edge as the last one is cleared, the mark on the rim moves on a notch, and the
// caption rolls up a line at a time. It is all stylesheet animation, so nothing here runs on a timer. The cards below
// carry the animal at about twice its first size, in a shorter card, since she found the cards too blank. The
// plate is a picture of what the cards below already say, so it is hidden from assistive technology and its link is for
// the pointer. The cards stay the way to every profile.

import { ANIMALS, animalArt } from "@/lib/animals";
import { DIRECTORY } from "@/lib/directory";
import { STARS_SVG } from "./art";
import { BackBar, Invite, SiteFooter } from "./parts";
import { Icon, PLUS } from "./icons";

const tone = (a: { color: string; line?: string }) => ({ "--acc": a.line ?? a.color }) as React.CSSProperties;

// The plate is drawn on a 548 square, the width of the wheel on home. An animal fits a 430 by 250 window in it, by its
// own shape, and its size is given as a share of the plate so it scales with it. Fifteen marks stand on the rim.
const PLATE = 548;
const onPlate = (slug: string) => {
  const { w, h } = ANIMALS[slug];
  const k = Math.min(430 / w, 250 / h);
  return { "--pw": +((w * k * 100) / PLATE).toFixed(2), "--ph": +((h * k * 100) / PLATE).toFixed(2) } as React.CSSProperties;
};
const RIM = Array.from({ length: 15 }, (_, i) => {
  const t = (i / 15) * 2 * Math.PI - Math.PI / 2;
  const at = (r: number) => `${(274 + r * Math.cos(t)).toFixed(2)} ${(274 + r * Math.sin(t)).toFixed(2)}`;
  return `M${at(262)}L${at(268)}`;
}).join("");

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
          <div className="wrap lib-opening">
            <div className="lib-copy">
              <p className="eyebrow">The archetype library</p>
              <h1 id="dirTitle">
                Meet the 15 <span>trader archetypes</span>
              </h1>
              <p>Explore how different traders approach risk, conviction and pressure. Your birth chart is the starting point for yours.</p>
            </div>
            <div className="plate-box">
              <div className="plate" aria-hidden="true">
                <svg className="plate-rim" viewBox="0 0 548 548" fill="none" stroke="currentColor">
                  <circle cx="274" cy="274" r="262" strokeOpacity=".1" />
                  <circle cx="274" cy="274" r="226" strokeOpacity=".07" strokeDasharray="1.5 7" />
                  <path d={RIM} strokeOpacity=".32" strokeLinecap="round" />
                </svg>
                <ol>
                  {DIRECTORY.map((a, i) => (
                    <li key={a.slug} style={{ ...tone(a), "--i": i } as React.CSSProperties}>
                      <i className="plate-mark"></i>
                      <span className="plate-art">
                        <span className="plate-wipe">
                          <i className="plate-beast" style={{ ...animalArt(a.slug), ...onPlate(a.slug) }}></i>
                        </span>
                      </span>
                      <span className="plate-line">
                        <span className="plate-num">{a.number} / 15</span>
                      </span>
                      <span className="plate-line">
                        <span className="plate-name">{a.name}</span>
                      </span>
                      <span className="plate-line">
                        <span className="plate-tag">{a.tagline}</span>
                      </span>
                      <span className="plate-line">
                        <button type="button" className="plate-open" data-peek={i} tabIndex={-1}>
                          View profile
                        </button>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
              <button className="plate-pause" type="button" data-state="playing" hidden>
                Pause the motion
              </button>
            </div>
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
