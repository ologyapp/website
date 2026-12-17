// OLG-545. The v2 home page, carried from the approved interactive design
// (Ology_Website_v2.html, Dec 17) into the site's own framework.
//
// Everything a visitor or a crawler reads is written here on the server,
// all fifteen archetype readings, the five product views, the four investor
// readings and the six questions. The script (components/v2/Enhance.tsx)
// only adds movement and opens what is already on the page.

import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { ARCHETYPES } from "@/lib/archetypes";
import { INVESTORS, type Investor } from "@/lib/investors";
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
const PRODUCT = "/v2/product";

// Inside Ology. One crop per view per layout, each taken from the live beta
// (beta.ologyapp.com) in the Jordan demonstration account on Dec 17, 2026,
// at the app's real desktop and phone layouts. Each file is one whole card
// with its own edge and nothing redrawn. `css` is the card's width in the
// app, so the page never shows it larger than the app does. These ten files
// are the only product pictures in public/. The enlarged view shows the
// same file and nothing more. Sources are listed in the build record.
type Crop = { src: string; w: number; h: number; css: number };

type View = {
  name: string;
  compact: string;
  icon: React.ReactNode;
  title: string;
  body: string;
  phoneBody: string;
  alt: string;
  desktop: Crop;
  phone: Crop;
};

const VIEWS: View[] = [
  {
    name: "Observatory",
    compact: "Overview",
    icon: <ObservatoryIcon />,
    title: "A day in the Observatory",
    body: "Start with the day’s reading for your chart. The row beneath it shows which of your five Trade DNA dimensions are heightened today.",
    phoneBody: "Start with the day’s reading for your chart.",
    alt: "Today’s reading in the Observatory, with five Trade DNA markers beneath it.",
    desktop: { src: `${PRODUCT}/observatory-desktop.png`, w: 1342, h: 808, css: 671 },
    phone: { src: `${PRODUCT}/observatory-phone.png`, w: 916, h: 1174, css: 458 },
  },
  {
    name: "Trade DNA",
    compact: "DNA",
    icon: <TradeDnaIcon />,
    title: "Under pressure",
    body: "Two traders can share an archetype and handle pressure very differently. Trade DNA goes into the details of your own reading.",
    phoneBody: "Explore how you handle risk, pressure and conviction.",
    alt: "A trader’s five Trade DNA dimensions, Risk, Pressure, Conviction, Discipline and Horizon.",
    desktop: { src: `${PRODUCT}/trade-dna-desktop.png`, w: 2116, h: 1082, css: 1058 },
    phone: { src: `${PRODUCT}/trade-dna-phone.png`, w: 864, h: 1390, css: 457 },
  },
  {
    name: "Weekly climate",
    compact: "Week",
    icon: <WeekIcon />,
    title: "The week ahead",
    body: "Look through the week’s planetary events. Open a day to see the times and which parts of your Trade DNA come up.",
    phoneBody: "See the week’s planetary events, day by day.",
    alt: "A week of planetary events in Weekly climate.",
    desktop: { src: `${PRODUCT}/weekly-climate-desktop.png`, w: 1342, h: 932, css: 671 },
    phone: { src: `${PRODUCT}/weekly-climate-phone.png`, w: 916, h: 866, css: 458 },
  },
  {
    name: "Daily Insight",
    compact: "Daily",
    icon: <DailyIcon />,
    title: "Days like today",
    body: "Look back at days with similar conditions. See what the sky did, what the market did and what you recorded at the time.",
    phoneBody: "See what the market did on days like today.",
    alt: "Days like today in Daily Insight, with what the sky did and what the market did.",
    desktop: { src: `${PRODUCT}/daily-insight-desktop.png`, w: 2116, h: 1136, css: 1058 },
    phone: { src: `${PRODUCT}/daily-insight-phone.png`, w: 916, h: 1664, css: 458 },
  },
  {
    name: "Journal",
    compact: "Journal",
    icon: <JournalIcon />,
    title: "The days you stayed out count, too.",
    body: "Record what you decided, how you felt and whether you followed your plan. You can log a day even when you didn’t trade.",
    phoneBody: "Record what you decided, even on days you sat out.",
    alt: "A journal entry with choices for the decision, the plan and how it felt.",
    desktop: { src: `${PRODUCT}/journal-desktop.png`, w: 1342, h: 718, css: 671 },
    phone: { src: `${PRODUCT}/journal-phone.png`, w: 916, h: 842, css: 458 },
  },
];

// The crop at the width it is shown. Phones get the app's phone layout,
// wider screens its desktop layout. --w and --pw hold each card's real width
// in the app, --ar and --par its shape. The page sets every width itself, so a
// rendition the image service sends smaller than asked can never shrink it.
function ProductCrop({ view, first }: { view: View; first: boolean }) {
  const d = view.desktop;
  const m = view.phone;
  const wide = "(max-width: 1180px) 92vw, 62vw";
  const narrow = `min(92vw, ${m.css}px)`;
  // Up to 985 px wide the page shows the app's phone layout, which fits there
  // at the app's own size. Wider, it shows the app's desktop layout.
  const { props } = getImageProps({ src: d.src, width: d.w, height: d.h, alt: view.alt, sizes: wide, quality: 90, loading: first ? "eager" : "lazy" });
  const phone = getImageProps({ src: m.src, width: m.w, height: m.h, alt: "", sizes: narrow, quality: 90 }).props.srcSet;
  return (
    <picture
      style={
        {
          "--w": `${d.css}px`,
          "--pw": `${m.css}px`,
          "--ar": (d.w / d.h).toFixed(4),
          "--par": (m.w / m.h).toFixed(4),
          "--zw": `${Math.min(Math.round(d.css * 1.5), 1180)}px`,
          "--pzw": `${Math.round(m.css * 1.35)}px`,
        } as React.CSSProperties
      }
    >
      <source media="(max-width: 985px)" srcSet={phone} sizes={narrow} width={m.w} height={m.h} />
      {/* The props come from next/image, alt included. */}
      <img {...props} alt={view.alt} />
    </picture>
  );
}

// A face framed for the tile (crop) and for the circle (round), read by the
// grid and by the opened profile. The stylesheet picks the framing for the
// shape on screen. The rendition asked for is the shape's size times its
// scale, so a face drawn closer is still sharp.
function Portrait({ p, at }: { p: Investor; at: "grid" | "profile" }) {
  const { crop, round } = p.photo;
  const sizes = at === "grid" ? `(max-width: 790px) ${Math.round(112 * round.scale)}px, ${Math.round(300 * crop.scale)}px` : `${Math.round(78 * round.scale)}px`;
  const framing = { "--fp": crop.focus, "--fo": crop.origin, "--fs": crop.scale, "--rp": round.focus, "--ro": round.origin, "--rs": round.scale } as React.CSSProperties;
  return (
    <Image
      src={`/v2/portraits/${p.slug}.jpg`}
      width={p.photo.w}
      height={p.photo.h}
      alt=""
      sizes={sizes}
      loading="lazy"
      style={framing}
    />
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
                <p className="lead">
                  <span className="wide-copy">See how you handle risk and what might make you rethink a trade you felt sure of ten minutes ago.</span>
                  <span className="phone-copy">Ology uses financial astrology to explore how you handle risk and pressure when you trade.</span>
                </p>
                <div className="act">
                  <JoinCta location="hero" />
                  <a className="line" href="#inside">
                    See inside Ology
                  </a>
                </div>
              </div>

              <div
                className="specimen"
                role="region"
                aria-roledescription="carousel"
                aria-label="Trader archetypes"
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
                    aria-label={`Open the ${first.name} reading. ${first.tagline}`}
                    aria-haspopup="dialog"
                  >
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
                    <p className="wide-copy">{v.body}</p>
                    <p className="phone-copy">{v.phoneBody}</p>
                    <button className="line enlarge" type="button" data-zoom={i} aria-haspopup="dialog">
                      <Icon d={ENLARGE} />
                      Enlarge preview
                    </button>
                  </div>
                  <button className="product-view" type="button" aria-label={`Enlarge ${v.name} preview`} aria-haspopup="dialog" data-zoom={i}>
                    <span className="stage-box">
                      <ProductCrop view={v} first={i === 0} />
                    </span>
                    <span className="open-shot">
                      <Icon d={ENLARGE} />
                      Enlarge preview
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
                  <p>
                    <span className="wide-copy">Choose a portrait to explore that investor’s archetype.</span>
                    <span className="phone-copy">Choose a portrait to see the investor’s archetype.</span>
                  </p>
                </div>
                <div className="deskJoin">
                  <JoinCta location="library">Join to see the full library</JoinCta>
                </div>
              </div>
              <div className="portraits">
                {INVESTORS.map((p, i) => (
                  <button key={p.slug} className="profile" type="button" data-person={i} aria-haspopup="dialog">
                    <span className="photo">
                      <Portrait p={p} at="grid" />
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
                {/* Stops the wheel and the page's other movement. Hidden when the device already asks for less motion. */}
                <button type="button" className="motion-setting" aria-pressed="false">
                  Reduce motion
                </button>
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
        <p>Choose from {ARCHETYPES.length} readings.</p>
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

      <dialog id="reading" aria-label={`${first.name} reading`}>
        <button className="x" type="button" aria-label="Close"></button>
        <p className="label">Trader archetype</p>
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

      <dialog id="person" aria-label={`Investor reading, ${INVESTORS[0].name}`}>
        <button className="x" type="button" aria-label="Close"></button>
        {INVESTORS.map((p, i) => {
          const a = ARCHETYPES.find((x) => x.name === p.archetype)!;
          return (
            <article key={p.slug} data-person-panel={i} data-name={p.name} data-color={a.color} data-off={i !== 0 ? "" : undefined}>
              <div className="profile-top">
                <span className="profile-photo">
                  <Portrait p={p} at="profile" />
                </span>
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

      {/* The same crop, larger. The caption says whose account it is. */}
      <dialog id="zoom" aria-labelledby="zTitle">
        <div className="zoomTools">
          <h2 id="zTitle">Inside Ology</h2>
          <button className="x" type="button" aria-label="Close"></button>
        </div>
        <div className="preview-area" role="region" aria-label="Product preview. Press Enter to step closer." tabIndex={0}></div>
        <small>Ology · Demo account</small>
      </dialog>

      {/* With scripts off the tabs cannot turn, so every view and every reading is laid open.
          data-off, in place of the hidden attribute, is what lets this style win. */}
      <noscript>
        <style>{`.o2 .panel[data-off][data-off]{display:grid}.o2 .motion-setting,.o2 .controls,.o2 .enlarge,.o2 .open-shot,.o2 .read{display:none!important}.o2 .product-view{cursor:default}.o2 dialog#reading{display:block;position:static;margin:0 auto 4rem;max-height:none}.o2 dialog#reading article[data-off][data-off]{display:block;margin-top:2.5rem}.o2 dialog#reading .x,.o2 dialog#reading [data-browse]{display:none}`}</style>
      </noscript>
    </div>
  );
}
