// OLG-555. The pieces every public page shares, carried from the Figma final
// website page (Dec 18, 2026). The wordmark is the official SVG, served as it
// is. Every way in is the site's own JoinCta, so attribution rides along.

import Link from "next/link";
import JoinCta, { type JoinLocation } from "./JoinCta";
import { ARROW_LEFT, Icon } from "./icons";

export const WORDMARK = "/v2/brand/ology-wordmark-inverse-lunar-haze.svg";
export const MARK = "/v2/brand/ology-mark-inverse-lunar-haze.svg";
export const DISCLAIMER = "Ology Intelligence, Inc. is not an investment adviser, and nothing in Ology is financial advice.";

export function Wordmark({ w = 120, h = 50, lazy = false }: { w?: number; h?: number; lazy?: boolean }) {
  // eslint-disable-next-line @next/next/no-img-element -- the official SVG, served as it is
  return <img className="wordmark" src={WORDMARK} width={w} height={h} alt="Ology" loading={lazy ? "lazy" : undefined} />;
}

/** The bar of the guide, the directory and the legal pages. The way home, and the one way in. */
export function BackBar({ location, narrow = false }: { location: JoinLocation; narrow?: boolean }) {
  return (
    <header className="backbar">
      <div className={narrow ? "wrap" : "wrap wide"}>
        <Link className="home-mark" href="/" aria-label="Ology home" prefetch={false}>
          <Wordmark />
        </Link>
        <Link className="back" href="/" prefetch={false}>
          <Icon d={ARROW_LEFT} size={21} /> Back to Ology
        </Link>
        <JoinCta location={location} className="glass mid" />
      </div>
    </header>
  );
}

/** The foot of the home page, the directory and the legal pages. */
export function SiteFooter({ narrow = false }: { narrow?: boolean }) {
  return (
    <footer className="foot">
      <div className={narrow ? "wrap" : "wrap wide"}>
        <div className="foot-row">
          <Link href="/" aria-label="Ology home" prefetch={false}>
            <Wordmark lazy />
          </Link>
          <nav aria-label="Footer">
            <a href="mailto:hello@ologyapp.com">Contact</a>
            <Link href="/privacy-policy" prefetch={false}>
              Privacy
            </Link>
            <Link href="/Terms-of-service" prefetch={false}>
              Terms
            </Link>
          </nav>
        </div>
        <small>{DISCLAIMER}</small>
      </div>
    </footer>
  );
}

/** The closing invitation, one primary action. */
export function Invite({ title, body, location }: { title: string; body: string; location: JoinLocation }) {
  return (
    <section className="invite" aria-labelledby="inviteTitle">
      <div className="wrap">
        <h2 id="inviteTitle">{title}</h2>
        <p>{body}</p>
        <JoinCta location={location} className="glass" />
      </div>
    </section>
  );
}

/** One question that opens on its own. The browser's own details, so it works with scripts off. */
export function Question({ question, children }: { question: string; children: React.ReactNode }) {
  return (
    <details className="q">
      <summary>
        <span>{question}</span>
        <i aria-hidden="true"></i>
      </summary>
      <div className="a">{children}</div>
    </details>
  );
}
