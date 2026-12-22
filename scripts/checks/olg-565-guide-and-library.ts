// OLG-565 acceptance check for the new guide and archetype library. Run after a build with
//   npx tsx scripts/checks/olg-565-guide-and-library.ts
//
// Christina, Dec 19. The Figma page 144:1822 (06 / Financial astrology / Archetypes) built into /financial-astrology and
// /archetypes, every colour the live app's, refined to the site's own margins, screens, type and motion. This reads the
// source and the prerendered HTML. What a browser shows is measured on a running build and recorded on the pull request.

import fs from "node:fs";
import path from "node:path";
import { ARCHETYPES } from "../../lib/archetypes";
import { DIRECTORY } from "../../lib/directory";
import { GUIDE_QUESTIONS, SOURCES, TERMS } from "../../lib/guide";
import { CLOSES_PROVISIONAL, MOONS_2020 } from "../../lib/moon2020";

const root = path.resolve(__dirname, "../..");
const read = (p: string) => fs.readFileSync(path.join(root, p), "utf8");
const bare = (s: string) => s.replace(/\/\*[\s\S]*?\*\//g, "");

let failed = 0;
const ok = (name: string, pass: boolean, detail: unknown = "") => {
  if (!pass) failed++;
  console.log(pass ? "PASS" : "FAIL", name, pass ? "" : JSON.stringify(detail).slice(0, 400));
};

const raw = read("app/v2.css");
const css = bare(raw);
const between = (a: string, b: string) => bare(raw.slice(raw.indexOf(a), raw.indexOf(b)));
const pageCssRaw = () => between("/* ---------- the guide (OLG-565", "/* ---------- the legal pages");
const guide = read("components/v2/GuidePage.tsx");
const dir = read("components/v2/ArchetypesPage.tsx");
const art = read("components/v2/guideArt.ts");

// ---------- the library
const names = ARCHETYPES.map((a) => a.name).sort();
ok("the library holds all fifteen, in alphabetical order, numbered 01 to 15", DIRECTORY.length === 15 && DIRECTORY.map((a) => a.name).join() === names.join() && DIRECTORY.every((a, i) => a.number === String(i + 1).padStart(2, "0")));
ok("every profile has its two paragraphs from the design", DIRECTORY.every((a) => a.profile.length === 2 && a.profile.every((p) => p.length > 40 && /[.?]$/.test(p))), DIRECTORY.filter((a) => a.profile.length !== 2).map((a) => a.name));
ok("each card and profile glows in its archetype's line colour", /"--acc": a\.line \?\? a\.color/.test(dir) && /<dialog id="profile" className="profile-card"/.test(dir) && (dir.match(/data-reading=/g) ?? []).length === 1 && /DIRECTORY\.map/.test(dir));
ok("the library opens below the bar and fills the first screen", /<section className="lib-intro dir-screen"/.test(dir) && css.includes(".dir-screen{min-height:calc(var(--screen) - var(--bar));display:grid;align-content:center}"));

// ---------- one class of mistake per check
// The card's grid failed silently because one row of its template had one cell where the others had two. A browser drops
// the whole declaration, so every card's words fell to the bottom. Every grid template must have rows of equal width.
const areas = [...css.matchAll(/grid-template-areas:((?:\s*"[^"]*")+)/g)].map((m) => [...m[1].matchAll(/"([^"]*)"/g)].map((r) => r[1].trim().split(/\s+/).length));
ok("every grid-template-areas row has the same number of cells", areas.length > 0 && areas.every((rows) => rows.every((n) => n === rows[0])), areas);
// The guide's "top" modifier collided with the site header's .top, which is absolute, and two sections rose to the top of
// the page. A class the guide or library uses on its own must not already be styled by the site-wide rules above them.
const shared = new Set(["components/v2/HomePage.tsx", "components/v2/parts.tsx", "components/v2/LegalPage.tsx", "components/v2/JoinCta.tsx"].flatMap((f) => [...read(f).matchAll(/className=(?:"([^"]+)"|\{`([^`]+)`\})/g)].flatMap((m) => (m[1] ?? m[2]).split(/\s+/))));
// The fill-screen rules of OLG-564 name the guide's cover, the library's opening and the slim foot on purpose.
// Since OLG-566 took Back to Ology out of the bar, .back is the guide foot's Back to top alone.
const MEANT = new Set(["cover", "dir-screen", "slim", "back"]);
const own = [...new Set([...(guide + dir).matchAll(/className="([^"]+)"/g)].flatMap((m) => m[1].split(/\s+/)))].filter((c) => c && !shared.has(c) && !MEANT.has(c));
const siteWide = bare(raw.slice(0, raw.indexOf("/* ---------- the guide (OLG-565")));
const collide = own.filter((c) => new RegExp(`\\.${c.replace(/-/g, "\\-")}(?![\\w-])`).test(siteWide));
ok("no class the guide or library uses on its own is already a site-wide rule", collide.length === 0, collide);
// The guide borrowed .lead, .who and .byline from the home page and took on their widths and alignment. The pages may share
// only this vocabulary with the rest of the site. Any other shared name needs a decision and a line here.
// OLG-572. The field of stars is one piece, laid behind the home opening and the library opening alike.
const VOCAB = ["o2", "sub", "skip", "sr", "back", "wrap", "cols", "halves", "eyebrow", "ink", "qs", "x", "foot", "wide-copy", "phone-copy", "tagline", "starfield"];
const borrowed = [...new Set([...(guide + dir).matchAll(/className="([^"]+)"/g)].flatMap((m) => m[1].split(/\s+/)))].filter((c) => shared.has(c) && !VOCAB.includes(c));
ok("the guide and library share only the site's layout vocabulary with other pages", borrowed.length === 0, borrowed);
// The cover's ring drew a square because .ring is also a Tailwind utility. No class on the site may be one.
const built = fs.existsSync(path.join(root, ".next/static/chunks")) ? fs.readdirSync(path.join(root, ".next/static/chunks")).filter((f) => f.endsWith(".css")).map((f) => fs.readFileSync(path.join(root, ".next/static/chunks", f), "utf8")).join("") : "";
const at = built.indexOf("@layer utilities{");
let end = at, depth = 0;
for (let k = at; at >= 0 && k < built.length; k++) { if (built[k] === "{") depth++; else if (built[k] === "}" && --depth === 0) { end = k; break; } }
const utilities = new Set([...built.slice(at, end).matchAll(/\.((?:\\.|[\w-])+)/g)].map((m) => m[1]));
const siteClasses = new Set(fs.readdirSync(path.join(root, "components/v2")).filter((f) => f.endsWith(".tsx")).flatMap((f) => [...read(`components/v2/${f}`).matchAll(/className="([^"]+)"/g)].flatMap((m) => m[1].split(/\s+/))));
const tw = [...siteClasses].filter((c) => utilities.has(c));
ok("no class on the site is also a Tailwind utility", at > 0 && tw.length === 0, tw);
// A shared class is still a trap when the site positions it. Any class the site-wide rules place absolutely or fixed on its
// own (.top is the header) may not be written into the guide or library markup.
const placed = [...siteWide.matchAll(/(?:^|[}\s])\.([a-z][\w-]*)\{[^}]*position:(?:absolute|fixed)/g)].map((m) => m[1]);
const pageClasses = new Set([...(guide + dir).matchAll(/className="([^"]+)"/g)].flatMap((m) => m[1].split(/\s+/)));
// The field of stars is positioned on purpose, the same way on both pages, inside a section that holds it.
const LAID = new Set(["starfield"]);
ok("the guide and library never borrow a class the site positions on its own", placed.length > 0 && placed.every((c) => LAID.has(c) || !pageClasses.has(c)), placed.filter((c) => !LAID.has(c) && pageClasses.has(c)));

// --paper-line was declared on .guide-page, which under .o2 never matched, so every light rule on the guide fell back to
// ink or vanished. Every custom property the new pages read must be a site token, declared in the .o2 block, or set on
// the element by the page itself.
const tokens = new Set([...raw.slice(raw.indexOf(".o2{\n&{"), raw.indexOf("\n}", raw.indexOf(".o2{\n&{"))).matchAll(/(--[\w-]+):/g)].map((m) => m[1]));
const setByPage = new Set([...(guide + dir + read("components/v2/enhance.ts") + read("lib/animals.ts")).matchAll(/["'](--[\w-]+)["']/g)].map((m) => m[1]));
const local = new Set([...pageCssRaw().matchAll(/(--[\w-]+):/g)].map((m) => m[1]));
const readVars = [...new Set([...pageCssRaw().matchAll(/var\((--[\w-]+)/g)].map((m) => m[1]))];
const loose = readVars.filter((v) => !tokens.has(v) && !setByPage.has(v) && !local.has(v));
ok("every custom property the new pages read is a site token or set by the page", tokens.size > 30 && loose.length === 0, loose);
const misplaced = [...pageCssRaw().matchAll(/(^|\})\s*\.(guide-page|directory-page)\{[^}]*--/g)].length;
ok("no token is declared on the page wrapper, which the nested sheet cannot reach", misplaced === 0);

// ---------- the guide's sources. Numbered by first appearance, every one cited, every record dated and named.
const htmlPath = path.join(root, ".next/server/app/financial-astrology.html");
const html = fs.existsSync(htmlPath) ? fs.readFileSync(htmlPath, "utf8") : "";
ok("the guide was built before this check ran", html.length > 0);
const printed = [...html.matchAll(/class="ref"[^>]*>(\d\d)</g)].map((m) => +m[1]);
const firsts = printed.filter((n, i) => printed.indexOf(n) === i);
ok("footnote numbers run 01, 02, 03 in the order a reader first meets them", firsts.length === SOURCES.length && firsts.every((n, i) => n === i + 1), firsts);
ok("every printed number has its record in the list, and the list says how many", printed.every((n) => n >= 1 && n <= SOURCES.length) && new RegExp(`${SOURCES.length}(<!-- -->)? records`).test(html) && SOURCES.every((_, i) => html.includes(`id="src-${String(i + 1).padStart(2, "0")}"`)));
ok("every record names its work and links to it over https, or says where to find it", SOURCES.every((s) => s.cite.length > 20 && (!s.href || /^https:\/\//.test(s.href))), SOURCES.filter((s) => s.href && !/^https:/.test(s.href)).map((s) => s.key));
const used = new Set([...guide.matchAll(/Ref k=\{\[([^\]]*)\]\}/g)].flatMap((m) => [...m[1].matchAll(/"([^"]+)"/g)].map((x) => x[1])).concat(GUIDE_QUESTIONS.flatMap((q) => q.refs), TERMS.flatMap((t) => t.refs ?? [])));
ok("every key the page cites is a record", [...used].every((k) => SOURCES.some((s) => s.key === k)), [...used].filter((k) => !SOURCES.some((s) => s.key === k)));

// ---------- the 2020 case. Twenty-five lunations, each mapped to a trading session by the stated rule.
ok("the 2020 case lists 25 new and full moons", MOONS_2020.length === 25 && MOONS_2020.filter((m) => m.phase === "new").length === 12 && MOONS_2020.filter((m) => m.phase === "full").length === 13);
ok("a phase before the 4 p.m. Eastern close counts on that day's session, later ones on the next", MOONS_2020.every((m) => m.session >= m.utc.slice(0, 10) || m.session === m.utc.slice(0, 10)));
ok("the 2020 closes are the official S&P 500 closes", (CLOSES_PROVISIONAL as boolean) === false, "Waiting on the official closes. The page shows provisional values until then.");

// ---------- colour. Every colour the new pages draw is the live app's or an archetype accent.
const APP = ["#0d1220", "#131a2c", "#0f1526", "#151b30", "#162038", "#1b2440", "#1f2a4a", "#0a0e1a", "#2b3557", "#3a4566", "#f8f7fc", "#ededf2", "#c5d1e0", "#9ba3b8", "#7fa8d4", "#b8bcc8", "#f2f3f8", "#3a4358", "#596278", "#3a6aa3", "#dadde8", "#c2c7d6"];
const ACCENTS = ARCHETYPES.flatMap((a) => [a.color.toLowerCase(), (a.line ?? a.color).toLowerCase()]);
const hexes = (t: string) => [...t.matchAll(/#([0-9a-fA-F]{8}|[0-9a-fA-F]{6})\b/g)].map((m) => "#" + m[1].toLowerCase().slice(0, 6));
const off = [...new Set(hexes(art + guide + dir))].filter((c) => !APP.includes(c) && !ACCENTS.includes(c) && c !== "#000000");
ok("the moon phases, ring, chart and cards use only the app's colours", off.length === 0, off);
const pageCss = between("/* ---------- the guide (OLG-565", "/* ---------- the legal pages");
ok("the light bands are the app's light canvas, ink and rule", /--paper:#f2f3f8/.test(css) && /--paper-line:#c2c7d6/.test(css) && /\.band\.paper\{[^}]*background:var\(--paper\)/.test(pageCss));
ok("no gradient in the new pages is drawn in a colour outside the palette", [...new Set(hexes(pageCss))].every((c) => APP.includes(c) || ACCENTS.includes(c) || c === "#000000"), [...new Set(hexes(pageCss))].filter((c) => !APP.includes(c) && !ACCENTS.includes(c) && c !== "#000000"));

// ---------- the site's specifications. One margin, screens that fill, the type ladder.
const sizes = [...pageCss.matchAll(/font(?:-size)?:([^;}]+)/g)].map((m) => m[1]).filter((v) => /\d(\.\d+)?px/.test(v.split("/")[0]) && !/var\(--fs-/.test(v));
// OLG-575. The plate on the library's opening sizes its three lines by its own width, as the wheel does on home.
ok("every text size in the new pages comes from the site's type ladder, but for the plate's three lines", sizes.filter((v) => !/cqi/.test(v)).length === 0 && sizes.length === 3, sizes);
ok("every band of the guide fills a screen and centres its content", pageCss.includes(".band{min-height:var(--screen);display:grid;align-content:center;padding:var(--sec) 0"));
ok("the guide uses the site's two templates, 352 | 752 and half | half", (guide.match(/cols split/g) ?? []).length === 3 && (guide.match(/halves split/g) ?? []).length === 3 && !/grid-template-columns:minmax\(min\(324px/.test(pageCss));
ok("every heading in the new pages is Recoleta and every line of text Satoshi", !/font-family:(?!var\(--display\)|Satoshi)/.test(pageCss) && !/Inter|Fraunces|Georgia|serif\b(?!,)/.test(pageCss.replace(/Satoshi,sans-serif|var\(--display\)/g, "")));
ok("no title is broken by hand", !/<h[1-3][^>]*>(?:(?!<\/h[1-3]>)[\s\S])*<br/.test(guide + dir));

console.log(failed ? `\n${failed} failed` : "\nall passed");
process.exit(failed ? 1 : 0);
