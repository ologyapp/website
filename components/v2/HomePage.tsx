// OLG-555. The home page of the consolidated public site, carried from the
// Figma final website page (Dec 18, 2026) into the site's own framework.
//
// Everything a visitor or a crawler reads is written here on the server, all
// fifteen archetype readings, the five product views, the illustrative
// exchange, the three investor readings and the six questions. The script
// (components/v2/Enhance.tsx) only adds movement and opens what is already on
// the page. Headings are type, Recoleta and Satoshi, never outlines.

import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { ARCHETYPES } from "@/lib/archetypes";
import { INVESTORS, type Investor } from "@/lib/investors";
import { faqsList } from "@/lib/faqs";
import { SIGNIN_URL } from "@/lib/site";
import { BODIES, WHEEL_BODIES } from "@/lib/wheelBodies";
import { STARS_SVG, WHEEL_SVG } from "./art";
import JoinCta from "./JoinCta";
import { Invite, Question, SiteFooter, Wordmark } from "./parts";
import { ARROW_RIGHT, CHEVRON_LEFT, CHEVRON_RIGHT, CLOSE, DailyIcon, EXPAND, Icon, JournalIcon, OPEN, ObservatoryIcon, OiMark, TradeDnaIcon, WeekIcon } from "./icons";

const PRODUCT = "/v2/product";

// Inside Ology. One picture per view per layout, each taken from the live beta
// (beta.ologyapp.com) in the Jordan demonstration account, with nothing redrawn,
// so the type in it is the app's own.
// The wide five were taken on Dec 18, 2026 at the app's desktop layout, 1440
// wide with the side menu open, and follow the compositions on the Figma final
// page. The Observatory is the whole window. Trade DNA and Days like today are
// one full-width card each. Weekly climate and the Journal are the app's own
// row of two cards. Every one is shown at the full width of the column, which
// is also the width of the row of tabs.
// The phone five are the Dec 17 crops at the app's phone layout.
// `css` is the picture's width in the app. The wide five sit in their own
// folder so no cache can hand back an older picture under the same address.
// These ten files are the only product pictures in public/. The enlarged view
// shows the same file and nothing more.
type Crop = { src: string; w: number; h: number; css: number; window?: boolean };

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
    body: "Read your daily insight alongside your watchlist. Compare how the day feels to you with what’s happening in the market.",
    phoneBody: "Start with the day’s reading for your chart.",
    alt: "The Observatory in the Ology app. Today’s reading and quote, with the watchlist, Clarity Index and market mood beneath.",
    desktop: { src: `${PRODUCT}/wide/observatory.png`, w: 2832, h: 1650, css: 1416, window: true },
    phone: { src: `${PRODUCT}/phone/observatory.png`, w: 916, h: 1174, css: 458 },
  },
  {
    name: "Trade DNA",
    compact: "DNA",
    icon: <TradeDnaIcon />,
    title: "Under pressure",
    body: "Two traders can share an archetype and handle pressure very differently. Trade DNA goes into the details of your own reading.",
    phoneBody: "See how you approach risk, pressure and conviction.",
    alt: "A trader’s five Trade DNA dimensions, Risk, Pressure, Conviction, Discipline and Horizon.",
    desktop: { src: `${PRODUCT}/wide/trade-dna.png`, w: 1533, h: 784, css: 1057 },
    phone: { src: `${PRODUCT}/phone/trade-dna.png`, w: 864, h: 1390, css: 457 },
  },
  {
    name: "Weekly climate",
    compact: "Week",
    icon: <WeekIcon />,
    title: "The week ahead",
    body: "Look through the week’s planetary events. Open a day to see the times and which parts of your Trade DNA come up.",
    phoneBody: "See the timing windows for the week ahead.",
    alt: "Weekly climate, seven days of planetary events, beside the hours of the selected day.",
    desktop: { src: `${PRODUCT}/wide/weekly-climate.png`, w: 2117, h: 932, css: 1058 },
    phone: { src: `${PRODUCT}/phone/weekly-climate.png`, w: 916, h: 866, css: 458 },
  },
  {
    name: "Daily Insight",
    compact: "Daily",
    icon: <DailyIcon />,
    title: "Days like today",
    body: "Look back at days with similar conditions. See what the market did and what you recorded in your journal at the time.",
    phoneBody: "Read today’s conditions alongside your trading tendencies.",
    alt: "Days like today in Daily Insight, with what the sky did and what the market did.",
    desktop: { src: `${PRODUCT}/wide/daily-insight.png`, w: 1494, h: 804, css: 1060 },
    phone: { src: `${PRODUCT}/phone/daily-insight.png`, w: 916, h: 1664, css: 458 },
  },
  {
    name: "Journal",
    compact: "Journal",
    icon: <JournalIcon />,
    title: "The days you stayed out count, too.",
    body: "Record what you decided, how you felt and whether you followed your plan. You can log a day even when you didn’t trade.",
    phoneBody: "Record what you did, how you felt and whether you followed your plan.",
    alt: "Today’s journal entry, with choices for the decision, the plan and how it felt, beside a count of entries so far.",
    desktop: { src: `${PRODUCT}/wide/journal.png`, w: 2118, h: 718, css: 1059 },
    phone: { src: `${PRODUCT}/phone/journal.png`, w: 916, h: 842, css: 458 },
  },
];

// The frame every desktop crop sits in, the size the design gives it.
// The picture at the width it is shown. Phones get the app's phone layout,
// wider screens its desktop layout. --ar and --par hold each picture's shape,
// so the space is kept before the picture arrives. --nw is the width the
// enlarged view opens at, the app's own size where the window allows.
function ProductCrop({ view, first }: { view: View; first: boolean }) {
  const d = view.desktop;
  const m = view.phone;
  const wide = "(max-width: 1239px) min(92vw, 776px), min(53vw, 1013px)";
  const narrow = `min(92vw, ${m.css}px)`;
  const { props } = getImageProps({ src: d.src, width: d.w, height: d.h, alt: view.alt, sizes: wide, quality: 90, loading: first ? "eager" : "lazy" });
  const phone = getImageProps({ src: m.src, width: m.w, height: m.h, alt: "", sizes: narrow, quality: 90 }).props.srcSet;
  return (
    <picture
      data-window={d.window ? "" : undefined}
      style={
        {
          "--ar": (d.w / d.h).toFixed(4),
          "--par": (m.w / m.h).toFixed(4),
          "--pw": `${m.css}px`,
          "--nw": `${Math.min(d.css, 1082)}px`,
          "--zw": `${Math.round(Math.min(d.css, 1082) * 1.4)}px`,
          "--pzw": `${Math.round(m.css * 1.35)}px`,
        } as React.CSSProperties
      }
    >
      <source media="(max-width: 859px)" srcSet={phone} sizes={narrow} width={m.w} height={m.h} />
      {/* The props come from next/image, alt included. */}
      <img {...props} alt={view.alt} />
    </picture>
  );
}

// A library portrait. One square file serves the tile and the circle in the
// opened profile. The file is the library's own and is never recut. The frame
// (lib/investors.ts) places it, so every face sits on one eye line at one size.
function Portrait({ p, at }: { p: Investor; at: "grid" | "profile" }) {
  return (
    <Image
      src={`/v2/library/${p.slug}.jpg`}
      width={p.photo.size}
      height={p.photo.size}
      alt=""
      sizes={at === "grid" ? "(max-width: 859px) 260px, 640px" : "160px"}
      loading="lazy"
    />
  );
}

const frame = (p: Investor) => ({ "--z": p.photo.frame.zoom, "--fx": p.photo.frame.x, "--fy": p.photo.frame.y }) as React.CSSProperties;

// A planet beside a line of sky in the Ology Intelligence panel. The app's own planet art.
function Planet({ name }: { name: "mercury" | "mars" }) {
  // eslint-disable-next-line @next/next/no-img-element -- a 10 KB drawing shown at 18 px
  return <img src={`/v2/sky/${name}.webp`} width={18} height={18} alt="" loading="lazy" decoding="async" />;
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

const NAV = [
  { href: "#inside", label: "Inside Ology" },
  { href: "/archetypes", label: "Archetypes" },
  { href: "#library", label: "Investor profiles" },
  { href: "/financial-astrology", label: "Financial astrology" },
  { href: "#faq", label: "FAQ" },
];

function NavLink({ href, label, children }: { href: string; label: string; children?: React.ReactNode }) {
  return href.startsWith("#") ? (
    <a href={href}>
      {label}
      {children}
    </a>
  ) : (
    <Link href={href}>
      {label}
      {children}
    </Link>
  );
}

export default function HomePage() {
  const first = ARCHETYPES[0];
  return (
    <div className="o2">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div id="home">
        <header className="top">
          <div className="wrap bar">
            <Link className="logo" href="/" aria-label="Ology home" prefetch={false}>
              <Wordmark w={118} h={49} />
            </Link>
            <nav aria-label="Main" className="links">
              {NAV.map((n) => (
                <NavLink key={n.href} {...n} />
              ))}
            </nav>
            <a className="glass small sign-in" href={SIGNIN_URL}>
              Sign in
            </a>
            <button className="menu-button" type="button" aria-haspopup="dialog" aria-controls="menu" aria-label="Menu" data-open-menu>
              <i></i>
              <i></i>
              <i></i>
            </button>
          </div>
        </header>

        <main id="main">
          {/* The archetype in view colours the whole opening: the glow behind the wheel, the wheel's metal, its tagline. */}
          <section
            className="hero"
            aria-label="Your trader archetype"
            style={{ "--tone": first.color, "--tone-line": first.line ?? first.color } as React.CSSProperties}
          >
            {/* The app's own field of stars, behind the whole opening. Christina's Figma, Dec 22. */}
            <div className="starfield" aria-hidden="true" dangerouslySetInnerHTML={{ __html: STARS_SVG }} />
            <div className="wrap opening">
              <div className="intro">
                <p className="eyebrow">Financial astrology for traders</p>
                <h1>
                  You chart the market. <span>Now chart yourself.</span>
                </h1>
                <p className="lead">Ology connects your birth chart, market conditions and trading journal to reveal how you make decisions under pressure.</p>
                <div className="act">
                  <JoinCta location="hero" className="glass" />
                  <a className="text-link" href="#inside">
                    See inside Ology
                  </a>
                </div>
              </div>

              <div
                className="specimen"
                role="region"
                aria-roledescription="carousel"
                aria-label="Trader archetypes"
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
                  {/* OLG-572. The bodies circle the wheel slowly, and the ones in view are those the archetype's own
                      chapter names (lib/wheelBodies.ts). Each keeps its place on the ring and stays upright as it goes. */}
                  <svg className="orbit" viewBox="-316 -316 632 632" aria-hidden="true">
                    <g className="lap">
                      {BODIES.map((b) => (
                        <g key={b.name} className={WHEEL_BODIES[first.slug].includes(b.name) ? "body on" : "body"} data-body={b.name} transform={`rotate(${b.at})`}>
                          <g transform="translate(0 -287)">
                            <g className="unspin">
                              <image
                                className={`body-${b.name}`}
                                href={`/v2/sky/${b.name}.webp`}
                                x={-b.w / 2}
                                y={-b.h / 2}
                                width={b.w}
                                height={b.h}
                                style={{ "--at": `${b.at}deg` } as React.CSSProperties}
                              />
                            </g>
                          </g>
                        </g>
                      ))}
                    </g>
                  </svg>
                  {/* The centre opens the list of all fifteen. Christina's Figma, Dec 22: the link reads Browse archetypes. */}
                  <button
                    className="centerpiece"
                    type="button"
                    data-browse
                    aria-label={`Browse archetypes. Showing ${first.name}. ${first.tagline}`}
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
                          data-bodies={WHEEL_BODIES[a.slug].join(" ")}
                        >
                          <b>{br(a.name)}</b>
                          <em>{a.tagline}</em>
                        </span>
                      ))}
                    </span>
                    <span className="read">Browse archetypes</span>
                  </button>
                  {/* The wheel moves by itself, so it can be stopped (WCAG 2.2.2). Christina took the visible button
                      out on Dec 22. This one stays out of sight until the keyboard reaches it. Hidden until the script
                      that moves the wheel runs. */}
                  <button className="car-pause" type="button" data-state="playing" hidden>
                    Pause the motion
                  </button>
                </div>
                <span className="sr" role="status" id="slideStatus"></span>
              </div>
            </div>
          </section>

          <section id="inside" aria-labelledby="insideTitle">
            <div className="wrap">
              <div className="inside-head cols">
                <h2 id="insideTitle">Inside Ology</h2>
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
                      <span className="full">{v.name}</span>
                      <span className="compact">{v.compact}</span>
                    </button>
                  ))}
                </div>
              </div>
              {VIEWS.map((v, i) => (
                <div key={v.name} className="panel cols" role="tabpanel" id={`panel${i}`} aria-labelledby={`tab${i}`} data-view={v.name} data-off={i !== 0 ? "" : undefined}>
                  <div className="explain">
                    <h3>{v.title}</h3>
                    <p className="wide-copy">{v.body}</p>
                    <p className="phone-copy">{v.phoneBody}</p>
                    <button className="enlarge" type="button" data-zoom={i} aria-haspopup="dialog">
                      <Icon d={EXPAND} size={21} />
                      <span className="wide-copy">Enlarge screen</span>
                      <span className="phone-copy">Enlarge preview</span>
                    </button>
                  </div>
                  <button className="product-view" type="button" aria-label={`Enlarge the ${v.name} preview`} aria-haspopup="dialog" data-zoom={i}>
                    <ProductCrop view={v} first={i === 0} />
                  </button>
                </div>
              ))}
            </div>
          </section>

          <section id="intelligence" aria-labelledby="oiTitle">
            <div className="wrap halves">
              <div className="oi-copy">
                <p className="eyebrow">Ology Intelligence</p>
                <h2 id="oiTitle">A closer look at your exceptions.</h2>
                <p>Ask Ology about a decision. It can point you back to the words you used at the time.</p>
              </div>

              {/* A conversation drawn for the page and set the way the app sets a reply. It is no screen of the
                  product, takes no input, collects nothing and is no live chat. The two journal entries are the
                  ones in the brief. The sky is the real sky of those days, from Ology's 2026 events record
                  (Mercury retrograde Oct 24 to Nov 13, Mercury square Mars on Oct 30). The placement is the one
                  the Trade DNA view on this page shows, in the app's own words. */}
              <figure className="oi-card" aria-label="An illustrative conversation with Ology Intelligence">
                <figcaption>
                  <OiMark />
                  Ology Intelligence
                </figcaption>
                <p className="oi-ask">
                  <span className="sr">A member asks. </span>Why did I break my plan both times?
                </p>
                <div className="oi-answer">
                  <p className="oi-lead">
                    <span className="sr">Ology Intelligence answers. </span>Both entries mention feeling rushed.
                  </p>
                  <p className="oi-label">From your journal</p>
                  <ol className="oi-sources">
                    <li>
                      <time dateTime="2026-10-30">Oct 30</time>
                      <span>Eager to get in</span>
                      <b>
                        <Planet name="mercury" />
                        <Planet name="mars" />
                        Mercury square Mars
                      </b>
                    </li>
                    <li>
                      <time dateTime="2026-11-05">Nov 05</time>
                      <span>Trying to recover a loss</span>
                      <b>
                        <Planet name="mercury" />
                        Mercury retrograde
                      </b>
                    </li>
                  </ol>
                  <p className="oi-label">Your chart and the sky</p>
                  <p className="oi-says">
                    Both were written inside the same <em>Mercury retrograde</em>, Oct 24 to Nov 13. Your <em>Sun in Virgo</em> builds conviction on process, and both times you stepped outside it.
                  </p>
                </div>
                <div className="oi-composer" aria-hidden="true">
                  {/* The app's own prompt, and a short one for a narrow panel. The panel's width picks one, so neither is ever cut. */}
                  <span className="ask-m">Ask about today’s sky or your chart</span>
                  <span className="ask-s">Ask about your chart</span>
                  <i>
                    <Icon d="M12 19V5M5.5 11.5 12 5l6.5 6.5" size={18} />
                  </i>
                </div>
              </figure>
            </div>
          </section>

          <section id="library" aria-labelledby="libraryTitle">
            <div className="wrap">
              <div className="library-grid cols">
                <div className="library-copy">
                  <h2 id="libraryTitle">Investor profiles</h2>
                  <p>Choose a portrait to see the investor’s archetype.</p>
                  <JoinCta location="library" className="glass">
                    Join to see the full library
                  </JoinCta>
                </div>
                <div className="portraits">
                  {INVESTORS.map((p, i) => (
                    <button key={p.slug} className="profile" type="button" data-person={i} aria-haspopup="dialog">
                      <span className="photo" style={frame(p)}>
                        <Portrait p={p} at="grid" />
                      </span>
                      <span className="who">
                        <span className="personName">
                          {p.name} <Icon size={17} d={OPEN} />
                        </span>
                        <span className="personType">{p.archetype}</span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>
              <div className="byline">
                <small>Ology’s interpretations of public birth data. No endorsement implied.</small>
                <button id="creditsButton" type="button" aria-haspopup="dialog">
                  Photo credits
                </button>
              </div>
            </div>
          </section>

          <section className="teaser" aria-labelledby="teaserTitle">
            <div className="wrap halves">
              <div className="teaser-copy">
                <p className="eyebrow dim">Ology guide</p>
                <h2 id="teaserTitle">Financial astrology for traders</h2>
                <p>Read one trader’s chart through all five Trade DNA dimensions, then see what researchers studied about the Moon and markets.</p>
                <Link className="arrow-link" href="/financial-astrology">
                  Read the guide <Icon d={ARROW_RIGHT} size={21} />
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

          <section id="faq" aria-labelledby="faqTitle">
            <div className="wrap faq-grid cols">
              <h2 id="faqTitle">Questions</h2>
              <div className="qs">
                {faqsList.map((f) => {
                  const at = f.link ? f.answer.indexOf(f.link.text) : -1;
                  return (
                    <Question key={f.id} question={f.question}>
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
                    </Question>
                  );
                })}
              </div>
            </div>
          </section>

          <Invite title="Your own reading" body="Start with your birth date and birthplace. Add the time if you know it." location="close" />
        </main>

        <SiteFooter />
      </div>

      {/* ---------- what the buttons above open. All of it is on the page from the start. */}
      <dialog id="menu" className="sheet" aria-label="Menu">
        <button className="x" type="button" aria-label="Close menu">
          <Icon d={CLOSE} size={20} />
        </button>
        <Wordmark lazy />
        <nav aria-label="Menu">
          {NAV.map((n) => (
            <NavLink key={n.href} {...n}>
              <Icon d={CHEVRON_RIGHT} size={18} />
            </NavLink>
          ))}
        </nav>
        <div className="menu-end">
          <JoinCta location="menu" className="glass" />
          <a href={SIGNIN_URL}>Sign in</a>
        </div>
      </dialog>

      <dialog id="chooser" aria-labelledby="typesTitle">
        <button className="x" type="button" aria-label="Close">
          <Icon d={CLOSE} size={20} />
        </button>
        <h2 id="typesTitle">Trader archetypes</h2>
        <p>Choose from {ARCHETYPES.length} example readings.</p>
        <div className="alltypes">
          {ARCHETYPES.map((a, i) => (
            <button key={a.slug} className="pick" type="button" aria-pressed={i === 0} data-index={i}>
              {/* eslint-disable-next-line @next/next/no-img-element -- a 5 KB texture, fetched only when the list opens */}
              <img src={`/v2/archetypes/${a.slug}.webp`} alt="" width={40} height={40} loading="lazy" decoding="async" />
              <span>{a.name}</span>
              <Icon d={CHEVRON_RIGHT} size={16} />
            </button>
          ))}
        </div>
        <div className="dialog-end">
          <JoinCta location="archetypes" className="glass" />
        </div>
      </dialog>

      <dialog id="reading" aria-label={`${first.name} reading`} style={{ "--tone": first.color } as React.CSSProperties}>
        <button className="x" type="button" aria-label="Close">
          <Icon d={CLOSE} size={20} />
        </button>
        <p className="eyebrow light">Trader archetype</p>
        {ARCHETYPES.map((a, i) => (
          <article key={a.slug} data-reading={i} data-off={i !== 0 ? "" : undefined}>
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
          <button className="quiet-link" type="button" data-browse>
            Browse archetypes
          </button>
        </div>
      </dialog>

      <dialog id="person" aria-label={`Investor reading, ${INVESTORS[0].name}`}>
        <button className="x" type="button" aria-label="Close">
          <Icon d={CLOSE} size={20} />
        </button>
        {INVESTORS.map((p, i) => {
          const a = ARCHETYPES.find((x) => x.name === p.archetype)!;
          return (
            <article key={p.slug} data-person-panel={i} data-name={p.name} data-color={a.color} data-off={i !== 0 ? "" : undefined}>
              <div className="profile-top">
                <span className="profile-photo" style={frame(p)}>
                  <Portrait p={p} at="profile" />
                </span>
                <div>
                  <h2>{p.name}</h2>
                  <p>{p.company}</p>
                </div>
              </div>
              <div className="person-body">
                <p className="eyebrow dim">Trader archetype</p>
                <h3>{p.archetype}</h3>
                <p className="pTag">{a.tagline}</p>
                <p className="pBody">{p.body}</p>
                <p className="pShadow">{p.shadow}</p>
              </div>
            </article>
          );
        })}
        <div className="profile-cta">
          <JoinCta location="investor" className="glass">
            Join to see the full library
          </JoinCta>
          <small>Ology’s interpretation of public birth data. No endorsement implied.</small>
        </div>
        <div className="profile-steps">
          <button id="backPerson" type="button">
            <Icon d={CHEVRON_LEFT} size={20} /> Previous
          </button>
          <span id="count" aria-live="polite">
            1 / {INVESTORS.length}
          </span>
          <button id="nextPerson" type="button">
            Next <Icon d={CHEVRON_RIGHT} size={20} />
          </button>
        </div>
      </dialog>

      <dialog id="credits" aria-labelledby="photoTitle">
        <button className="x" type="button" aria-label="Close">
          <Icon d={CLOSE} size={20} />
        </button>
        <h2 id="photoTitle">Photo credits</h2>
        <ul>
          {INVESTORS.map((p) => (
            <li key={p.slug}>
              <a className="credit-name" target="_blank" rel="noopener" href={p.photo.source}>
                {p.name}
              </a>
              <span>
                {p.photo.credit}
                <i aria-hidden="true">·</i>
                {p.photo.licenseUrl ? (
                  <a target="_blank" rel="noopener" href={p.photo.licenseUrl}>
                    {p.photo.license}
                  </a>
                ) : (
                  p.photo.license
                )}
                <i aria-hidden="true">·</i>
                {p.photo.edits}
              </span>
            </li>
          ))}
        </ul>
        <p>Portraits from the Ology investor library. The profiles are Ology’s interpretations of public birth data.</p>
      </dialog>

      {/* The same crop, larger. The caption says whose account it is. */}
      <dialog id="zoom" aria-labelledby="zTitle">
        <div className="zoomTools">
          <h2 id="zTitle">Inside Ology</h2>
          <button id="zoomSize" type="button" aria-pressed="false">
            Zoom in
          </button>
          <button className="x" type="button" aria-label="Close">
            <Icon d={CLOSE} size={20} />
          </button>
        </div>
        <div className="preview-area" role="region" aria-label="Product preview" tabIndex={0}></div>
      </dialog>

      {/* With scripts off the tabs cannot turn, so every view and every reading is laid open.
          data-off, in place of the hidden attribute, is what lets this style win. */}
      <noscript>
        <style>{`.o2 .panel[data-off][data-off]{display:grid!important;margin-top:56px}.o2 .controls,.o2 .enlarge,.o2 .read,.o2 .menu-button,.o2 #inside [role=tablist],.o2 #creditsButton{display:none!important}.o2 .product-view{cursor:default}.o2 .top .links{display:flex!important;flex-wrap:wrap}.o2 dialog#reading{display:block;position:static;margin:0 auto 4rem;max-height:none}.o2 dialog#reading article[data-off][data-off]{display:block!important;margin-top:2.5rem}.o2 dialog#reading .x,.o2 dialog#reading [data-browse]{display:none}`}</style>
      </noscript>
    </div>
  );
}
