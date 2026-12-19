// OLG-555. The archetype directory at /archetypes, carried from the Figma
// final website page (Dec 18, 2026). One selloff read three ways, then all
// fifteen archetypes in alphabetical order, each with its signature and a
// question for a journal entry. Every name opens that archetype's example
// reading, the same fifteen readings the home page wheel shows.

import Image from "next/image";
import Link from "next/link";
import { DIRECTORY, REACTIONS } from "@/lib/directory";
import JoinCta from "./JoinCta";
import { BackBar, Invite, SiteFooter } from "./parts";
import { ARROW_RIGHT, CLOSE, Icon } from "./icons";

export default function ArchetypesPage() {
  return (
    <div className="o2 sub directory-page">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <BackBar location="directory_nav" />

      <main id="main">
        {/* The opening screen. The title and the three reactions are one screen tall together. */}
        <div className="dir-screen">
          <section className="dir-intro" aria-labelledby="dirTitle">
            <div className="wrap">
              <p className="eyebrow">Trader archetypes</p>
              <h1 id="dirTitle">
                One selloff. <span>Three reactions.</span>
              </h1>
              <p>A stock drops sharply, then starts to recover. Three traders watch the same chart and notice different things.</p>
            </div>
          </section>

          <section className="reactions" aria-label="Three reactions to one selloff">
            <div className="wrap">
              <ul>
                {REACTIONS.map((r, i) => (
                  <li key={r.slug}>
                    <Image
                      src={`/v2/reactions/${r.photo.file}.jpg`}
                      width={r.photo.w}
                      height={r.photo.h}
                      alt=""
                      sizes="(max-width: 859px) 92vw, min(28vw, 500px)"
                      quality={75}
                      priority={i === 0}
                      style={{ objectPosition: r.photo.at }}
                    />
                    <div>
                      <h2>{r.name}</h2>
                      <blockquote>
                        <p>“{r.quote}”</p>
                      </blockquote>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="context">
                <p>Your archetype describes a tendency. The decisions in your journal can support it, complicate it or surprise you.</p>
                <JoinCta location="directory" className="glass" />
              </div>
            </div>
          </section>
        </div>

        <section className="directory" aria-labelledby="allTitle">
          <div className="wrap">
            <div className="dir-head">
              <h2 id="allTitle">The 15 archetypes</h2>
              <p>Each archetype comes with a question you can bring to your next journal entry.</p>
            </div>
            <table>
              <thead>
                <tr>
                  <th scope="col">Archetype</th>
                  <th scope="col">Signature</th>
                  <th scope="col">Journal prompt</th>
                </tr>
              </thead>
              <tbody>
                {DIRECTORY.map((a, i) => (
                  <tr key={a.slug} style={{ "--dot": a.color, "--ring": a.line ?? a.color } as React.CSSProperties}>
                    <th scope="row">
                      <button type="button" data-read={i} aria-haspopup="dialog" aria-label={`${a.name}. View the reading.`}>
                        <i aria-hidden="true" className={a.line ? "dot ringed" : "dot"}></i>
                        {a.name}
                      </button>
                    </th>
                    <td className="sig">{a.tagline}</td>
                    <td className="prompt">{a.prompt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <Link className="arrow-link ink" href="/financial-astrology">
              How Ology finds your archetype <Icon d={ARROW_RIGHT} size={21} />
            </Link>
          </div>
        </section>

        <Invite title="Your own reading" body="Start with your birth date and birthplace. Add the time if you know it." location="directory_close" />
      </main>

      <SiteFooter />

      <dialog id="reading" aria-label={`${DIRECTORY[0].name} reading`} style={{ "--tone": DIRECTORY[0].color } as React.CSSProperties}>
        <button className="x" type="button" aria-label="Close">
          <Icon d={CLOSE} size={20} />
        </button>
        <p className="eyebrow light">Trader archetype</p>
        {DIRECTORY.map((a, i) => (
          <article key={a.slug} data-reading={i} data-name={a.name} data-color={a.color} data-off={i !== 0 ? "" : undefined}>
            <h2>{a.name}</h2>
            <p className="tagline">{a.tagline}</p>
            <p className="readSummary">{a.summary}</p>
            <hr />
            <h3 className="eyebrow dim">Shadow behavior</h3>
            <p className="readShadow">{a.shadow}</p>
          </article>
        ))}
        <div className="act">
          <JoinCta location="reading" className="glass" />
        </div>
      </dialog>

      <noscript>
        <style>{`.o2 dialog#reading{display:block;position:static;margin:0 auto 4rem;max-height:none}.o2 dialog#reading article[data-off][data-off]{display:block!important;margin-top:2.5rem}.o2 dialog#reading .x{display:none}.o2 .directory th button{pointer-events:none}`}</style>
      </noscript>
    </div>
  );
}
