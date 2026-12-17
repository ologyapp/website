// OLG-545. The v2 home page, carried from the approved interactive design
// (Ology_Website_v2.html, Dec 17) into the site's own framework.
//
// Everything a visitor or a crawler reads is written here on the server,
// all fifteen sample archetypes, the five product views, the four investor
// examples and the six questions. The script (components/v2/Enhance.tsx)
// only adds movement and opens what is already on the page.

import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { ARCHETYPES } from "@/lib/archetypes";
import { INVESTORS } from "@/lib/investors";
import { faqsList } from "@/lib/faqs";
import { SIGNIN_URL } from "@/lib/site";
import { WHEEL_SVG } from "./art";
import JoinCta from "./JoinCta";
import {
  ARROW_RIGHT,
  CHEVRON_LEFT,
  CHEVRON_RIGHT,
  DailyIcon,
  ENLARGE,
  Icon,
  JournalIcon,
  OPEN,
  ObservatoryIcon,
  TradeDnaIcon,
  WeekIcon,
} from "./icons";

const WORDMARK = "/v2/brand/ology-wordmark-inverse-lunar-haze.svg";
const MARK = "/v2/brand/ology-mark-inverse-lunar-haze.svg";
const SCREENS = "/v2/screens";

type Shot = {
  /** What the page shows. A crop of the top for the two long screens. */
  src: string;
  w: number;
  h: number;
  phone?: { src: string; w: number; h: number };
  /** The original, opened only when a visitor asks to enlarge it. */
  full: string;
  fullPhone?: string;
  alt: string;
};

type View = {
  name: string;
  compact: string;
  icon: React.ReactNode;
  title: string;
  body: string;
  shots: Shot[];
};

const VIEWS: View[] = [
  {
    name: "Observatory",
    compact: "Overview",
    icon: <ObservatoryIcon />,
    title: "A day in the Observatory",
    body: "Read your daily insight alongside your watchlist. Compare how the day feels to you with what’s happening in the market.",
    shots: [
      {
        src: `${SCREENS}/observe-preview.png`,
        w: 2880,
        h: 2100,
        phone: { src: `${SCREENS}/mobile-preview.png`, w: 780, h: 1720 },
        full: `${SCREENS}/observe.png`,
        fullPhone: `${SCREENS}/mobile.png`,
        alt: "The Observatory with Jordan’s daily reading, watchlist and market context.",
      },
    ],
  },
  {
    name: "Trade DNA",
    compact: "DNA",
    icon: <TradeDnaIcon />,
    title: "Under pressure",
    body: "Two traders can share an archetype and handle pressure very differently. Trade DNA goes into the details of your own reading.",
    shots: [
      {
        src: `${SCREENS}/dna.png`,
        w: 2136,
        h: 1066,
        phone: { src: `${SCREENS}/dna-phone.png`, w: 716, h: 1518 },
        full: `${SCREENS}/dna.png`,
        fullPhone: `${SCREENS}/dna-phone.png`,
        alt: "Trade DNA for a demo account, with the five personal readings.",
      },
    ],
  },
  {
    name: "Weekly climate",
    compact: "Week",
    icon: <WeekIcon />,
    title: "The week ahead",
    body: "Look through the week’s planetary events. Open a day to see the times and which parts of your Trade DNA come up.",
    shots: [
      {
        src: `${SCREENS}/celestial.png`,
        w: 1356,
        h: 932,
        phone: { src: `${SCREENS}/week-phone.png`, w: 716, h: 934 },
        full: `${SCREENS}/celestial.png`,
        fullPhone: `${SCREENS}/week-phone.png`,
        alt: "Weekly climate showing seven days and their planetary events.",
      },
      {
        src: `${SCREENS}/sky.png`,
        w: 749,
        h: 932,
        phone: { src: `${SCREENS}/day-phone.png`, w: 716, h: 1560 },
        full: `${SCREENS}/sky.png`,
        fullPhone: `${SCREENS}/day-phone.png`,
        alt: "A timeline of one day in the sky.",
      },
    ],
  },
  {
    name: "Daily Insight",
    compact: "Daily",
    icon: <DailyIcon />,
    title: "Days like today",
    body: "Look back at days with similar conditions. See what the market did and what you recorded in your journal at the time.",
    shots: [
      {
        src: `${SCREENS}/days.png`,
        w: 2136,
        h: 1120,
        phone: { src: `${SCREENS}/days-phone.png`, w: 716, h: 1648 },
        full: `${SCREENS}/days.png`,
        fullPhone: `${SCREENS}/days-phone.png`,
        alt: "Past days in Daily Insight with market context and space for journal entries.",
      },
    ],
  },
  {
    name: "Journal",
    compact: "Journal",
    icon: <JournalIcon />,
    title: "The days you stayed out count, too.",
    body: "Record what you decided, how you felt and whether you followed your plan. You can log a day even when you didn’t trade.",
    shots: [
      {
        src: `${SCREENS}/journal-log.png`,
        w: 1356,
        h: 702,
        full: `${SCREENS}/journal-log.png`,
        alt: "A journal entry for a trade, a day watching or a day out of the market.",
      },
      {
        src: `${SCREENS}/record.png`,
        w: 749,
        h: 702,
        full: `${SCREENS}/record.png`,
        alt: "A summary of earlier journal entries in the demo account.",
      },
    ],
  },
];

// A screen at the width it is shown, never the original. The original is
// named in data-full and fetched only by the enlarge view.
function Screen({ shot, paired }: { shot: Shot; paired: boolean }) {
  const sizes = paired
    ? "(max-width: 660px) 384px, (max-width: 790px) 58vw, 40vw"
    : "(max-width: 660px) 384px, (max-width: 790px) 90vw, 62vw";
  const { props } = getImageProps({ src: shot.src, width: shot.w, height: shot.h, alt: shot.alt, sizes, quality: 90, loading: "lazy" });
  const phone = shot.phone
    ? getImageProps({ src: shot.phone.src, width: shot.phone.w, height: shot.phone.h, alt: "", sizes: "384px", quality: 90 }).props.srcSet
    : null;
  return (
    <picture>
      {phone && <source media="(max-width: 660px)" srcSet={phone} sizes="384px" width={shot.phone!.w} height={shot.phone!.h} />}
      {/* The props come from next/image, alt included. */}
      <img {...props} alt={shot.alt} data-full={shot.full} data-full-phone={shot.fullPhone} />
    </picture>
  );
}

const br = (name: string) => {
  const [first, ...rest] = name.split(" ");
  return (
    <>
      {first}
      <br />
      {rest.join(" ")}
    </>
  );
};

export default function HomePage() {
  const first = ARCHETYPES[0];
  return (
    <div className="o2">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div id="home">
        <header className="wrap">
          <Link className="logo" href="/" aria-label="Ology home" prefetch={false}>
            {/* eslint-disable-next-line @next/next/no-img-element -- the official SVG, served as it is */}
            <img src={WORDMARK} width={128} height={53} alt="Ology" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="mark" src={MARK} width={42} height={42} alt="" />
          </Link>
          <nav aria-label="Main" id="nav">
            <a href="#inside">Inside Ology</a>
            <a href="#archetypes" data-browse aria-haspopup="dialog">
              Archetypes
            </a>
            <a href="#library">Investor library</a>
            <Link href="/financial-astrology">Financial astrology</Link>
            <a href="#faq">FAQ</a>
            <a className="menu-login" href={SIGNIN_URL}>
              Sign in
            </a>
          </nav>
          <a className="sign-in" href={SIGNIN_URL}>
            Sign in
          </a>
          <JoinCta location="header" />
          <button id="menu" type="button" aria-controls="nav" aria-expanded="false" aria-label="Menu">
            <i></i>
            <i></i>
          </button>
        </header>

        <main id="main">
          <section className="hero" aria-label="Your trader archetype">
            <div className="wrap opening">
              <div className="intro">
                <p className="label">Financial astrology for traders</p>
                <h1>
                  Your birth chart,
                  <br />
                  read for trading.
                </h1>
                <p className="lead">See how you handle risk and what might make you rethink a trade you felt sure of ten minutes ago.</p>
                <div className="act">
                  <JoinCta location="hero" />
                  <a className="line" href="#inside">
                    See inside Ology
                  </a>
                </div>
                <small>
                  Free beta <span>·</span> United States <span>·</span> Ages 18+
                </small>
              </div>

              <div
                className="specimen"
                role="region"
                aria-roledescription="carousel"
                aria-label="Sample trader archetypes"
                style={{ "--tone": first.color } as React.CSSProperties}
              >
                <div className="stage">
                  <div className="ambient" aria-hidden="true"></div>
                  <div className="atmosphere" aria-hidden="true">
                    {ARCHETYPES.map((a, i) => (
                      <span
                        key={a.slug}
                        className={i === 0 ? "aura active" : "aura"}
                        data-bg={`/v2/archetypes/${a.slug}.webp`}
                        style={
                          {
                            "--tone": a.color,
                            // Only the one in view is fetched with the page. The rest follow once it is idle.
                            ...(i === 0 ? { backgroundImage: `url(/v2/archetypes/${a.slug}.webp)` } : {}),
                          } as React.CSSProperties
                        }
                      ></span>
                    ))}
                  </div>
                  <div className="instrument" aria-hidden="true" dangerouslySetInnerHTML={{ __html: WHEEL_SVG }} />
                  <button
                    className="centerpiece"
                    type="button"
                    aria-label={`Read the ${first.name} example. ${first.tagline}`}
                    aria-haspopup="dialog"
                  >
                    <span className="eye">Sample archetype</span>
                    <span className="examples">
                      {ARCHETYPES.map((a, i) => (
                        <span
                          key={a.slug}
                          className={i === 0 ? "example visible" : "example"}
                          aria-hidden="true"
                          data-name={a.name}
                          data-tagline={a.tagline}
                          data-color={a.color}
                          data-line={a.line ?? a.color}
                        >
                          <b>{br(a.name)}</b>
                          <em>{a.tagline}</em>
                        </span>
                      ))}
                    </span>
                    <span className="read">View reading</span>
                  </button>
                </div>
                <div className="controls">
                  <button className="car-prev" type="button" aria-label="Previous archetype">
                    <Icon d="M14.5 5.5 8 12l6.5 6.5" sw={1.55} />
                  </button>
                  <button className="browse" type="button" data-browse aria-haspopup="dialog">
                    <Icon size={19}>
                      <circle cx="6.75" cy="6.75" r="2.75" />
                      <circle cx="17.25" cy="17.25" r="2.75" />
                      <circle cx="6.75" cy="17.25" r="2.75" />
                      <circle cx="17.25" cy="6.75" r="2.75" />
                    </Icon>{" "}
                    Browse archetypes
                  </button>
                  <button className="car-next" type="button" aria-label="Next archetype">
                    <Icon d="m9.5 5.5 6.5 6.5-6.5 6.5" sw={1.55} />
                  </button>
                  <button className="auto-toggle" type="button" aria-label="Pause automatic archetype rotation" title="Pause">
                    <Icon className="stop" size={19} sw={2} d="M9 6v12m6-12v12" />
                    <svg className="go" width="19" height="19" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="m8 5 11 7-11 7Z" fill="currentColor" />
                    </svg>
                  </button>
                </div>
                <span className="sr" role="status" id="slideStatus"></span>
              </div>
            </div>
          </section>

          <section id="inside" className="band">
            <div className="wrap">
              <div className="introRow">
                <h2>Inside Ology</h2>
                <div role="tablist" aria-label="Explore the product">
                  {VIEWS.map((v, i) => (
                    <button
                      key={v.name}
                      id={`tab${i}`}
                      type="button"
                      role="tab"
                      tabIndex={i === 0 ? 0 : -1}
                      aria-controls={`panel${i}`}
                      aria-selected={i === 0}
                      aria-label={v.name}
                    >
                      {v.icon}
                      <span>{v.name}</span>
                      <span className="compact">{v.compact}</span>
                    </button>
                  ))}
                </div>
              </div>
              {VIEWS.map((v, i) => (
                <div key={v.name} className="panel" role="tabpanel" id={`panel${i}`} aria-labelledby={`tab${i}`} data-view={v.name} data-off={i !== 0 ? "" : undefined}>
                  <div className="explain">
                    <h3>{v.title}</h3>
                    <p>{v.body}</p>
                    <button className="line enlarge" type="button" data-zoom={i} aria-haspopup="dialog">
                      <Icon d={ENLARGE} />
                      Enlarge screen
                    </button>
                    <small>Demo account · Sample data</small>
                  </div>
                  <button className="capture" type="button" aria-label={`Enlarge ${v.name} preview`} aria-haspopup="dialog" data-zoom={i}>
                    <span className={`screen-set view${i}`}>
                      {v.shots.map((s) => (
                        <Screen key={s.src} shot={s} paired={v.shots.length > 1} />
                      ))}
                    </span>
                  </button>
                </div>
              ))}
            </div>
          </section>

          <section id="library" className="band">
            <div className="wrap">
              <div className="library-head">
                <div>
                  <h2>Investor library</h2>
                  <p>Choose a portrait to explore that investor’s archetype.</p>
                </div>
                <div className="deskJoin">
                  <JoinCta location="library">Join to see the full library</JoinCta>
                </div>
              </div>
              <div className="portraits">
                {INVESTORS.map((p, i) => (
                  <button key={p.slug} className="profile" type="button" data-person={i} aria-haspopup="dialog">
                    <span className="photo">
                      <Image
                        src={`/v2/people/${p.slug}.jpg`}
                        width={512}
                        height={512}
                        alt=""
                        sizes="(max-width: 790px) 46vw, 22vw"
                        loading="lazy"
                      />
                    </span>
                    <span className="personName">
                      {p.name} <Icon size={19} d={OPEN} />
                    </span>
                    <span className="personType">{p.archetype}</span>
                  </button>
                ))}
              </div>
              <div className="mobileJoin">
                <JoinCta location="library">Join to see the full library</JoinCta>
              </div>
              <div className="byline">
                <small>Ology’s interpretations of public birth data. No endorsement implied.</small>
                <button id="creditsButton" type="button" aria-haspopup="dialog">
                  Photo credits
                </button>
              </div>
            </div>
          </section>

          <section className="feature band">
            <div className="wrap">
              <div>
                <p className="label">Ology guide</p>
                <h2>
                  Financial astrology
                  <br />
                  for traders
                </h2>
                <p>Read one trader’s chart through all five Trade DNA dimensions, then see what researchers studied about the Moon and markets.</p>
                <Link className="line" href="/financial-astrology">
                  Read the guide <Icon d={ARROW_RIGHT} />
                </Link>
              </div>
              <div className="moons" aria-hidden="true">
                {[0, 1, 2, 3, 4, 5, 6].map((n) => (
                  <span key={n}>
                    {/* eslint-disable-next-line @next/next/no-img-element -- an 11 KB drawing, already its shown size */}
                    <img src="/v2/sky/moon.webp" width={175} height={175} alt="" loading="lazy" decoding="async" />
                  </span>
                ))}
              </div>
            </div>
          </section>

          <section id="faq" className="band wrap">
            <h2>Questions</h2>
            <div>
              {faqsList.map((f) => {
                const at = f.link ? f.answer.indexOf(f.link.text) : -1;
                return (
                  <details key={f.id}>
                    <summary>
                      {f.question}
                      <span className="plus" aria-hidden="true"></span>
                    </summary>
                    <p>
                      {f.link && at >= 0 ? (
                        <>
                          {f.answer.slice(0, at)}
                          <Link href={f.link.href} prefetch={false}>
                            {f.link.text}
                          </Link>
                          {f.answer.slice(at + f.link.text.length)}
                        </>
                      ) : (
                        f.answer
                      )}
                    </p>
                  </details>
                );
              })}
            </div>
          </section>

          <section id="close" className="ink band">
            <div className="wrap">
              <h2>Your own reading</h2>
              <p>Start with your birth date and birthplace. Add the time if you know it.</p>
              <JoinCta location="close" />
              <small>Free beta · United States · Ages 18+</small>
            </div>
          </section>
        </main>

        <footer className="ink">
          <div className="wrap">
            <div>
              <Link href="/" aria-label="Ology home" prefetch={false}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={WORDMARK} alt="Ology" width={120} height={50} loading="lazy" />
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
            <small>Ology Intelligence, Inc. is not an investment adviser, and nothing in Ology is financial advice.</small>
          </div>
        </footer>
      </div>

      {/* ---------- what the buttons above open. All of it is on the page from the start. */}
      <dialog id="archetypes" aria-labelledby="typesTitle">
        <button className="x" type="button" aria-label="Close"></button>
        <h2 id="typesTitle">Trader archetypes</h2>
        <p>Choose from {ARCHETYPES.length} example readings.</p>
        <div className="alltypes">
          {ARCHETYPES.map((a, i) => (
            <button key={a.slug} className="pick" type="button" aria-pressed={i === 0} data-index={i}>
              {/* eslint-disable-next-line @next/next/no-img-element -- a 5 KB texture, fetched only when the list opens */}
              <img src={`/v2/archetypes/${a.slug}.webp`} alt="" width={42} height={42} loading="lazy" decoding="async" />
              <span>{a.name}</span>
              <Icon d={CHEVRON_RIGHT} />
            </button>
          ))}
        </div>
        <div className="typesEnd">
          <JoinCta location="archetypes" />
        </div>
      </dialog>

      <dialog id="reading" aria-label={`Sample archetype, ${first.name}`}>
        <button className="x" type="button" aria-label="Close"></button>
        <p className="label">Sample archetype</p>
        {ARCHETYPES.map((a, i) => (
          <article key={a.slug} data-reading={i} data-off={i !== 0 ? "" : undefined}>
            <h2>{a.name}</h2>
            <p className="tagline">{a.tagline}</p>
            <p className="readSummary">{a.summary}</p>
            <h3>Shadow behavior</h3>
            <p className="readShadow">{a.shadow}</p>
          </article>
        ))}
        <div className="act">
          <JoinCta location="reading" />
          <button className="line" type="button" data-browse>
            Browse archetypes
          </button>
        </div>
      </dialog>

      <dialog id="person" aria-label={`Investor example, ${INVESTORS[0].name}`}>
        <button className="x" type="button" aria-label="Close"></button>
        {INVESTORS.map((p, i) => {
          const a = ARCHETYPES.find((x) => x.name === p.archetype)!;
          return (
            <article key={p.slug} data-person-panel={i} data-name={p.name} data-color={a.color} data-off={i !== 0 ? "" : undefined}>
              <div className="profile-top">
                <Image src={`/v2/people/${p.slug}.jpg`} width={88} height={88} alt="" sizes="88px" loading="lazy" />
                <div>
                  <h2>{p.name}</h2>
                  <p>{p.company}</p>
                </div>
              </div>
              <div className="person-body">
                <p className="label">Trader archetype</p>
                <h3>{p.archetype}</h3>
                <p className="pTag">{a.tagline}</p>
                <p className="pBody">{p.body}</p>
                <p className="pShadow">{p.shadow}</p>
              </div>
            </article>
          );
        })}
        <div className="profile-cta">
          <JoinCta location="investor">Join to see the full library</JoinCta>
        </div>
        <small>Inside the beta, open Library in the menu, then Investor Profiles.</small>
        <small>Ology’s interpretation of public birth data. No endorsement implied.</small>
        <div className="profile-steps">
          <button id="backPerson" type="button">
            <Icon d={CHEVRON_LEFT} /> Previous
          </button>
          <span id="count">1 of {INVESTORS.length}</span>
          <button id="nextPerson" type="button">
            Next <Icon d={CHEVRON_RIGHT} />
          </button>
        </div>
      </dialog>

      <dialog id="credits" aria-labelledby="photoTitle">
        <button className="x" type="button" aria-label="Close"></button>
        <h2 id="photoTitle">Photo credits</h2>
        <ul>
          {INVESTORS.map((p) => (
            <li key={p.slug}>
              <b>{p.name}</b>
              <a target="_blank" rel="noopener" href={p.photo.source}>
                {p.photo.credit}
              </a>{" "}
              ·{" "}
              {p.photo.licenseUrl ? (
                <a target="_blank" rel="noopener" href={p.photo.licenseUrl}>
                  {p.photo.license}
                </a>
              ) : (
                p.photo.license
              )}
              . {p.photo.edits}
            </li>
          ))}
        </ul>
        <p>Portraits appear in monochrome with a responsive crop. The licenses linked above apply to the individual portraits, including the changes shown here.</p>
      </dialog>

      <dialog id="zoom" aria-labelledby="zTitle">
        <div className="zoomTools">
          <h2 id="zTitle">Inside Ology</h2>
          <button id="magnify" type="button" aria-pressed="false">
            Zoom in
          </button>
          <button className="x" type="button" aria-label="Close"></button>
        </div>
        <div className="pan" role="region" aria-label="Scrollable product preview" tabIndex={0}></div>
        <small>Ology · Demo account · Sample data</small>
      </dialog>

      {/* With scripts off the tabs cannot turn, so every view and every reading is laid open.
          data-off, in place of the hidden attribute, is what lets this style win. */}
      <noscript>
        <style>{`.o2 .panel[data-off][data-off]{display:grid}.o2 .auto-toggle,.o2 .controls,.o2 .enlarge,.o2 .read{display:none!important}.o2 dialog#reading{display:block;position:static;margin:0 auto 4rem;max-height:none}.o2 dialog#reading article[data-off][data-off]{display:block;margin-top:2.5rem}.o2 dialog#reading .x,.o2 dialog#reading [data-browse]{display:none}`}</style>
      </noscript>
    </div>
  );
}
