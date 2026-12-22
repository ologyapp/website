// OLG-572 acceptance check. Run with npx tsx scripts/checks/olg-572-figma-edits.ts
//
// Christina, Dec 22, 2026, her site edit notes and the Figma file 2027 Ologyapp.com. The logo and the menu bar stay in
// view, with more room above them, on every page. The opening sentence is as wide as the headline. The pause button and
// the row under the wheel are gone, and the wheel's link reads Browse archetypes. The planets circle the wheel and change
// with the archetype in view. The openings sit on the app's field of stars. Each library card carries its archetype's
// animal.

import fs from "node:fs";
import path from "node:path";
import { ARCHETYPES } from "../../lib/archetypes";
import { DIRECTORY } from "../../lib/directory";
import { ANIMALS } from "../../lib/animals";
import { BODIES, WHEEL_BODIES } from "../../lib/wheelBodies";
import { STARS_SVG, WHEEL_SVG } from "../../components/v2/art";

const root = path.resolve(__dirname, "../..");
const read = (p: string) => fs.readFileSync(path.join(root, p), "utf8");
let failed = 0;
const ok = (name: string, pass: boolean, detail: unknown = "") => {
  if (!pass) failed++;
  console.log(pass ? "PASS" : "FAIL", name, pass ? "" : JSON.stringify(detail).slice(0, 300));
};

const css = read("app/v2.css");
const home = read("components/v2/HomePage.tsx");
const dir = read("components/v2/ArchetypesPage.tsx");
const parts = read("components/v2/parts.tsx");
const enhance = read("components/v2/enhance.ts");
const code = (s: string) => s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "").replace(/\{\/\*[\s\S]*?\*\/\}/g, "");

// ---------- the bar stays in view, with more room above it
ok("the home header sits 16 px lower and is pinned by the script", css.includes(".top{position:absolute;inset:0 0 auto;z-index:20;padding-top:16px;") && css.includes(".top.pinned{position:fixed}") && /bar\.classList\.add\("pinned"\)/.test(enhance));
ok("once the page moves, the bar of any page closes up into glass", /bar\.classList\.toggle\("stuck", win\.scrollY > 8\)/.test(enhance) && /querySelector<HTMLElement>\("\.top, \.backbar"\)/.test(enhance) && css.includes(".top.stuck{transform:translateY(-32px)}") && css.includes(".top.stuck:before,.backbar.stuck:before{opacity:1}") && /\.top:before,\.backbar:before\{[^}]*backdrop-filter:blur\(20px\)/.test(css));
ok("the bar of the guide, the library and the legal pages stays in view with the same room above it", css.includes(".backbar{position:sticky;top:-32px;z-index:20;padding-top:16px}") && /<header className="backbar">/.test(parts));
ok("the closed bar is 78 px and what sticks beside the guide clears it", css.includes("--bar:110px;--stick:78px;") && css.includes(".studies-lede{position:sticky;top:calc(var(--stick) + 24px);") && css.includes(".doc-contents{position:sticky;top:calc(var(--stick) + 20px);"));
ok("below 1100 the home bar is still the floating glass bar and the other bar sits at the top edge", /@media\(max-width:1099px\)\{\n &\{--bar:94px;--stick:94px\}\n \.backbar\{top:0;padding-top:0\}/.test(css) && css.includes(" .top,.top.pinned{position:sticky;inset:auto;top:0;height:0;padding-top:0;transform:none}"));

// ---------- the opening
ok("the opening sentence takes the headline's width", css.includes(".intro{display:grid;justify-items:start;gap:22px;min-width:0;width:fit-content;max-width:100%}") && css.includes(".lead{width:0;min-width:100%}") && !/\.lead\{max-width:440px\}/.test(css));
ok("stacked, the sentence keeps its phone measure", css.includes(" .lead{width:auto;min-width:0;max-width:calc(314px + 300 * var(--t))}"));

// ---------- the wheel's controls
ok("the centre of the wheel opens the list and reads Browse archetypes", /className="centerpiece"\s+type="button"\s+data-browse/.test(home) && /<span className="read">Browse archetypes<\/span>/.test(home) && !/View reading/.test(code(home)) && !/on\(center, "click", reading\)/.test(enhance));
ok("no arrows, no row under the wheel and no pause icon", !/className="controls"|car-prev|car-next|BrowseIcon|PAUSE|PLAY\b/.test(code(home)) && !/\.controls/.test(css) && !/export const (PAUSE|PLAY)\b|BrowseIcon/.test(read("components/v2/icons.tsx")));
ok("the stop holds the archetypes and the turning bodies alike", /stage\.classList\.toggle\("still", !playing\)/.test(enhance) && css.includes(".stage.still .travel,.stage.still .orbit .lap,.stage.still .orbit .unspin{animation-play-state:paused}"));

// ---------- the bodies
const slugs = ARCHETYPES.map((a) => a.slug);
const names = BODIES.map((b) => b.name);
ok("every archetype of the wheel has its bodies, two to five of them", slugs.every((s) => Array.isArray(WHEEL_BODIES[s]) && WHEEL_BODIES[s].length >= 2 && WHEEL_BODIES[s].length <= 5) && Object.keys(WHEEL_BODIES).length === 15, slugs.filter((s) => !WHEEL_BODIES[s]));
ok("every body named is drawn, has its picture, and no body is named twice", Object.values(WHEEL_BODIES).every((l) => l.every((b) => names.includes(b)) && new Set(l).size === l.length) && names.every((n) => fs.existsSync(path.join(root, `public/v2/sky/${n}.webp`))), names.filter((n) => !fs.existsSync(path.join(root, `public/v2/sky/${n}.webp`))));
ok("every body drawn is named by at least one archetype", names.every((n) => Object.values(WHEEL_BODIES).some((l) => l.includes(n))), names.filter((n) => !Object.values(WHEEL_BODIES).some((l) => l.includes(n))));
// The source is the chapter of each archetype. These are the ones that differ from the common four.
const set = (s: string) => [...WHEEL_BODIES[s]].sort().join(" ");
ok("the bodies follow the chapters", set("volatility-warden") === "mars moon saturn" && set("breakout-hunter") === "mars sun" && set("momentum-navigator") === "mars moon sun" && set("sentiment-analyst") === "mars moon sun" && set("calibrated-maverick") === "mercury moon saturn sun uranus" && set("risk-alchemist") === "mars moon pluto saturn sun" && set("intuitive-visionary") === "mars moon neptune saturn sun" && set("pattern-sentinel") === "mars mercury moon saturn sun" && set("reserved-operator") === "mars mercury moon saturn sun" && ["contrarian-intuit", "rhythm-steward", "position-architect", "steady-cultivator", "timing-purist", "trend-tactician"].every((s) => set(s) === "mars moon saturn sun"));
ok("no two bodies share a place on the ring and none is closer than 35 degrees to its neighbour", BODIES.every((b, i) => BODIES.every((o, k) => i === k || Math.min(Math.abs(b.at - o.at), 360 - Math.abs(b.at - o.at)) >= 35)), BODIES.map((b) => b.at));
ok("the Moon and Saturn keep the places they had in the approved drawing", BODIES.find((b) => b.name === "moon")!.at === 318 && BODIES.find((b) => b.name === "saturn")!.at === 58);
ok("the planets left the wheel drawing and ride their own layer", !/<image/.test(WHEEL_SVG) && /<svg className="orbit" viewBox="-316 -316 632 632" aria-hidden="true">/.test(home) && /<g transform="translate\(0 -287\)">/.test(home));
ok("the page arrives with the first archetype's bodies in view, and each example carries its own", /className=\{WHEEL_BODIES\[first\.slug\]\.includes\(b\.name\) \? "body on" : "body"\}/.test(home) && /data-bodies=\{WHEEL_BODIES\[a\.slug\]\.join\(" "\)\}/.test(home) && /bodies\.forEach\(\(b\) => b\.classList\.toggle\("on", a\.bodies\.includes\(b\.dataset\.body!\)\)\)/.test(enhance));
ok("the bodies circle slowly and stay upright", css.includes("@keyframes o2-orbit{to{transform:rotate(360deg)}}") && css.includes(".stage{--orbit:180s}") && css.includes(".orbit .lap{transform-origin:0 0;transform-box:view-box;animation:o2-orbit var(--orbit) linear infinite}") && css.includes(".orbit .unspin{transform-box:fill-box;transform-origin:50% 50%;animation:o2-orbit var(--orbit) linear infinite reverse}") && css.includes(".orbit image{transform-box:fill-box;transform-origin:50% 50%;transform:rotate(calc(-1 * var(--at)))}"));
ok("the marks of the ring travel with the bodies", css.includes(".travel{animation:o2-appear 1.3s ease-out .15s backwards,o2-orbit var(--orbit) linear infinite}"));
ok("a body eases in and out as the archetype changes", css.includes(".body{opacity:0;transition:opacity 1.6s ease-in-out}") && css.includes(".body.on{opacity:1}"));
ok("the bodies are pictures alone, with no name, sign or word beside them", !/<title|<text|aria-label/.test(home.slice(home.indexOf('<svg className="orbit"'), home.indexOf("</svg>", home.indexOf('<svg className="orbit"')))) && !/\b(Mars|Saturn|Mercury|Uranus|Neptune|Pluto) in [A-Z]/.test(code(home)));
ok("with reduced motion nothing circles or twinkles", css.includes(" .ambient,.travel,.orbit .lap,.orbit .unspin,.pins,.stars .tw,.moons span:nth-child(4),.plate li{animation:none!important}"));

// ---------- the field of stars
const stars = [...STARS_SVG.matchAll(/<circle /g)].length;
ok("the field of stars is the 182 points of the Figma frames, as one drawing that covers its section", stars === 182 && /viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice"/.test(STARS_SVG) && /aria-hidden="true"/.test(STARS_SVG));
ok("it lies behind the home opening and the library opening, and takes no pointer", /<div className="starfield" aria-hidden="true" dangerouslySetInnerHTML=\{\{ __html: STARS_SVG \}\} \/>\s*<div className="wrap opening">/.test(home) && /<div className="starfield" aria-hidden="true" dangerouslySetInnerHTML=\{\{ __html: STARS_SVG \}\} \/>\s*<div className="wrap lib-opening">/.test(dir) && css.includes(".starfield{position:absolute;inset:0;z-index:0;overflow:hidden;pointer-events:none}") && css.includes(".hero>.wrap{position:relative;z-index:1}") && css.includes(".lib-intro .wrap{position:relative;z-index:1}"));
ok("a few of the brighter stars twinkle, and rest off screen", [...STARS_SVG.matchAll(/class="tw"/g)].length >= 20 && [...STARS_SVG.matchAll(/class="tw"/g)].length <= 45 && css.includes("@keyframes o2-star{50%{opacity:.06}}") && css.includes(".stars .tw{animation:o2-star 5s ease-in-out infinite}"));

// ---------- the animals of the library
const dslugs = DIRECTORY.map((a) => a.slug);
ok("all fifteen archetypes have an animal", dslugs.length === 15 && dslugs.every((s) => ANIMALS[s] && ANIMALS[s].w > 20 && ANIMALS[s].w <= 111 && ANIMALS[s].h > 20 && ANIMALS[s].h <= 65) && Object.keys(ANIMALS).length === 15, dslugs.filter((s) => !ANIMALS[s]));
// OLG-575. One drawing of each animal serves the plate, the cards and the profiles, 760 px on its long side.
const sizes = dslugs.map((s) => (fs.existsSync(path.join(root, `public/v2/animals/${s}-l.webp`)) ? fs.statSync(path.join(root, `public/v2/animals/${s}-l.webp`)).size : 0));
ok("every animal has its drawing, none over 90 KB", sizes.every((n) => n > 5000 && n < 90000), sizes);
ok("the pairing is Christina's", ANIMALS["pattern-sentinel"].animal === "Praying mantis" && ANIMALS["breakout-hunter"].animal === "Cheetah" && ANIMALS["volatility-warden"].animal === "Gorilla" && ANIMALS["risk-alchemist"].animal === "Octopus" && ANIMALS["trend-tactician"].animal === "Platypus");
ok("each card and each profile carries the animal where the accent line was", [...dir.matchAll(/<i className="c-beast" aria-hidden="true" style=\{animalArt\(a\.slug\)\}><\/i>/g)].length === 2 && !/c-dash/.test(dir + css));
ok("an animal is a mask over the archetype's own accent, so it has no colour of its own", /\.c-beast\{[^}]*background:var\(--acc\);\s*-webkit-mask:var\(--art\) left center\/contain no-repeat;mask:var\(--art\) left center\/contain no-repeat\}/.test(css));
ok("the animal's row is one height, so the names of a row of cards start on one line", /\.arch-card\{[^}]*grid-template-rows:auto calc\(10px \+ 16 \* var\(--t\)\) auto auto auto minmax\(calc\(14px \+ 10 \* var\(--t\)\),1fr\) auto;grid-template-areas:"kind num" "\. \." "beast beast" "name name" "tag tag" "\. \." "foot foot"/.test(css) && /\.c-beast\{grid-area:beast;align-self:center;display:block;width:calc\(var\(--bw\) \* \.9px \+ var\(--bw\) \* \.4 \* var\(--t\)\);height:calc\(58\.3px \+ 25\.9 \* var\(--t\)\);/.test(css));
ok("the animal is never announced and no animal is named on the page", !/\{ANIMALS\[|\.animal\b/.test(code(dir)));

console.log(failed ? `\n${failed} failed` : "\nall passed");
process.exit(failed ? 1 : 0);
