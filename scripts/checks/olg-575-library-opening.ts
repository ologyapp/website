// OLG-575 acceptance check. Run with npx tsx scripts/checks/olg-575-library-opening.ts
//
// A proposal for Christina, Dec 22, 2026. She found the library's first screen bland, centred text with no graphic while
// the other pages have one. The opening takes the site's two columns. Her words stay as they were, at the left. At the
// right a plate shows one archetype's animal large in its accent and moves through the fifteen.
//
// Her answer the same morning. Yes to the opening, but a plain fade is too basic, the change should be more advanced and
// high end. And the cards have too much blank. So the change between archetypes is drawn, and the cards carry the animal
// at about twice its first size in a shorter card.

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
ok("each animal is the large drawing, in the archetype's accent, sized by its own shape", /animalArt\(a\.slug\), \.\.\.onPlate\(a\.slug\)/.test(opening) && css.includes(".plate-beast{display:block;width:calc(var(--pw) * var(--ps) * 1cqi);height:calc(var(--ph) * var(--ps) * 1cqi);background:var(--acc);"));
const missing = DIRECTORY.filter((a) => !ANIMALS[a.slug] || !fs.existsSync(path.join(root, "public/v2/animals", `${a.slug}-l.webp`)) || fs.statSync(path.join(root, "public/v2/animals", `${a.slug}-l.webp`)).size < 5000).map((a) => a.slug);
const weight = DIRECTORY.reduce((n, a) => n + (fs.existsSync(path.join(root, "public/v2/animals", `${a.slug}-l.webp`)) ? fs.statSync(path.join(root, "public/v2/animals", `${a.slug}-l.webp`)).size : 0), 0);
ok("all fifteen large drawings are in the site, under 800 KB together", missing.length === 0 && weight < 800 * 1024, { missing, weight });
ok("the plate is a picture of what the cards say. It is hidden from assistive technology and holds no stop on the keyboard's way", /<div className="plate" aria-hidden="true">/.test(opening) && /<button type="button" className="plate-open" data-peek=\{i\} tabIndex=\{-1\}>/.test(opening));
ok("no animal is named and no engine term appears on the plate", !/\.animal\b|ANIMALS\[[^\]]+\]\.animal/.test(code(dir)) && !/gate|modifier|orb\b|house|tier|stellium|score/i.test(code(opening)));

// ---------- it moves on by itself, with no timer
ok("one archetype every 5.5 seconds, a full turn in 82.5, each on its own delay", css.includes(".plate li{--d:calc((var(--i) - 15) * 5.5s - 2s);") && css.includes("animation:o2-plate 82.5s linear infinite;animation-delay:var(--d)}") && css.includes("@keyframes o2-plate{0%,8.5576%{visibility:visible}8.5577%,to{visibility:hidden}}"));
// ---------- the change is drawn, it is no plain fade
const frames = (n: string) => (css.match(new RegExp(`@keyframes ${n}\\{((?:[^{}]|\\{[^{}]*\\})*)\\}`)) ?? ["", ""])[1];
ok("no part of an archetype simply fades in place. The drawing, the mark and the lines all travel", !/opacity/.test(frames("o2-plate")) && /mask-position:100% 0/.test(frames("o2-plate-wipe")) && /mask-position:0% 0/.test(frames("o2-plate-wipe")) && /rotate\(calc\(\(var\(--i\) - 1\) \* 24deg\)\)/.test(frames("o2-plate-mark")) && /rotate\(calc\(\(var\(--i\) \+ 1\) \* 24deg\)\)/.test(frames("o2-plate-mark")) && /translateY\(calc\(100% \+ 10px\)\)/.test(frames("o2-plate-line")) && /translateY\(calc\(-100% - 10px\)\)/.test(frames("o2-plate-line")));
ok("the drawing is in focus by the middle of its drawing, and softens and draws back as it goes", /\.0606%\{[^}]*scale\(1\.05\);filter:blur\(6px\)/.test(frames("o2-plate-wipe")) && /\.9091%\{filter:blur\(0px\)\}/.test(frames("o2-plate-wipe")) && /8\.5455%,to\{[^}]*scale\(\.97\);filter:blur\(8px\)/.test(frames("o2-plate-wipe")));
// The window is a quarter of the edge's picture. At rest it shows 37.5 to 62.5 percent of it, before 75 to 100, after 0 to
// 25. The edge that clears is 37.5 points ahead of the edge that draws, which is exactly one move of the window, and the
// going drawing starts 5.5 seconds after it came, so the two edges are one edge. Both moves take 1.5 seconds at one pace.
const pct = (t: number) => (t / 82.5) * 100;
ok("the edge that clears one archetype is the edge that draws the next", css.includes("linear-gradient(100deg,transparent 0,transparent 27%,#000000 35.5%,#000000 64.5%,transparent 73%,transparent 100%) 50% 0/400% 100% no-repeat") && 64.5 - 27 === 37.5 && 73 - 35.5 === 37.5 && /\.0606%\{[^}]*cubic-bezier\(\.4,0,\.2,1\)\}\.9091%/.test(frames("o2-plate-wipe")) && /6\.7273%\{[^}]*cubic-bezier\(\.4,0,\.2,1\)\}8\.5455%/.test(frames("o2-plate-wipe")) && Math.abs(pct(0.05) - 0.0606) < 1e-3 && Math.abs(pct(1.55) - 1.8788) < 1e-3 && Math.abs(pct(5.55) - 6.7273) < 1e-3 && Math.abs(pct(7.05) - 8.5455) < 1e-3);
// A going line is out of its window before the coming line of the row above enters, so two lines never touch.
ok("the old caption is gone before the new one rolls in", /^0%,\.6667%\{/.test(frames("o2-plate-line")) && /7\.0788%,to\{/.test(frames("o2-plate-line")) && Math.abs(pct(0.55) - 0.6667) < 1e-3 && Math.abs(pct(5.84) - 7.0788) < 1e-3 && 0.34 + 0.08 * 3 < 0.55 + 0.08 * 2);
ok("the going mark and the coming mark travel the same notch at the same pace, so one mark is seen to move on", (frames("o2-plate-mark").match(/cubic-bezier\(\.7,0,\.2,1\)/g) ?? []).length === 2 && /^0%\{/.test(frames("o2-plate-mark")) && /1\.4545%/.test(frames("o2-plate-mark")) && /6\.6667%/.test(frames("o2-plate-mark")) && /8\.1212%,to/.test(frames("o2-plate-mark")));
ok("the four lines of the caption roll one after another, 80 ms apart, each in its own window", (opening.match(/<span className="plate-line">/g) ?? []).length === 4 && css.includes(".plate-line>*{display:block;animation:o2-plate-line 82.5s linear infinite;animation-delay:calc(var(--d) + var(--k) * 80ms)}") && /\.plate-line\{--k:0;--g:0px;display:block;overflow:hidden;/.test(css) && [1, 2, 3].every((k) => new RegExp(`\\.plate-line:nth-last-child\\(${4 - k}\\)\\{--k:${k};`).test(css)));
ok("the glow comes from the drawing as it is drawn, so the edge never cuts it", /\.plate-art\{[^}]*filter:drop-shadow/.test(css) && /<span className="plate-art">\s*<span className="plate-wipe">\s*<i className="plate-beast"/.test(opening));
const plateCode = enhance.slice(enhance.indexOf("const plate = "), enhance.indexOf("// ---------- the guide."));
ok("a going archetype is off the plate before the beat and never takes the pointer from the one in view", css.includes("visibility:hidden;pointer-events:none;\n animation:o2-plate 82.5s linear infinite") && /\.plate-open\{[^}]*pointer-events:auto;/.test(css) && 7.06 < 5.5 + 1.6 && Math.abs((7.06 / 82.5) * 100 - 8.5576) < 1e-3);
ok("nothing new runs on a timer", (enhance.match(/setInterval|requestAnimationFrame/g) ?? []).length === 0 && plateCode.length > 200 && !/setTimeout/.test(plateCode));
ok("a hold stops everything on the plate at once, and off screen it rests", css.includes(".plate:is(.held,.resting),.plate:is(.held,.resting) li,.plate:is(.held,.resting) li *,.plate:is(.held,.resting) li:before{animation-play-state:paused}") && /plate\.classList\.toggle\("resting", !e\.isIntersecting\)/.test(enhance));
ok("a hold never freezes a change half way. It begins on the beat, once an archetype has settled", css.includes(".plate{--ps:1;--win-top:13.5cqi;") && css.includes("animation:o2-plate-beat 5.5s linear infinite;animation-delay:-.4s}") && css.includes("@keyframes o2-plate-beat{to{outline-offset:0}}") && /animationName === "o2-plate-beat"/.test(enhance) && /else if \(settled\(\)\) plate\.classList\.add\("held"\)/.test(enhance) && /on\(plate, "animationiteration", \(e\) => \{\s*if \(e\.target === plate\) hold\(\);/.test(enhance) && !/:hover li/.test(css));
ok("the pointer on the plate and the stop both ask for a hold", /on\(plate, "pointerenter"/.test(enhance) && /on\(plate, "pointerleave"/.test(enhance) && /stopped = !stopped;/.test(enhance));
ok("the stop is out of sight until the keyboard reaches it and names itself in words", css.includes(".plate-pause:focus-visible{opacity:1;pointer-events:auto}") && /<button className="plate-pause" type="button" data-state="playing" hidden>\s*Pause the motion\s*<\/button>/.test(opening) && /"Play the motion" : "Pause the motion"/.test(enhance));
ok("with reduced motion the plate rests on the first archetype, drawn whole", css.includes(",.plate li{animation:none!important}\n .plate,.plate li *,.plate li:before{animation:none!important}\n .plate li:first-child{visibility:visible}") && /\.plate-wipe\{[^}]*50% 0\/400% 100% no-repeat;/.test(css));

// A keyframes rule written inside the page scope is dropped by the build without a word, and the plate then shows nothing.
ok("the plate's keyframes stand at the top of the stylesheet, outside the page scope", css.indexOf("@keyframes o2-plate{") > 0 && css.indexOf("@keyframes o2-plate{") < css.indexOf(".o2{\n&{") && (css.match(/@keyframes o2-plate\{/g) ?? []).length === 1);
const top = css.slice(0, css.indexOf(".o2{\n&{"));
ok("all six of the plate's keyframes stand there", ["o2-plate", "o2-plate-glow", "o2-plate-wipe", "o2-plate-mark", "o2-plate-line", "o2-plate-beat"].every((n) => top.includes(`@keyframes ${n}{`)));
const nested = [...css.slice(css.indexOf(".o2{\n&{")).matchAll(/@keyframes ([\w-]+)/g)].map((m) => m[1]);
ok("no keyframes rule anywhere is written inside the page scope", css.indexOf(".o2{\n&{") > 0 && nested.length === 0, nested);

ok("the soft focus of a tall animal is not cut along the window's top and foot", css.includes(".plate-wipe{position:absolute;inset:-6cqi 0;display:grid;place-items:center;"));

// ---------- the cards, with less blank (Christina, Dec 22)
// 0.7 of a hundredth of the card's inner width for each of her pixels. Her widest animal is 107.5, so none passes 76
// percent of the width, at any size of card. At 1440 the inner width is 314.6, which makes it 2.2 times her first size.
const widest = Math.max(...Object.values(ANIMALS).map((a) => a.w));
ok("from 860 up the animal is measured against its card, about 2.2 times its first size at 1440, in her proportions", css.includes(".c-beast{grid-area:beast;align-self:center;display:block;width:calc(var(--bw) * .7cqi);height:45.4cqi;background:var(--acc);") && /\.arch-card\{[^}]*container-type:inline-size;/.test(css) && widest * 0.7 < 76 && Math.abs(0.7 * 3.146 - 2.2) < 0.01 && Math.abs(64.8 * 0.7 - 45.4) < 0.05);
ok("the card is as tall as what it holds, with a short breath above the foot", /\.arch-card\{[^}]*grid-template-rows:auto calc\(10px \+ 16 \* var\(--t\)\) auto auto auto minmax\(calc\(14px \+ 10 \* var\(--t\)\),1fr\) auto;/.test(css) && !/\.arch-card\{[^}]*aspect-ratio:371/.test(css));
ok("the cards of a row are one height", css.includes(".cards>li{display:grid}") && /\.arch-card\{[^}]*width:100%;align-self:stretch;/.test(css));
ok("the phone tiles keep their size", /@media\(max-width:859px\)\{[\s\S]*? \.c-beast\{align-self:end;width:calc\(var\(--bw\) \* \.5px \+ var\(--bw\) \* \.5 \* var\(--t\)\);height:calc\(var\(--bh\) \* \.5px \+ var\(--bh\) \* \.5 \* var\(--t\)\)\}/.test(css));
ok("one drawing of each animal serves the plate, the cards and the profiles", /url\(\/v2\/animals\/\$\{slug\}-l\.webp\)/.test(read("lib/animals.ts")) && fs.readdirSync(path.join(root, "public/v2/animals")).length === 15);

// ---------- the profile opens from the plate as from a card
ok("View profile on the plate opens the same profile as the card", /all\("\[data-read\], \[data-peek\]"\)/.test(enhance) && /Number\(b\.dataset\.read \?\? b\.dataset\.peek\)/.test(enhance));

console.log(failed ? `\n${failed} failed` : "\nall passed");
process.exit(failed ? 1 : 0);
