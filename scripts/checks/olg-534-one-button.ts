// OLG-534 acceptance check for the website. Run with
//   npx tsx scripts/checks/olg-534-one-button.ts
//
// Christina, Dec 14. Three things. The sample archetype card is gone from
// the trader type section and the one button sits under the words (the
// section was removed later the same day, OLG-535). Member
// login and Find my trader type (now Find my trader archetype, OLG-535)
// landed her on the same page, so there is
// one button. And the tape carries more cards.

import fs from "node:fs";
import path from "node:path";
import skyCards from "../../lib/skyCards.json";
import { AHEAD_CARDS, RECORD_DAYS, liveSkyCards, sortCards, statusOf, todayIndex } from "../../components/cardMeta";
import { cyclesCards } from "../../mockData";

const root = path.resolve(__dirname, "../..");
const read = (p: string) => fs.readFileSync(path.join(root, p), "utf8");
function walk(dir: string): string[] {
  const abs = path.join(root, dir);
  if (!fs.existsSync(abs)) return [];
  return fs.readdirSync(abs, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : /\.(ts|tsx|js|css)$/.test(e.name) ? [path.join(dir, e.name)] : []));
}
const bare = (s: string) => s.replace(/\{\/\*[\s\S]*?\*\/\}/g, "").replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|\s)\/\/[^\n]*/gm, "$1");

let failed = 0;
const ok = (name: string, pass: boolean, detail: unknown = "") => {
  if (!pass) failed++;
  console.log(pass ? "PASS" : "FAIL", name, pass ? "" : JSON.stringify(detail).slice(0, 300));
};

const src = ["app", "components", "hooks", "lib"].flatMap(walk);
const all = src.map((f) => bare(read(f))).join("\n");
// const page, the home page source, was read here for the section assertions retired below.

// ---------- one button
for (const [label, re] of [
  ["Member login", /member log ?in/i],
  // OLG-545 (Christina, Dec 17). Three sweeps are retired here. The v2 brief
  // brings Sign in back for a returning member and shows sample archetypes
  // on the wheel. What replaces them is asserted just below.
  ["the old sample card", /SampleArchetype|Here is one/],
] as const) {
  const n = (all.match(new RegExp(re.source, re.flags + "g")) ?? []).length;
  ok(`sweep, ${label} appears 0 times on the site`, n === 0, n);
}
ok("the sample card's file is gone", !fs.existsSync(path.join(root, "components/SampleArchetype.tsx")));
const outside = [...all.matchAll(/https:\/\/beta\.ologyapp\.com[^"'`\s]*/g)].map((m) => m[0]);
ok("the only beta addresses the site links are the one door and sign in", outside.length >= 1 && outside.every((u) => u === "https://beta.ologyapp.com" || u.startsWith("https://beta.ologyapp.com/join")), outside);
// OLG-545 (Dec 17). Sign in is a quiet link to the beta's own sign in page.
// Find my trader archetype stays the one primary button.
const site = read("lib/site.ts");
const home = bare(read("components/v2/HomePage.tsx"));
ok("Sign in goes to the beta's sign in page, from one address", /export const SIGNIN_URL = `\$\{BETA_URL\}\/signin`;/.test(site) && (all.match(/\/signin/g) ?? []).length === 1);
ok("Sign in appears twice on the home page, in the bar and in the phone menu, never as the primary button", (home.match(/href=\{SIGNIN_URL\}/g) ?? []).length === 2 && /className="glass small sign-in" href=\{SIGNIN_URL\}/.test(home) && /<div className="menu-end">[\s\S]*?<a href=\{SIGNIN_URL\}>Sign in<\/a>/.test(home) && !/<JoinCta[^>]*SIGNIN_URL/.test(home));

// ---------- the trader type section
// OLG-535 (Christina, Dec 14, half an hour on). The section itself is
// removed. The four assertions about its heading, its button and its
// phone are retired, and olg-535-archetype.ts holds that it is gone.

// ---------- the tape
type Card = { title: string; date_start: string; date_end: string; content: string; sky?: boolean; icon: string[] };
const at = (iso: string) => new Date(iso + "T09:30:00");
const tape = (iso: string) => sortCards([...liveSkyCards(at(iso)), ...cyclesCards], at(iso)) as Card[];
const count = (cards: Card[], now: Date, s: string) => cards.filter((c) => statusOf(c, now) === s).length;

const dec14 = tape("2026-12-14");
ok("the tape holds 30 cards on Dec 14, it held 17", dec14.length === 30 && cyclesCards.length === 16, dec14.length);
ok("14 of them are sky cards, 11 on the record, 2 in effect, 1 ahead", dec14.filter((c) => c.sky).length === 14 && count(dec14.filter((c) => c.sky), at("2026-12-14"), "RECORD") === 11 && count(dec14, at("2026-12-14"), "ACTIVE") === 2 && count(dec14, at("2026-12-14"), "AHEAD") === 1);
ok("every card is on the tape once", new Set(dec14.map((c) => `${c.date_start}|${c.title}`)).size === dec14.length);
ok("record first, then what is in effect, then what is ahead, each in date order", dec14.map((c) => statusOf(c, at("2026-12-14"))).join(",").replace(/(RECORD,)+/, "R,").replace(/(ACTIVE,)+/, "A,") === "R,A,AHEAD" && dec14.filter((c) => statusOf(c, at("2026-12-14")) === "RECORD").every((c, i, a) => i === 0 || a[i - 1].date_start <= c.date_start));
ok("the tape opens on the card nearest today", dec14[todayIndex(dec14, at("2026-12-14"))].title === "Jupiter retrograde in Leo.");

// A passed sky card stays for RECORD_DAYS, then leaves.
const sky = skyCards as Card[];
const moon = sky.find((c) => c.title === "Full Moon in Aries.")!;
const day = (iso: string, n: number) => new Date(new Date(iso + "T12:00:00Z").getTime() + n * 864e5).toISOString().slice(0, 10);
ok("a passed sky card stays on the record for 90 days and no longer", RECORD_DAYS === 90 && moon.date_end === "2026-09-26" && liveSkyCards(at(day(moon.date_end, 90))).includes(moon) && !liveSkyCards(at(day(moon.date_end, 91))).includes(moon));
ok("no more than six cards ahead", AHEAD_CARDS === 6 && liveSkyCards(at("2026-08-20")).filter((c) => statusOf(c, at("2026-08-20")) === "AHEAD").length <= 6);

// The two retrogrades that run past the file's year stay in effect until
// they turn direct. Before this they read as over on the day they began.
const jupiter = sky.find((c) => c.title === "Jupiter retrograde in Leo.")!;
const uranus = sky.find((c) => c.title === "Uranus retrograde in Gemini.")!;
ok("Jupiter retrograde runs Dec 12 to Apr 12, 2027", jupiter.date_start === "2026-12-12" && jupiter.date_end === "2027-04-12" && statusOf(jupiter, at("2027-04-12")) === "ACTIVE" && statusOf(jupiter, at("2027-04-13")) === "RECORD");
ok("Uranus retrograde runs Sep 10 to Feb 8, 2027", uranus.date_start === "2026-09-10" && uranus.date_end === "2027-02-08" && statusOf(uranus, at("2026-12-14")) === "ACTIVE" && statusOf(uranus, at("2027-02-09")) === "RECORD");
const builder = read("scripts/build-sky-cards.tsx");
ok("the builder holds those two turn dates and where they came from", /"Uranus\|2026-09-10": "2027-02-08"/.test(builder) && /"Jupiter\|2026-12-12": "2027-04-12"/.test(builder) && /Swiss Ephemeris/.test(builder));
ok("every other retrograde on the file closes on its own Direct row", sky.filter((c) => / retrograde in /.test(c.title) && c !== jupiter && c !== uranus).every((c) => c.date_end > c.date_start && c.date_end.startsWith("2026")));

// The card file itself.
ok("the card file holds 16 sky cards, each with a date, a title, words and glyphs", sky.length === 16 && sky.every((c) => /^\d{4}-\d\d-\d\d$/.test(c.date_start) && c.date_end >= c.date_start && /\.$/.test(c.title) && c.content.length > 30 && c.icon.length >= 2 && c.sky === true));
ok("the words on every sky card follow the voice rules", sky.every((c) => !/[—–!]|\bpredict|\bforecast|\bsignal|win rate|price target|OLOGY/i.test(c.title + " " + c.content)), sky.filter((c) => /[—–!]|\bpredict|\bforecast|\bsignal|win rate|price target|OLOGY/i.test(c.title + " " + c.content)).map((c) => c.title));
// Every sky card's words are the app's own line for that event, or the one ruled override.
const csv = read("data/sky-events-2026.csv");
ok("every sky card's words come from the app's events file", sky.every((c) => csv.includes(c.content) || /^Saturn holds retrograde from July 26 to December 10/.test(c.content)), sky.filter((c) => !csv.includes(c.content)).map((c) => c.title));

console.log(failed === 0 ? "\nall passed" : `\n${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
