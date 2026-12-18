// OLG-555. The layout of the two legal pages, carried from the Figma final
// website page (Dec 18, 2026). This file sets the layout and nothing else.
// The words are the approved text in components/privacyPolicy.tsx and
// components/Terms.tsx, passed in whole and printed as they are.

import Link from "next/link";
import { BackBar, SiteFooter } from "./parts";
import { ARROW_RIGHT, Icon } from "./icons";

export type LegalSection = {
  title: string;
  content: string | string[];
  subcontent1?: string;
  subcontent2?: string;
  subcontent3?: string;
};

const slug = (n: number) => `section-${String(n + 1).padStart(2, "0")}`;
const num = (n: number) => String(n + 1).padStart(2, "0");

export default function LegalPage({
  title,
  effective,
  intro,
  other,
  jump,
  sections,
}: {
  title: string;
  effective: string;
  intro: string;
  other: { label: string; href: string };
  /** The section numbers a phone lists under Jump to, as the design gives them. Every section is listed on wider screens. */
  jump: number[];
  sections: LegalSection[];
}) {
  return (
    <div className="o2 sub legal-page" id="top">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <BackBar location="legal_nav" />

      <main id="main">
        <div className="doc-head">
          <div className="wrap xl">
            <p className="eyebrow sky">{effective}</p>
            <h1>{title}</h1>
            <p>{intro}</p>
            <Link className="arrow-link sky" href={other.href} prefetch={false}>
              {other.label} <Icon d={ARROW_RIGHT} size={21} />
            </Link>
          </div>
        </div>

        <div className="doc">
          <div className="wrap xl">
            <nav className="doc-contents" aria-label="On this page">
              <p className="eyebrow ink">
                <span className="wide-copy">On this page</span>
                <span className="phone-copy">Jump to</span>
              </p>
              <ol>
                {sections.map((s, i) => (
                  <li key={s.title} className={jump.includes(i + 1) ? undefined : "wide-only"}>
                    <a href={`#${slug(i)}`}>
                      <span aria-hidden="true">{num(i)}</span>
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            <div className="doc-body">
              {sections.map((s, i) => (
                <section key={s.title} id={slug(i)} aria-labelledby={`${slug(i)}-title`}>
                  <h2 id={`${slug(i)}-title`}>
                    <span aria-hidden="true">{num(i)}</span>
                    {s.title}
                  </h2>
                  {Array.isArray(s.content) ? s.content.map((item) => <p key={item}>{item}</p>) : <p>{s.content}</p>}
                  {[s.subcontent1, s.subcontent2, s.subcontent3].filter(Boolean).map((sub) => (
                    <p key={sub}>{sub}</p>
                  ))}
                </section>
              ))}
              <a className="to-top" href="#top">
                Back to top
              </a>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
