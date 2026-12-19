// OLG-555 acceptance check for the consolidated public site. Run with
//   npx tsx scripts/checks/olg-555-final-website.ts
//
// Christina, Dec 18. The Figma final website page built into the site, home,
// the guide, the archetype directory and the two legal layouts. This reads the
// source. What a browser shows (type on the glyphs, spacing at nine widths,
// every control and dialog) is measured on a running build and recorded on the
// pull request. It takes the place of olg-545-website-v2.ts, which checked the
// round 2 design this one replaces.

import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import { ARCHETYPES } from "../../lib/archetypes";
import { INVESTORS, INVESTOR_POOL } from "../../lib/investors";
import { DIRECTORY, REACTIONS } from "../../lib/directory";
import { DNA_DEMO, GALLERY, GUIDE_QUESTIONS, HISTORY } from "../../lib/guide";
import { faqsList } from "../../lib/faqs";
import { FEATURED } from "../../lib/featuredInvestors";
import { PUBLIC_PAGES } from "../../lib/publicPages";
import { SOCIAL_LINKS } from "../../lib/socialLinks";
import { JOIN_LABEL, JOIN_URL, SIGNIN_URL, SITE_URL } from "../../lib/site";
import sitemap from "../../app/sitemap";
import robots from "../../app/robots";

const root = path.resolve(__dirname, "../..");
const read = (p: string) => fs.readFileSync(path.join(root, p), "utf8");
const has = (p: string) => fs.existsSync(path.join(root, p));
const bare = (s: string) => s.replace(/\{\/\*[\s\S]*?\*\/\}/g, "").replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|\s)\/\/[^\n]*/gm, "$1");

let failed = 0;
const ok = (name: string, pass: boolean, detail: unknown = "") => {
  if (!pass) failed++;
  console.log(pass ? "PASS" : "FAIL", name, pass ? "" : JSON.stringify(detail).slice(0, 400));
};

const home = bare(read("components/v2/HomePage.tsx"));
const guide = bare(read("components/v2/GuidePage.tsx"));
const dir = bare(read("components/v2/ArchetypesPage.tsx"));
const legal = bare(read("components/v2/LegalPage.tsx"));
const parts = bare(read("components/v2/parts.tsx"));
const enhance = bare(read("components/v2/enhance.ts"));
const css = read("app/v2.css");
const homePage = read("app/page.tsx");
const guidePage = read("app/financial-astrology/page.tsx");
const dirPage = read("app/archetypes/page.tsx");
const layout = read("app/layout.tsx");
const pages = home + guide + dir + legal + parts;

// ---------- the fifteen, exactly as locked in the brand system
const LOCKED: Record<string, [string, string]> = {
  "Volatility Warden": ["Calmest when the market is bleeding.", "#45A79E"],
  "Momentum Navigator": ["Knows exactly when to leave the party.", "#D97F2E"],
  "Pattern Sentinel": ["No setup, no trade. No exceptions.", "#3A72FF"],
  "Contrarian Intuit": ["Gets nervous when everyone agrees.", "#E23C9E"],
  "Rhythm Steward": ["Patience is the whole position.", "#D96438"],
  "Steady Cultivator": ["Buys it once, holds it for years.", "#F2A93C"],
  "Breakout Hunter": ["Lives for the moment it rips.", "#F03D3D"],
  "Risk Alchemist": ["Loses small on purpose, wins big by design.", "#FB6B25"],
  "Trend Tactician": ["Feels the turn before the chart does.", "#24B6F5"],
  "Position Architect": ["Never bets it all on one trade.", "#7C9BD1"],
  "Sentiment Analyst": ["Trades on everyone else's emotions.", "#2AA6B5"],
  "Timing Purist": ["Would rather miss the trade than enter it wrong.", "#2E9CD6"],
  "Calibrated Maverick": ["Crazy thesis, cold execution.", "#510011"],
  "Reserved Operator": ["Quiet for months, then all in.", "#2EE6A8"],
  "Intuitive Visionary": ["Looks wrong, until the chart catches up.", "#9957FF"],
};
ok("fifteen archetypes, no more and no fewer", ARCHETYPES.length === 15 && new Set(ARCHETYPES.map((a) => a.name)).size === 15);
const off = ARCHETYPES.filter((a) => !LOCKED[a.name] || LOCKED[a.name][0] !== a.tagline || LOCKED[a.name][1] !== a.color).map((a) => a.name);
ok("every name, tagline and accent is the locked one", off.length === 0, off);
ok("every archetype has its texture file", ARCHETYPES.every((a) => has(`public/v2/archetypes/${a.slug}.webp`)));

// ---------- the wheel
ok("the wheel starts on Volatility Warden", ARCHETYPES[0].name === "Volatility Warden" && /let index = 0;/.test(enhance));
ok("all fifteen are written by the server, on the wheel, in the chooser and as readings", (home.match(/ARCHETYPES\.map\(/g) ?? []).length === 4 && /data-reading=\{i\}/.test(home) && /\{a\.summary\}/.test(home) && /\{a\.shadow\}/.test(home));
ok("the wheel can be stepped, swiped, browsed and driven from the keyboard, and wraps", ["car-prev", "car-next", "data-browse"].every((c) => home.includes(c)) && /aria-roledescription="carousel"/.test(home) && /touchstart/.test(enhance) && /ArrowRight: index \+ 1/.test(enhance) && /\(n \+ count\) % count/.test(enhance));
ok("the wheel advances only on the visitor's input, never on a timer", !/setInterval|requestAnimationFrame|DWELL|HOLD\b|autoplay/.test(enhance) && !/motion-setting|Reduce motion/.test(home + enhance) && (enhance.match(/setTimeout/g) ?? []).length <= 2);
ok("Browse archetypes opens the chooser, a choice opens its reading and stays selected", /<dialog id="chooser"/.test(home) && /chooser\.close\(\);\s*setHero\(i\);\s*reading\(\);/.test(enhance));
ok("the drawing is decoration, hidden from a screen reader", /className="instrument" aria-hidden="true"/.test(home) && /className="ambient" aria-hidden="true"/.test(home));

// ---------- the opening, in the brief's words
ok("eyebrow, one two line h1 and the lead are the brief's", /Financial astrology for traders/.test(home) && /<h1>\s*You chart the market\. <span>Now chart yourself\.<\/span>\s*<\/h1>/.test(home) && /Ology connects your birth chart, market conditions and trading journal to reveal how you make decisions under pressure\./.test(home) && (home.match(/<h1/g) ?? []).length === 1);
ok("the second line of the h1 is #7FA8D4", /--ice:#7fa8d4/.test(css) && /\.intro h1 span\{display:block;color:var\(--ice\)\}/.test(css));
ok("See inside Ology goes to the tour and is a wide screen action", /<a className="text-link" href="#inside">\s*See inside Ology\s*<\/a>/.test(home) && /\.intro \.text-link\{display:none\}/.test(css));

// ---------- navigation and routes
const nav = [...home.matchAll(/\{ href: "([^"]+)", label: "([^"]+)" \}/g)].map((m) => `${m[2]}>${m[1]}`);
ok("navigation goes where the brief says, with the investor section under its new name", nav.join() === "Inside Ology>#inside,Archetypes>/archetypes,Investor profiles>#library,Financial astrology>/financial-astrology,FAQ>#faq", nav);
ok("every section the navigation names is on the page", ["inside", "library", "faq", "intelligence"].every((id) => home.includes(`id="${id}"`)));
ok("the join door and sign in", JOIN_LABEL === "Find my trader archetype" && JOIN_URL === "https://beta.ologyapp.com/join" && SIGNIN_URL === "https://beta.ologyapp.com/signin" && (home.match(/href=\{SIGNIN_URL\}/g) ?? []).length === 2);
ok("Contact, Privacy and Terms go to the canonical addresses", /href="mailto:hello@ologyapp\.com"/.test(parts) && /href="\/privacy-policy"/.test(parts) && /href="\/Terms-of-service"/.test(parts));
ok("Read the guide and How Ology finds your archetype go to the guide", /<Link className="arrow-link" href="\/financial-astrology">\s*Read the guide/.test(home) && /<Link className="arrow-link ink" href="\/financial-astrology">\s*How Ology finds your archetype/.test(dir));
ok("the phone menu is a named dialog with Sign in, and a link closes it before it scrolls", /<dialog id="menu" className="sheet" aria-label="Menu">/.test(home) && /menu\.close\(\);\s*const to = doc\.getElementById/.test(enhance));

// ---------- Inside Ology
ok("five product views, in order, with the phone labels", ["Observatory", "Trade DNA", "Weekly climate", "Daily Insight", "Journal"].every((n, i, all) => home.indexOf(`name: "${n}"`) > -1 && (i === 0 || home.indexOf(`name: "${n}"`) > home.indexOf(`name: "${all[i - 1]}"`))) && [...home.matchAll(/compact: "(\w+)"/g)].map((m) => m[1]).join() === "Overview,DNA,Week,Daily,Journal");
const stated = [...home.matchAll(/src: `\$\{PRODUCT\}\/(wide|phone)\/([\w-]+\.png)`, w: (\d+), h: (\d+), css: (\d+)/g)].map((m) => ({ f: `${m[1]}/${m[2]}`, w: +m[3], h: +m[4], css: +m[5] }));
const png = (f: string) => { const b = fs.readFileSync(path.join(root, "public/v2/product", f)); return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) }; };
ok("ten pictures, a wide one and a phone one for each view, each the size the page says", stated.length === 10 && stated.every((s) => { const d = png(s.f); return d.w === s.w && d.h === s.h; }), stated.filter((s) => { const d = png(s.f); return d.w !== s.w || d.h !== s.h; }));
ok("the ten pictures are the only product pictures in public", ["wide", "phone"].every((d) => fs.readdirSync(path.join(root, "public/v2/product", d)).length === 5) && fs.readdirSync(path.join(root, "public/v2/product")).sort().join() === "phone,wide");
ok("every wide picture was taken at the app's desktop layout and is at least 1.9 times the width it is shown", stated.filter((s) => s.f.startsWith("wide/")).every((s) => s.css >= 1050 && s.w / 752 >= 1.9));
ok("the row of tabs and the picture are one column, so they share one width", /className="inside-head cols"/.test(home) && /className="panel cols"/.test(home) && /#inside \[role=tablist\]\{[^}]*width:100%/.test(css) && /\.product-view\{display:grid;place-items:center;width:100%;aspect-ratio:776\/452/.test(css));
ok("no picture is cut, faded or shown at a different scale from the rest", !/data-tall|object-fit:cover|object-position/.test(home + css.slice(css.indexOf("#inside{"), css.indexOf("#intelligence{"))) && /\.product-view picture\{display:block;position:relative;width:100%;aspect-ratio:var\(--ar\)/.test(css));
ok("picture space is reserved and the shape is kept", /aspect-ratio:776\/452/.test(css) && /aspect-ratio:var\(--par\)/.test(css) && /"--ar": \(d\.w \/ d\.h\)\.toFixed\(4\)/.test(home));
ok("enlarge shows the same picture and the same view, and fetches no other", /shown\.cloneNode\(true\)/.test(enhance) && /area\.replaceChildren\(copy\)/.test(enhance) && !/\.src = /.test(enhance) && /"Zoom out" : "Zoom in"/.test(enhance));
ok("no device frame is drawn around the product", !/hardware|casing|aperture|phone-header|bezel/.test(home + css));
ok("no demo account label and no name over the panel, and no member data (Christina, Dec 18)", !/Demo account|Jordan’s journal|demo account/.test(home) && !/Christina|@gmail|member since/i.test(home));

// ---------- Ology Intelligence. An illustration, never a live chat
const answer = home.slice(home.indexOf('<div className="oi-answer">'), home.indexOf('<div className="oi-composer"'));
ok("the exchange is the brief's two dated entries, and the reply states what it sees and asks nothing", /Why did I break my plan both times\?/.test(home) && /<time dateTime="2026-10-30">Oct 30<\/time>\s*<span>Eager to get in<\/span>/.test(home) && /<time dateTime="2026-11-05">Nov 05<\/time>\s*<span>Trying to recover a loss<\/span>/.test(home) && /Both entries mention feeling rushed\./.test(answer) && !answer.includes("?"));
// The sky named in the reply is the sky of those days in Ology's 2026 events record: Mercury retrograde from
// Oct 24 to Nov 13, Mercury square Mars on Oct 30. The placement is the one the Trade DNA picture on the page shows.
ok("the reply carries chart and sky, the real sky of those two days", /Oct 30<\/time>[\s\S]{0,260}Mercury square Mars/.test(answer) && /Nov 05<\/time>[\s\S]{0,260}Mercury retrograde/.test(answer) && /<em>Mercury retrograde<\/em>, Oct 24 to Nov 13\./.test(answer) && /<em>Sun in Virgo<\/em> builds conviction on process/.test(answer));
const appMark = fs.existsSync(path.join(root, "../beta-web/components/OiButton.tsx")) ? fs.readFileSync(path.join(root, "../beta-web/components/OiButton.tsx"), "utf8") : null;
const markPaths = [...read("components/v2/icons.tsx").slice(read("components/v2/icons.tsx").indexOf("export function OiMark")).matchAll(/<path d="([^"]+)"/g)].slice(0, 3).map((m) => m[1]);
ok("the panel wears the app's own Ology Intelligence mark, the O with its orbit and the I", /<figcaption>\s*<OiMark \/>\s*Ology Intelligence\s*<\/figcaption>/.test(home) && markPaths.length === 3 && (appMark === null || markPaths.every((d) => appMark.includes(d))) && !/OrbitIcon|with-mark/.test(home + css));
ok("the prompt in the panel is the app's own, with a short one for a narrow panel, and the panel's width picks", /<span className="ask-m">Ask about today’s sky or your chart<\/span>\s*<span className="ask-s">Ask about your chart<\/span>/.test(home) && css.includes(".oi-card{position:relative;container-type:inline-size;") && /@container \(max-width:359px\)\{\s*\.oi-composer \.ask-m\{display:none\}/.test(css));
ok("the planets beside the sky are the app's own art", ["mercury", "mars"].every((n) => has(`public/v2/sky/${n}.webp`) && (!fs.existsSync(path.join(root, "../beta-web/public/planets", `${n}.webp`)) || fs.readFileSync(path.join(root, "public/v2/sky", `${n}.webp`)).equals(fs.readFileSync(path.join(root, "../beta-web/public/planets", `${n}.webp`))))));
ok("it is an illustration, with no field, no form and nothing sent", /aria-label="An illustrative conversation with Ology Intelligence"/.test(home) && !/<input|<textarea|<form|fetch\(|\/v1\/oi/.test(home + enhance));

// ---------- the three investors
ok("three public investor examples, the three the brief names", INVESTORS.map((p) => p.name).join() === "Cathie Wood,Michael Saylor,Jensen Huang" && FEATURED.live.length === 3 && !INVESTOR_POOL.some((p) => /graham/i.test(p.slug)));
ok("each is paired with one of the fifteen", INVESTORS.every((p) => ARCHETYPES.some((a) => a.name === p.archetype)));
const beta = path.resolve(root, "../beta-web");
const jpg = (f: string) => { const b = fs.readFileSync(f); let i = 2; while (i < b.length) { const m = b[i + 1]; const len = b.readUInt16BE(i + 2); if (m >= 0xc0 && m <= 0xc3) return { h: b.readUInt16BE(i + 5), w: b.readUInt16BE(i + 7) }; i += 2 + len; } return { w: 0, h: 0 }; };
ok("each portrait is a square library file with its credit, source and licence, and the credit says how it is shown", INVESTORS.every((p) => { const f = path.join(root, "public/v2/library", `${p.slug}.jpg`); if (!fs.existsSync(f)) return false; const d = jpg(f); return d.w === p.photo.size && d.h === p.photo.size && !!p.photo.credit && /^https:\/\/commons\.wikimedia\.org\/wiki\/File:/.test(p.photo.source) && !!p.photo.license && p.photo.edits === "Cropped. Shown in black and white."; }));
// A frame may only show what the file holds: the shown part stays inside the square on both axes.
ok("every portrait has a frame that stays inside its file, and the page places the file by it", INVESTORS.every((p) => { const f = p.photo.frame; return f.zoom >= 1 && f.x >= 0 && f.y >= 0 && (f.x + 1) / f.zoom <= 1.001 && (f.y + 1) / f.zoom <= 1.001; }) && /className="photo" style=\{frame\(p\)\}/.test(home) && /className="profile-photo" style=\{frame\(p\)\}/.test(home) && css.includes(".photo img,.profile-photo img{position:absolute;left:calc(var(--fx) * -100%);top:calc(var(--fy) * -100%);width:calc(var(--z) * 100%)"));
ok("portraits are black and white at rest and in colour under the pointer and on focus", css.includes(".photo img{filter:grayscale(1)") && css.includes(".profile:hover .photo img,.profile:focus-visible .photo img,.profile:active .photo img{filter:none"));
ok("the section is titled Investor profiles, three across at every width", /<h2 id="libraryTitle">Investor profiles<\/h2>/.test(home) && !/Investor library/.test(home.replace(/Ology investor library/g, "")) && css.includes(".portraits{display:grid;grid-template-columns:repeat(3,minmax(0,1fr))") && !/\.portraits\{grid-template-columns:minmax\(0,1fr\)/.test(css));
if (fs.existsSync(beta)) {
  const credits = JSON.parse(fs.readFileSync(path.join(beta, "data/headshotCredits.json"), "utf8"));
  const same = (a: string, b: string) => fs.readFileSync(a).equals(fs.readFileSync(b));
  ok("the portraits are the app's own files, byte for byte, with the app's own credits", INVESTORS.every((p) => same(path.join(root, "public/v2/library", `${p.slug}.jpg`), path.join(beta, "public/headshots", `${p.slug}.jpg`)) && credits[p.slug].credit === p.photo.credit && credits[p.slug].source === p.photo.source && credits[p.slug].license === p.photo.license && credits[p.slug].licenseUrl === p.photo.licenseUrl));
} else console.log("SKIP the portraits against beta-web (that repository is not beside this one)");
ok("no older portrait is left in public", !has("public/v2/portraits") && fs.readdirSync(path.join(root, "public/v2/library")).sort().join() === "cathie-wood.jpg,jensen-huang.jpg,michael-saylor.jpg");
ok("the page prints the credits in a dialog and the no endorsement note", /<dialog id="credits" aria-labelledby="photoTitle">/.test(home) && /No endorsement implied\./.test(home) && /p\.photo\.source/.test(home) && /p\.photo\.license/.test(home) && /p\.photo\.edits/.test(home));
ok("profiles cycle through three, and one seat may rotate with nothing published by itself", /1 \/ \{INVESTORS\.length\}/.test(home) && /\(k \+ people\.length\) % people\.length/.test(enhance) && FEATURED.autoPublish === false && !/writeFileSync|git |fetch\(/.test(read("scripts/featured-investors.ts")));
ok("the readings are about the archetype, never a claim about the person", INVESTORS.every((p) => new RegExp(`^A ${p.archetype} `).test(p.body) && !new RegExp(p.name.split(" ")[1]).test(p.body + p.shadow)));

// ---------- questions, in the brief's exact words
const HOME_Q: [string, string][] = [
  ["What is Ology?", "Ology is a behavioral timing engine for markets, built on financial astrology. It brings your birth chart, the day’s planetary positions, market context and your own trading journal together so you can look for patterns in your decisions."],
  ["What do I need for my reading?", "Your birth date and birthplace. Add your birth time if you know it, or select unknown. You can read your archetype without any background in astrology."],
  ["How are my archetype and Trade DNA different?", "Your archetype describes your overall approach to trading. Trade DNA looks more closely at Risk, Pressure, Conviction, Discipline and Horizon. Two people who share an archetype can respond very differently to pressure."],
  ["Who can join the beta?", "The beta is free for people 18 and older in the United States. Choose Find my trader archetype to create an account. Returning members can sign in on the same page."],
  ["Does Ology tell me what to trade?", "No. Your reading is for reflection and education. You decide what to trade and whether to act."],
  ["How does Ology handle my birth details?", "Ology treats birth details as sensitive personal information. The privacy policy explains what Ology collects and how it’s used."],
];
const GUIDE_Q: [string, string][] = [
  ["Do traders use financial astrology?", "Some market commentators have used it for decades. Arch Crawford’s newsletter is one example. How common it is among traders today is hard to measure."],
  ["Does Mercury retrograde move stock prices?", "Researchers haven’t established that Mercury’s motion causes stock prices to change. During retrograde, Mercury appears to move backward against the stars as seen from Earth."],
  ["Does Ology tell me what to buy or sell?", "No. Ology leaves trading decisions to you."],
  ["Do I need to know astrology?", "No. Your birth date and birthplace are enough to start. You can add your birth time if you know it."],
];
ok("the six home questions are the brief's, word for word", faqsList.length === 6 && faqsList.every((f, i) => f.question === HOME_Q[i][0] && f.answer === HOME_Q[i][1]));
ok("the four guide questions are the brief's, word for word", GUIDE_QUESTIONS.length === 4 && GUIDE_QUESTIONS.every((q, i) => q.question === GUIDE_Q[i][0] && q.answer === GUIDE_Q[i][1]));
ok("each question opens on its own, with scripts off too", /<details className="q">/.test(parts) && !/name=/.test(parts.slice(parts.indexOf("<details"), parts.indexOf("</details>"))));
ok("one primary action in the closing invitation, eligibility in the questions", /<JoinCta location=\{location\} className="glass" \/>/.test(parts) && !/Free beta|18 and older/.test(home + guide + dir + parts));

// ---------- the guide
ok("the guide keeps its one historical map, with the 1708 Cellarius credit", GALLERY.length === 1 && GALLERY[0].title === "The northern sky" && GALLERY[0].year === "1708 edition" && GALLERY[0].artist === "Andreas Cellarius" && /^https:\/\/commons\.wikimedia\.org\/wiki\/File:Cellarius-map-zodiac\.jpg$/.test(GALLERY[0].source) && has("public/v2/gallery/zodiac.jpg") && fs.readdirSync(path.join(root, "public/v2/gallery")).length === 1);
ok("all five linked references are kept", HISTORY.flatMap((h) => h.sources).length === 5 && HISTORY.every((h) => h.sources.every((s) => /^https:\/\//.test(s.href))));
ok("the page still says what the research measured", /The researchers grouped dates by lunar phase and compared historical stock returns\. The studies leave open what caused the\s+differences\. Neither tested whether a birth chart describes an individual trader\./.test(guide));
ok("Trade DNA runs Risk, Pressure, Conviction, Discipline, Horizon, Pressure open", DNA_DEMO.readings.map((r) => r.dimension).join() === "Risk,Pressure,Conviction,Discipline,Horizon" && DNA_DEMO.open === 1);
ok("the five readings carry no quotation marks", /<p className="reading-line">\{r\.line\}<\/p>/.test(guide) && !/“\{r\.line\}”|blockquote/.test(guide) && DNA_DEMO.readings.every((r) => !/[“”"]/.test(r.line)));
ok("the guide defines financial astrology in its opening and leads back into Ology", /Financial astrology is the practice of comparing planetary cycles with events in financial markets\./.test(guide) && /href="\/#journal"/.test(guide) && /Back to Ology/.test(parts + guide));
ok("the guide is an article by the company, with its four questions marked up", /"@type": "Article"/.test(guidePage) && /"@type": "FAQPage"/.test(guidePage) && /GUIDE_QUESTIONS\.map/.test(guidePage));

// ---------- the directory
ok("the directory lists all fifteen in alphabetical order, each with a prompt that is a question", DIRECTORY.length === 15 && DIRECTORY.map((a) => a.name).join() === [...ARCHETYPES].map((a) => a.name).sort().join() && DIRECTORY.every((a) => /\?$/.test(a.prompt) && a.tagline === LOCKED[a.name][0]));
ok("three reactions open the page, each one of the fifteen, with its picture", REACTIONS.map((r) => r.name).join() === "Volatility Warden,Momentum Navigator,Pattern Sentinel" && REACTIONS.every((r) => ARCHETYPES.some((a) => a.slug === r.slug) && has(`public/v2/reactions/${r.photo.file}.jpg`)));
ok("a row opens that archetype's reading in a named dialog", /data-read=\{i\}/.test(dir) && /<dialog id="reading"/.test(dir) && /openers\.forEach/.test(enhance));
ok("archetype, never type, in the directory's own words", !/\b(your|each|every|a|which|what) type\b/i.test(dir) && /Each archetype comes with a question/.test(dir));

// ---------- the legal pages. Layout only
const before = (f: string) => execSync(`git show b653a1d:${f}`, { cwd: root, encoding: "utf8", maxBuffer: 1 << 24 });
const flat = (s: string) => s.replace(/\s+/g, " ").trim();
for (const [f, name] of [["components/privacyPolicy.tsx", "policy"], ["components/Terms.tsx", "terms"]]) {
  let was = "";
  try { was = before(f); } catch { /* a shallow clone has no main to compare with */ }
  const now = read(f);
  const list = (s: string) => s.match(new RegExp(`const ${name}(?::[^=]+)? = \\[\\n([\\s\\S]*?)\\n\\];`))?.[1] ?? "";
  if (was) {
    ok(`${f} keeps the approved sections, byte for byte`, list(was).length > 4000 && list(was) === list(now));
    ok(`${f} keeps the approved opening paragraph and date`, flat(was.match(/<h4[^>]*>([\s\S]*?)<\/h4>/)?.[1] ?? "x") === (now.match(/const INTRO =\s*"([^"]*)";/)?.[1] ?? "y") && /Effective November 28, 2026/.test(was) && /effective="Effective November 28, 2026"/.test(now));
  } else console.log(`SKIP ${f} against main (no history here)`);
}
ok("the legal layout prints the text it is given and writes none of its own", !/"[A-Z][^"]{60,}"/.test(legal));

// ---------- attribution and analytics
ok("the script never writes a campaign tag or touches a join link", !/utm_|\.search\s*=|data-join-link|website/.test(enhance));
ok("the press count carries the button and the landing page, two properties, nothing about the person", /track\("join_click", \{ location, landing: landing\(\) \}\)/.test(read("components/v2/JoinCta.tsx")) && !/email|birth|journal|referrer/.test(bare(read("components/v2/JoinCta.tsx"))));
ok("how the visitor came is kept on every public page", [homePage, guidePage, dirPage, read("app/privacy-policy/page.tsx"), read("app/Terms-of-service/page.tsx")].every((p) => /<Enhance \/>/.test(p)) && /useReferralCapture\(\)/.test(read("components/v2/Enhance.tsx")));

// ---------- found in search
ok("no public page carries a noindex", !/noindex|nofollow|index: false/.test(homePage + guidePage + dirPage + pages));
ok("previews stay out of search and production is indexable, decided in one place", /const isVercelPreview =\s*process\.env\.VERCEL_ENV && process\.env\.VERCEL_ENV !== "production";/.test(layout) && /robots: isVercelPreview\s*\?\s*\{\s*index: false,\s*follow: false,/.test(layout));
ok("each public page names its own canonical, title, description and share picture", /alternates: \{ canonical: "\/" \}/.test(homePage) && /canonical: "\/financial-astrology"/.test(guidePage) && /canonical: "\/archetypes"/.test(dirPage) && /share-home\.jpg/.test(homePage) && /share-guide\.jpg/.test(guidePage) && /share-archetypes\.jpg/.test(dirPage) && ["share-home.jpg", "share-guide.jpg", "share-archetypes.jpg"].every((f) => has(`public/v2/${f}`)));
const map = sitemap();
ok("the sitemap is home, the guide, the directory, Privacy and Terms, on www", map.map((m) => m.url).join() === [SITE_URL, `${SITE_URL}/financial-astrology`, `${SITE_URL}/archetypes`, `${SITE_URL}/privacy-policy`, `${SITE_URL}/Terms-of-service`].join());
ok("no sitemap address carries a tag, a fragment, the beta or a preview", map.every((m) => !/[?#]|beta\.|vercel\.app/.test(m.url)) && !PUBLIC_PAGES.some((p) => p.path === "/baseline" || SOCIAL_LINKS.some((l) => l.path === p.path)));
const rb = JSON.stringify(robots());
ok("robots is as it was, every crawler may read the public pages", rb.includes('"userAgent":"*"') && rb.includes('"allow":"/"') && rb.includes("/baseline") && !/GPTBot|ClaudeBot|PerplexityBot|Google-Extended/i.test(rb));
const cfg = execSync("git diff b653a1d -- next.config.ts", { cwd: root, encoding: "utf8" }).split("\n").filter((l) => /^[+-][^+-]/.test(l));
ok("the existing redirects, security headers and attribution code are untouched", execSync("git diff b653a1d -- lib/socialLinks.ts lib/securityHeaders.ts lib/joinHref.ts lib/firstTouch.ts hooks components/JoinLink.tsx components/SiteAnalytics.tsx app/robots.ts app/sitemap.ts", { cwd: root, encoding: "utf8" }).trim() === "" && cfg.every((l) => /OLG-545\. The product screens|pictures, so they are allowed|images: \{ qualities: \[75, 90\] \}/.test(l)), cfg);
ok("no rating, review or award is claimed anywhere", !/aggregateRating|reviewCount|ratingValue|"Review"|award/.test(read("components/StructuredData.tsx") + guidePage + homePage + dirPage));

// ---------- accessibility, as written
ok("six named dialogs on the home page, the browser's own, so Escape closes and focus returns", (home.match(/<dialog /g) ?? []).length === 6 && /showModal\(\)/.test(enhance) && [...home.matchAll(/<dialog id="(\w+)"[^>]*>/g)].every((m) => /aria-label|aria-labelledby/.test(m[0])));
ok("tabs are real tabs and move with the arrow keys", /role="tablist" aria-label="Explore the product"/.test(home) && /role="tablist" aria-label="Trade DNA dimensions"/.test(guide) && /ArrowLeft: \(i \+ items\.length - 1\) % items\.length/.test(enhance));
ok("navigation is links, controls are buttons", !/<a [^>]*role="button"|<div [^>]*onClick|<span [^>]*onClick/.test(pages) && /<button className="menu-button" type="button" aria-haspopup="dialog"/.test(home));
// Christina, Dec 18. Gentle motion of the graphics and transitions. Opacity and transforms only, drawn by the stylesheet.
ok("blocks ease in as they arrive, and only blocks that start below the screen ever wait", /const ARRIVES =/.test(enhance) && /if \(el\.getBoundingClientRect\(\)\.top < win\.innerHeight\) continue;/.test(enhance) && /el\.classList\.add\("reveal", "wait"\)/.test(enhance) && css.includes(".reveal.wait{opacity:0;transform:translateY(18px)}"));
ok("reduced motion and scripts off leave everything in place", /if \(!win\.matchMedia\("\(prefers-reduced-motion: reduce\)"\)\.matches && "IntersectionObserver" in win\)/.test(enhance) && /\.ambient,\.travel image,\.pins,\.moons span:nth-child\(4\)\{animation:none!important\}/.test(css) && !/className="[^"]*\b(wait|reveal)\b/.test(home + guide + dir + legal));
ok("the planets float, the glow breathes, and both rest off screen", ["@keyframes o2-float{to{translate:0 -5px}}", ".travel image{animation:o2-float 7s ease-in-out 1.8s infinite alternate}", ".ambient{animation:o2-breathe 9s ease-in-out infinite alternate}", ".hero.resting .ambient,.hero.resting .travel image,.hero.resting .pins{animation-play-state:paused}"].every((r) => css.includes(r)) && /hero\.classList\.toggle\("resting", !e\.isIntersecting\)/.test(enhance));
ok("the moon phases arrive in sequence and the conversation arrives in order", css.includes(".moons.wait span{opacity:0;transform:scale(.84)}") && css.includes(".oi-card.wait>*{opacity:0;transform:translateY(10px)}") && css.includes(".oi-card>:nth-child(3){transition-delay:.8s}"));
ok("views cross-fade and each page's opening rises into place", css.includes(".panel .explain>*,.panel .product-view,.reading-panel{animation:o2-tab .5s ease-out backwards}") && css.includes(".intro>*,.cover-copy>*,.plate,.dir-intro .wrap>*,.doc-head .wrap>*{animation:o2-rise 1s cubic-bezier(.2,.6,.2,1) backwards}"));
const motionCss = css.slice(css.indexOf("/* ---------- gentle motion"), css.indexOf("/* ============ below 1240"));
ok("motion never moves the layout: opacity, transform, translate and a glow only", !/(margin|padding|width|height|top|left|inset|font-size|gap)\s*:/.test(motionCss.replace(/\/\*[\s\S]*?\*\//g, "")) && ["o2-rise", "o2-tab", "o2-float", "o2-breathe", "o2-twinkle", "o2-glow"].every((k) => new RegExp(`@keyframes ${k}\\{(from|to)\\{(opacity|transform|translate|box-shadow)[^}]*\\}\\}`).test(css)));
ok("legal text never waits", !/\.doc(-body|-contents)?\b[^"]*"/.test(enhance.slice(enhance.indexOf("const ARRIVES"), enhance.indexOf("if (!win.matchMedia"))));
ok("a skip link, visible focus and reduced motion", /className="skip"/.test(home + guide + dir + legal) && /:focus-visible\{outline:2px solid var\(--ice\)/.test(css) && /@media\(prefers-reduced-motion:reduce\)\{\s*\*,\*:before,\*:after\{animation-duration:\.01ms!important/.test(css));
ok("with scripts off every view, reading and question is still on the page", /<noscript>/.test(home) && /<noscript>/.test(guide) && /<noscript>/.test(dir) && /\[data-off\]\[data-off\]\{display:(grid|block)!important/.test(home));

// ---------- the words. Voice rules and the standing restricted vocabulary.
const quoted = (s: string) => [...s.matchAll(/"((?:[^"\\\n]|\\.){12,})"/g)].map((m) => m[1]);
const jsxText = (s: string) => [...s.matchAll(/>([^<>{}]{3,})</g)].map((m) => m[1].trim()).filter((t) => t && !/[=;()]/.test(t));
const copy = [
  ...quoted(read("lib/archetypes.ts")),
  ...quoted(read("lib/investors.ts")).filter((s) => !/^https?:/.test(s)),
  ...quoted(read("lib/guide.ts")).filter((s) => !/^https?:/.test(s)),
  ...quoted(read("lib/directory.ts")),
  ...quoted(read("lib/faqs.ts")),
  ...jsxText(home),
  ...jsxText(guide),
  ...jsxText(dir),
  ...jsxText(parts),
  ...quoted(home + dir).filter((s) => / /.test(s) && !/^[a-z0-9-]+( [a-z0-9-]+)*$/.test(s) && !/[=<>()]|^\(|^M\d|^m\d|max-width|min-width/.test(s)),
  ...quoted(homePage + guidePage + dirPage).filter((s) => / /.test(s) && !/^@|^font\//.test(s)),
];
const hits = (re: RegExp) => copy.filter((s) => re.test(s));
ok(`the words were read (${copy.length} lines)`, copy.length > 200);
ok("no em or en dash", hits(/[\u2014\u2013]/).length === 0, hits(/[\u2014\u2013]/));
ok("no exclamation mark", hits(/!/).length === 0, hits(/!/));
ok("no colon in a sentence", hits(/[a-z]: [A-Za-z]/).length === 0, hits(/[a-z]: [A-Za-z]/));
ok("no restricted word", hits(/predictive|\bpredict|forecast|win rate|price target|\bsignals?\b|guarantee|sure thing|can't lose/i).length === 0, hits(/predictive|\bpredict|forecast|win rate|price target|\bsignals?\b|guarantee/i));
ok("no trading direction or promise of a result", hits(/\b(you should (buy|sell)|buy now|sell now|will (rise|fall|outperform)|profitable|beat the market|returns? of \d)/i).length === 0);
ok("no false urgency or hype", hits(/limited time|hurry|last chance|don't miss|act now|spots? (are )?(left|filling)|revolutionary|game.?changing|unlock/i).length === 0, hits(/limited time|hurry|last chance|don't miss|act now|unlock/i));
ok("no canned contrast of the not X, it is Y kind", hits(/\b(isn't|is not|aren't|not) [^.]{2,40}, (it's|it is|they're|but)\b/i).length === 0, hits(/\b(isn't|is not|aren't|not) [^.]{2,40}, (it's|it is|they're|but)\b/i));
ok("no engine mechanics", hits(/\b(orb|stellium|whole sign|house system|score modifier|scoring|weights?|gate|tier [12]|hard aspects?)\b/i).length === 0, hits(/\b(orb|stellium|whole sign|house system|scoring|gate|tier [12])\b/i));
ok("Ology is never in capitals and never called an astrology app", hits(/OLOGY|astrology (app|platform|tool)\b|Ology AI/).length === 0, hits(/OLOGY|astrology (app|platform|tool)\b|Ology AI/));
ok("the ruled sentence is on the home page and in its search data", faqsList[0].answer.startsWith("Ology is a behavioral timing engine for markets, built on financial astrology.") && /Ology is a behavioral timing engine for markets, built on financial astrology\./.test(homePage));

// ---------- one system. Christina, Dec 18. One grid, one type scale, one rhythm, no forced title breaks.
ok("one container, its margins 10 percent of the screen from 1440 up and 24 px on a phone, never wider than 1536, and no second or third width", /\.wrap\{width:min\(1536px,calc\(100% - var\(--gut\) \* 2\)\);margin-inline:auto\}/.test(css) && css.includes(" --gut:calc(24px + 120 * var(--t) + max(0px,10vw - 144px));") && !/\.wrap\.(wide|xl)/.test(css) && !/wrap wide|wrap xl/.test(pages));

// Christina, Dec 19. "Each page on mobile and desktop needs to fill screen height." Every section is at least one
// screen tall with its content centred. The opening of an inner page fills the screen below its bar, and the closing
// invitation shares the last screen with the foot, whose real height the page measures.
ok("every section is at least one screen tall, its content centred", css.includes(" --screen:min(100vh,1440px);--screen:min(100svh,1440px);--bar:94px;--foot-h:211px;") && css.includes(".hero,#inside,#intelligence,#library,.teaser,#faq,.cover{min-height:var(--screen);display:grid;align-content:center}") && css.includes(".dir-screen{min-height:calc(var(--screen) - var(--bar));display:grid;align-content:center}") && /<div className="dir-screen">\s*<section className="dir-intro"/.test(dir));
ok("the invitation and the foot share the last screen", css.includes(".invite{min-height:calc(var(--screen) - var(--foot-h));display:grid;align-content:center}") && /root\.style\.setProperty\("--foot-h", `\$\{foot\.offsetHeight\}px`\)/.test(enhance) && /&\{--bar:72px;--foot-h:245px\}/.test(css));
// OLG-564. Below 1100 the glass bar floats over the page, so each screen's content starts below it, where an anchor link lands.
ok("no screen starts under the floating bar", /@media\(max-width:1099px\)\{[^@]*#inside,#intelligence,#library,\.teaser,#faq,\.invite\{padding-top:max\(var\(--sec\),84px\)\}/.test(css) && /scroll-padding-top:84px/.test(css));
ok("two column templates only, 352 | 752 and half | half", /\.cols\{display:grid;grid-template-columns:minmax\(min\(324px,100%\),352fr\) minmax\(0,752fr\);column-gap:48px\}/.test(css) && /\.halves\{display:grid;grid-template-columns:minmax\(0,1fr\) minmax\(0,1fr\);column-gap:48px/.test(css) && (css.match(/grid-template-columns:minmax\(0,\d+px\) minmax\(0,\d+px\)/g) ?? []).length === 0);
ok("the sections that list things share the 352 | 752 template", ["inside-head cols", "panel cols", "library-grid cols", "faq-grid cols"].every((c) => home.includes(c)) && /guide-frame cols/.test(guide) && /wrap cols/.test(legal));
ok("the feature sections share the half | half template", (home.match(/wrap halves/g) ?? []).length === 2 && /wrap halves/.test(guide) && /\.opening\{display:grid;grid-template-columns:minmax\(0,1fr\) minmax\(0,1fr\);gap:48px/.test(css));
const sizes = [...css.replace(/\/\*[\s\S]*?\*\//g, "").matchAll(/font(?:-size)?:([^;}]+)/g)].map((m) => m[1]).filter((v) => /\d(\.\d+)?px/.test(v.split("/")[0]) && !/var\(--fs-/.test(v));
ok("every text size comes from the scale. The only sizes written out are the base, the wheel and two small phone buttons", sizes.length === 6 && sizes.filter((v) => /cqw/.test(v)).length === 3, sizes);
ok("the scale is 64, 56, 48, 40, 32, 26 for Recoleta and 20, 18, 16, 14, 12 for Satoshi", /--fs-display:calc\(33\.5px \+ 22\.5 \* var\(--t\)\);--fs-page:calc\(36px \+ 28 \* var\(--t\)\);--fs-h2:calc\(34px \+ 14 \* var\(--t\)\);--fs-h3:calc\(28px \+ 12 \* var\(--t\)\);--fs-h4:calc\(24px \+ 8 \* var\(--t\)\);--fs-h5:calc\(22px \+ 4 \* var\(--t\)\)/.test(css) && /--fs-xl:calc\(17px \+ 3 \* var\(--t\)\);--fs-lg:calc\(16px \+ 2 \* var\(--t\)\);--fs-md:16px;--fs-sm:14px;--fs-xs:calc\(11px \+ 1 \* var\(--t\)\)/.test(css));
ok("every section keeps one rhythm, --sec at top and bottom", /--sec:calc\(56px \+ 40 \* var\(--t\)\)/.test(css) && ["#inside{padding:var(--sec) 0", "#intelligence{padding:var(--sec) 0", "#library{padding:var(--sec) 0", ".teaser{padding:var(--sec) 0", "#faq{padding:var(--sec) 0", ".invite{padding:var(--sec) 0", ".reading-room{padding:var(--sec) 0", ".directory{padding:var(--sec) 0", ".doc{padding:var(--sec) 0"].every((r) => css.includes(r)));
// Christina, Dec 18. Section fills alternate, so no line is drawn between two sections, and the phone has one alignment standard.
ok("section fills alternate down the home page and the guide", /--band-a:#0d1220;--band-b:#131a2c/.test(css) && ["#inside{padding:var(--sec) 0;background:var(--band-b)}", "#intelligence{padding:var(--sec) 0;background:var(--band-a)}", "#library{padding:var(--sec) 0;background:var(--band-b)}", ".teaser{padding:var(--sec) 0;background:var(--band-a)}", "#faq{padding:var(--sec) 0;background:var(--band-b)}", ".foot{padding:calc(44px + 12 * var(--t)) 0;background:var(--band-a)}", ".reading-room{padding:var(--sec) 0;background:var(--band-b)}"].every((r) => css.includes(r)));
ok("no rule is drawn between two sections", !/#library>\.wrap\{[^}]*border/.test(css) && css.includes(".chapters>section+section{margin-top:var(--sec)}") && !/\.contents nav\{[^}]*border-bottom/.test(css) && !/#(inside|intelligence|library|faq)\{[^}]*border/.test(css) && !/\.(teaser|invite|foot|reading-room|cover|directory|doc)\{[^}]*border-(top|bottom)/.test(css));
ok("stacked screens centre every heading block and the foot", [" .intro{justify-items:center;text-align:center", " .library-copy{justify-items:center;text-align:center}", " .oi-copy{justify-items:center;text-align:center", " .teaser-copy{justify-items:center;text-align:center", " .cover-copy{justify-items:center;text-align:center", " .dir-head{justify-items:center;text-align:center}", " .doc-head{text-align:center}", " .foot{text-align:center}", " .foot-row{flex-direction:column;align-items:center", " .foot.slim small{text-align:center}"].every((r) => css.includes(r)) && !/\.dir-intro\{text-align:left\}|\.foot[^{}]*\{[^}]*flex-start|\.context\{[^}]*flex-start/.test(css));
ok("no title is broken by hand. The only two-part heading is the h1 the brief asks for", !/<h[123][^>]*>(?:(?!<\/h[123]>)[\s\S])*<br/.test(home + guide + dir + legal + parts));

// ---------- brand, as written in the stylesheet (the rendered values are measured in a browser)
const rules = css.replace(/\/\*[\s\S]*?\*\//g, "");
const top = rules.replace(/\.o2\{[\s\S]*\}\s*$/, "");
ok("every rule sits under .o2, so the baseline form is untouched", /^\s*html:has\(\.o2\)/.test(top) && !/(^|\})\s*(body|h1|h2|a|button|dialog|header|nav|p|\*)\s*[{,]/.test(top) && /\n\.o2\{\n/.test(rules));
const token = (n: string) => rules.match(new RegExp(`--${n}:(#[0-9a-f]{6})`))?.[1];
ok("the colours are the live app's", token("ink") === "#0d1220" && token("card") === "#131a2c" && token("text") === "#ededf2" && token("body") === "#c5d1e0" && token("ice") === "#7fa8d4" && token("muted") === "#9ba3b8" && token("paper") === "#f2f3f8", [token("ink"), token("card"), token("text"), token("body"), token("ice"), token("muted"), token("paper")]);
// Christina, Dec 19. "The backgrounds seem to not be the real colour palette, and Volatility Warden looks blue instead of green."
// The class of mistake: colours picked by eye from a design file instead of taken from the app. These fail if any colour on
// the site is not one of the live app's own (beta-web app/theme.css, dark and light), a locked archetype accent, or black
// for a shadow, and if the wheel or its glow carries a fixed colour instead of the archetype's.
const APP_PALETTE = ["#0d1220", "#131a2c", "#0f1526", "#151b30", "#162038", "#1b2440", "#1f2a4a", "#0a0e1a", "#2b3557", "#3a4566", "#f8f7fc", "#ededf2", "#c5d1e0", "#9ba3b8", "#7a849a", "#7fa8d4", "#b8bcc8", "#f4e4b1", "#f2f3f8", "#ffffff", "#edeef5", "#151b30", "#3a4358", "#596278", "#3a6aa3", "#dadde8", "#c2c7d6", "#e5e7f0"];
const appTheme = fs.existsSync(path.join(root, "../beta-web/app/theme.css")) ? fs.readFileSync(path.join(root, "../beta-web/app/theme.css"), "utf8").toLowerCase() : null;
ok("the palette list is the app's own, read from its theme", appTheme === null || APP_PALETTE.every((c) => appTheme.includes(c)), APP_PALETTE.filter((c) => appTheme && !appTheme.includes(c)));
const ACCENTS = ARCHETYPES.flatMap((a) => [a.color.toLowerCase(), (a.line ?? a.color).toLowerCase()]);
const hexes = (t: string) => [...t.replace(/\/\*[\s\S]*?\*\//g, "").matchAll(/#([0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b/g)].map((m) => { let h = m[1].toLowerCase(); if (h.length === 3) h = h.split("").map((c) => c + c).join(""); return "#" + h.slice(0, 6); });
const offPalette = [...new Set(hexes(css))].filter((c) => !APP_PALETTE.includes(c) && !ACCENTS.includes(c) && c !== "#000000");
ok("every colour in the stylesheet is the app's, an archetype accent, or black for a shadow", offPalette.length === 0, offPalette);
const art = read("components/v2/art.ts");
ok("the wheel drawing carries no fixed colour: its metal and marks are the archetype's", hexes(art).every((c) => c === "#f8f7fc") && /style=\\"stop-color:var\(--w-hi\)\\"/.test(art) && /style=\\"color:var\(--label\)\\"/.test(art) && css.includes(".wheel{width:100%;height:auto;overflow:visible;--w-hi:color-mix(in srgb,var(--tone-line) 14%,#f8f7fc);--w-mid:color-mix(in srgb,var(--tone-line) 24%,#f8f7fc);--w-lo:color-mix(in srgb,var(--tone-line) 36%,#f8f7fc)}"));
ok("the glow behind the wheel and across the opening is the archetype's, and eases between archetypes", /\.ambient\{inset:0;background:radial-gradient\(closest-side,color-mix\(in srgb,var\(--tone-line\)/.test(css) && /\.atmosphere:after\{content:"";inset:0;background:radial-gradient\(closest-side,color-mix\(in srgb,var\(--tone-line\)/.test(css) && /\.hero\{position:relative;[^}]*color-mix\(in srgb,var\(--tone-line\) 24%,transparent\)[^}]*transition:--tone 1\.1s ease-out,--tone-line 1\.1s ease-out\}/.test(css) && /@property --tone-line\{syntax:"<color>";inherits:true/.test(css) && /className="hero"[\s\S]{0,120}"--tone": first\.color, "--tone-line": first\.line \?\? first\.color/.test(home) && /const toned = spec\.closest<HTMLElement>\("\.hero"\) \?\? spec;\s*toned\.style\.setProperty\("--tone", a\.color\);\s*toned\.style\.setProperty\("--tone-line", a\.line\);/.test(enhance));
ok("the wheel's tagline and link are the app reveal's tints of the accent", css.includes("color:color-mix(in srgb,var(--tone-line) 18%,#f8f7fc);") && css.includes(".read{margin-top:clamp(11px,calc(8.4cqw - 15px),32px);color:color-mix(in srgb,var(--tone-line) 44%,#f8f7fc);"));
ok("the guide's Volatility Warden example glows in its own accent", /className="dna-box" style=\{\{ "--tone-line": dnaTone \}/.test(guide) && /dnaArchetype = ARCHETYPES\.find\(\(a\) => a\.name === DNA_DEMO\.archetype\)/.test(guide) && css.includes("radial-gradient(58% 80% at 0 0,color-mix(in srgb,var(--tone-line) 30%,transparent) 0,transparent 100%),var(--inset)}"));
ok("the archetype accents are the locked table, the same as the app's", ARCHETYPES.every((a) => { const app = fs.existsSync(path.join(root, "../beta-web/features/Investors/archetypeColors.ts")) ? fs.readFileSync(path.join(root, "../beta-web/features/Investors/archetypeColors.ts"), "utf8") : null; return app === null || app.includes(`"${a.name}": "${(a.line ?? a.color).toUpperCase()}"`); }));
ok("the glass button is the brief's, 222 by 48 and 181 by 44, with its gradient and inner edge", /\.glass\{[^}]*height:48px;min-width:222px[^}]*border:1px solid #ededf266[^}]*linear-gradient\(178deg,#f8f7fc29 4\.8%,#ededf20d 63\.6%,#9ba3b816 95\.2%\)[^}]*inset 0 1px 2px #f8f7fc33[^}]*color:var\(--title\)/.test(rules) && /\.backbar \.glass\{margin-left:auto;min-width:181px\}/.test(rules) && /\.glass\.small\{height:44px/.test(rules) && /className="glass small"/.test(parts));
ok("the phone header is the brief's glass bar, 49 tall, 19 px insets, 14 px from the top, a 75 px wordmark", /\.top \.bar\{position:relative;top:14px;[^}]*height:49px/.test(rules) && /\.top \.bar\{width:calc\(100% - 38px\)\}/.test(rules) && /\.top \.wordmark\{width:75px\}/.test(rules) && /backdrop-filter:blur\(20px\)/.test(rules));
ok("the wheel is 548 on wide screens and 308 at 390, and may shrink", /\.specimen\{[^}]*max-width:548px/.test(rules) && /max-width:clamp\(180px,calc\(308px \+ 420 \* var\(--t\)\)/.test(rules));
ok("no weight heavier than Medium, so no face is faked or left unused", !/font-weight:(600|700|800|900|bold)/.test(rules) && !/font:(600|700|bold)/.test(rules));
ok("display type is Recoleta, the rest is Satoshi, and no other face is named", /--display:Recoleta,Georgia,serif/.test(rules) && !/Archivo|Fraunces|Inter\b|Geist/.test(rules + pages + layout) && [...rules.matchAll(/font(?:-family)?:[^;}]*?([A-Z][a-z]+),(?:system-ui,)?(?:sans-)?serif/g)].every((m) => ["Satoshi", "Georgia"].includes(m[1])));
ok("headings are live text, never outlines or pictures of words", !/<img[^>]*alt="(You chart|Inside Ology|Investor profiles|Questions)/.test(pages) && (home.match(/<h2/g) ?? []).length >= 8);
ok("the three faces of the first screen are asked for early on every public page", [homePage, guidePage, dirPage, read("app/privacy-policy/page.tsx"), read("app/Terms-of-service/page.tsx")].every((p) => /\["recoleta-regular", "Satoshi-Regular", "Satoshi-Medium"\]/.test(p) && /crossOrigin: "anonymous"/.test(p)));
ok("the wordmark is the official inverse SVG", has("public/v2/brand/ology-wordmark-inverse-lunar-haze.svg") && /ology-wordmark-inverse-lunar-haze\.svg/.test(parts));
ok("no full page screenshot stands in for the implementation", !/home-d\.png|export-home|full-page/.test(pages + css) && fs.readdirSync(path.join(root, "public/v2")).every((f) => !/screenshot|figma/i.test(f)));

console.log(failed === 0 ? "\nall passed" : `\n${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
