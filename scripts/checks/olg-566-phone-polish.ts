// OLG-566 acceptance check. Run with npx tsx scripts/checks/olg-566-phone-polish.ts
//
// Christina, Dec 20, from her iPhone. Safari's top and bottom bars should not show as bars, the archetype wheel should
// change gradually every few seconds on its own, and the Ology logo should always be visible, with Back to Ology gone.

import fs from "node:fs";
import path from "node:path";

const root = path.resolve(__dirname, "../..");
const read = (p: string) => fs.readFileSync(path.join(root, p), "utf8");
let failed = 0;
const ok = (name: string, pass: boolean, detail: unknown = "") => {
  if (!pass) failed++;
  console.log(pass ? "PASS" : "FAIL", name, pass ? "" : JSON.stringify(detail).slice(0, 300));
};

const layout = read("app/layout.tsx");
const globals = read("app/globals.css");
const css = read("app/v2.css");
const parts = read("components/v2/parts.tsx");
const home = read("components/v2/HomePage.tsx");
const enhance = read("components/v2/enhance.ts");
const code = (s: string) => s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "").replace(/\{\/\*[\s\S]*?\*\/\}/g, "");
const tsx = fs.readdirSync(path.join(root, "components/v2")).filter((f) => /\.tsx?$/.test(f)).map((f) => code(read(`components/v2/${f}`))).join("\n");

// ---------- Safari's bars
ok("theme-color is the page's ink, for older iPhones and Chrome on Android", /themeColor: "#0d1220"/.test(layout) && /export const viewport: Viewport/.test(layout));
ok("the canvas under an overscroll is ink", /html \{\s*background-color: #0d1220;\s*\}/.test(globals));
ok("an ink strip sits at the top and bottom edge of every page", /className="edge-tint edge-top" aria-hidden="true"/.test(layout) && /className="edge-tint edge-bottom" aria-hidden="true"/.test(layout));
const strips = globals.slice(globals.indexOf("@supports (-webkit-touch-callout: none)"), globals.indexOf("/* 2. Global body styles */"));
ok("the strips exist only on iOS, are never seen and take no taps", /\.edge-tint \{\s*display: none;\s*\}/.test(globals) && /position: fixed;/.test(strips) && /height: 12px;/.test(strips) && /background-color: #0d1220;/.test(strips) && /opacity: 0;/.test(strips) && /pointer-events: none;/.test(strips));
ok("neither strip carries a backdrop blur, which stops Safari sampling it", !/backdrop-filter/.test(strips));

// ---------- the wheel
ok("the wheel moves on every 5.5 seconds with a slower crossfade", /const DRIFT = 5500;/.test(enhance) && /setHero\(index \+ 1, 1, true\)/.test(enhance) && /\.drift \.example\.visible\{transition:opacity 1\.2s/.test(css));
ok("it holds for the pointer, the keyboard, a dialog, off screen and a hidden tab", /!playing \|\| hovered \|\| !onScreen \|\| doc\.hidden \|\| !!spec\.querySelector\(":focus-visible:not\(\.car-pause\)"\) \|\| chooser\.open \|\| read\.open \|\| menu\.open/.test(enhance) && /pointerType !== "mouse"\) return;/.test(enhance) && /visibilitychange/.test(enhance) && /new IntersectionObserver\(\(\[e\]\) => \{\s*onScreen = e\.isIntersecting;/.test(enhance));
ok("a step of its own is not announced to a screen reader", /if \(!auto\) status\.textContent/.test(enhance));
// OLG-572 (Christina, Dec 22). The visible button is gone. The stop stays for the keyboard and for screen readers, out of
// sight until focus reaches it, and now holds the turning bodies too.
ok("a pause, hidden until the script runs and out of sight until focus, names what it will do", /className="car-pause" type="button" data-state="playing" hidden>\s*Pause the motion\s*<\/button>/.test(home) && /toggle\.hidden = false;/.test(enhance) && /"Pause the motion" : "Play the motion"/.test(enhance) && /\.car-pause\{[^}]*opacity:0;pointer-events:none\}/.test(css) && css.includes(".car-pause:focus-visible{opacity:1;pointer-events:auto}"));
ok("reduced motion starts it paused", /let playing = !reduce\.matches;/.test(enhance));
ok("the timer is cleared when the page goes", /cleanups\.push\(\(\) => win\.clearTimeout\(tick\)\)/.test(enhance));

// ---------- the logo on every page
ok("no page says Back to Ology", !/Back to Ology/.test(tsx), (tsx.match(/.{40}Back to Ology.{10}/g) ?? []));
ok("the bar of the guide, library and legal pages is the logo and the one way in", /<Link className="home-mark" href="\/" aria-label="Ology home" prefetch=\{false\}>\s*<Wordmark \/>\s*<\/Link>\s*<JoinCta location=\{location\} className="glass small" \/>/.test(parts));
ok("the logo is never hidden at any width", !/\.backbar \.home-mark\{display:none\}/.test(css) && !/\.backbar \.wordmark\{[^}]*display:none/.test(css) && /\.backbar \.wordmark\{width:clamp\(80px,28vw,117px\)\}/.test(css));

console.log(failed ? `\n${failed} failed` : "\nall passed");
process.exit(failed ? 1 : 0);
