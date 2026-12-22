// OLG-575 acceptance check. Run with npx tsx scripts/checks/olg-575-library-opening.ts
//
// A proposal for Christina, Dec 22, 2026. She found the library's first screen bland, centred text with no graphic while
// the other pages have one. The opening takes the site's two columns. Her words stay as they were, at the left. At the
// right a plate shows one archetype's animal large in its accent and fades through the fifteen.

import fs from "node:fs";
import path from "node:path";
import { DIRECTORY } from "../../lib/directory";
import { ANIMALS } from "../../lib/animals";

const root = path.resolve(__dirname, "../..");
const read = (p: string) => fs.readFileSync(path.join(root, p), "utf8");
let failed = 0;
const ok = (name: string, pass: boolean, detail: unknown = "") => {
  if (!pass) failed++;
  console.log(pass ? "PASS" : "FAIL", name, pass ? "" : JSON.stringify(detail).slice(0, 300));
};

const css = read("app/v2.css");
const dir = read("components/v2/ArchetypesPage.tsx");
const enhance = read("components/v2/enhance.ts");
const code = (s: string) => s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "").replace(/\{\/\*[\s\S]*?\*\/\}/g, "");
const opening = dir.slice(dir.indexOf('<section className="lib-intro'), dir.indexOf('<section className="library-cards"'));

// ---------- her words are untouched
ok("the eyebrow, the headline and the sentence read as they did", /<p className="eyebrow">The archetype library<\/p>/.test(opening) && /<h1 id="dirTitle">\s*Meet the 15 <span>trader archetypes<\/span>\s*<\/h1>/.test(opening) && opening.includes("<p>Explore how different traders approach risk, conviction and pressure. Your birth chart is the starting point for yours.</p>"));
ok("the opening adds no button and no new sentence of its own", (opening.match(/<p[ >]/g) ?? []).length === 2 && !/glass|Find my|href=/.test(opening));

// ---------- the two columns
ok("the opening is the site's half and half, and the sentence takes the headline's width", css.includes(".lib-opening{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:48px;align-items:center}") && css.includes(".lib-copy p:last-child{width:0;min-width:100%;"));
ok("below 1100 it stacks, centred, with the plate under the words", /@media\(max-width:1099px\)\{[\s\S]*?\.lib-opening\{grid-template-columns:minmax\(0,1fr\);[^}]*justify-items:center\}\n \.lib-copy\{justify-items:center;text-align:center;width:auto\}/.test(css));

// ---------- the plate
const items = (opening.match(/<li key=\{a\.slug\}/g) ?? []).length;
ok("the plate draws every archetype of the library, in the library's order, from the one list", items === 1 && /\{DIRECTORY\.map\(\(a, i\) => \(\s*<li key=\{a\.slug\} style=\{\{ \.\.\.tone\(a\), "--i": i \}/.test(opening) && DIRECTORY.length === 15);
ok("each animal is the large drawing, in the archetype's accent, sized by its own shape", /animalArt\(a\.slug, "l"\), \.\.\.onPlate\(a\.slug\)/.test(opening) && css.includes(".plate-beast{display:block;width:calc(var(--pw) * var(--ps) * 1cqi);height:calc(var(--ph) * var(--ps) * 1cqi);background:var(--acc);"));
const missing = DIRECTORY.filter((a) => !ANIMALS[a.slug] || !fs.existsSync(path.join(root, "public/v2/animals", `${a.slug}-l.webp`)) || fs.statSync(path.join(root, "public/v2/animals", `${a.slug}-l.webp`)).size < 5000).map((a) => a.slug);
const weight = DIRECTORY.reduce((n, a) => n + (fs.existsSync(path.join(root, "public/v2/animals", `${a.slug}-l.webp`)) ? fs.statSync(path.join(root, "public/v2/animals", `${a.slug}-l.webp`)).size : 0), 0);
ok("all fifteen large drawings are in the site, under 800 KB together", missing.length === 0 && weight < 800 * 1024, { missing, weight });
ok("the plate is a picture of what the cards say. It is hidden from assistive technology and holds no stop on the keyboard's way", /<div className="plate" aria-hidden="true">/.test(opening) && /<button type="button" className="plate-open" data-peek=\{i\} tabIndex=\{-1\}>/.test(opening));
ok("no animal is named and no engine term appears on the plate", !/\.animal\b|ANIMALS\[[^\]]+\]\.animal/.test(code(dir)) && !/gate|modifier|orb\b|house|tier|stellium|score/i.test(code(opening)));

// ---------- it moves on by itself, with no timer
ok("one animation, one archetype every 5.5 seconds, a full turn in 82.5", css.includes("animation:o2-plate 82.5s linear infinite;animation-delay:calc((var(--i) - 15) * 5.5s - 1.2s)") && /@keyframes o2-plate\{0%\{opacity:0;visibility:visible\}1\.4545%,6\.6667%\{opacity:1;visibility:visible\}8\.1212%\{opacity:0;visibility:visible\}8\.13%,100%\{opacity:0;visibility:hidden\}\}/.test(css));
const plateCode = enhance.slice(enhance.indexOf("const plate = "), enhance.indexOf("// ---------- the guide."));
ok("nothing new runs on a timer", (enhance.match(/setInterval|requestAnimationFrame/g) ?? []).length === 0 && plateCode.length > 200 && !/setTimeout/.test(plateCode));
ok("it holds under the pointer, off screen and on its stop", css.includes(".plate:hover li,.plate.still li,.plate.resting li{animation-play-state:paused}") && /plate\.classList\.toggle\("still"\)/.test(enhance) && /plate\.classList\.toggle\("resting", !e\.isIntersecting\)/.test(enhance));
ok("the stop is out of sight until the keyboard reaches it and names itself in words", css.includes(".plate-pause:focus-visible{opacity:1;pointer-events:auto}") && /<button className="plate-pause" type="button" data-state="playing" hidden>\s*Pause the motion\s*<\/button>/.test(opening) && /"Play the motion" : "Pause the motion"/.test(enhance));
ok("with reduced motion the plate rests on the first archetype", css.includes(",.plate li{animation:none!important}\n .plate li:first-child{opacity:1;visibility:visible}"));

// A keyframes rule written inside the page scope is dropped by the build without a word, and the plate then shows nothing.
ok("the plate's keyframes stand at the top of the stylesheet, outside the page scope", css.indexOf("@keyframes o2-plate{") > 0 && css.indexOf("@keyframes o2-plate{") < css.indexOf(".o2{\n&{") && (css.match(/@keyframes o2-plate\{/g) ?? []).length === 1);
const nested = [...css.slice(css.indexOf(".o2{\n&{")).matchAll(/@keyframes ([\w-]+)/g)].map((m) => m[1]);
ok("no keyframes rule anywhere is written inside the page scope", css.indexOf(".o2{\n&{") > 0 && nested.length === 0, nested);

// ---------- the profile opens from the plate as from a card
ok("View profile on the plate opens the same profile as the card", /all\("\[data-read\], \[data-peek\]"\)/.test(enhance) && /Number\(b\.dataset\.read \?\? b\.dataset\.peek\)/.test(enhance));

console.log(failed ? `\n${failed} failed` : "\nall passed");
process.exit(failed ? 1 : 0);
