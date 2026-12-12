// OLG-518 acceptance check for the website. Run with
//   npx tsx scripts/checks/olg-518-one-door.ts
//
// Christina, Dec 12. The site no longer takes applications or reads an
// archetype. It shows one sample archetype and one way in, Find my trader
// type, which goes to beta.ologyapp.com/join carrying the referral code
// and campaign tags. Old links keep working.
//
// This reads the source and runs the link builder. The pages are looked
// at in a browser before a merge is asked for.

import fs from "node:fs";
import path from "node:path";
import { JOIN_LABEL, JOIN_URL } from "../../lib/site";
import { joinHref } from "../../lib/joinHref";
import { faqsList } from "../../lib/faqs";

const root = path.resolve(__dirname, "../..");
const read = (p: string) => fs.readFileSync(path.join(root, p), "utf8");
function walk(dir: string): string[] {
  const abs = path.join(root, dir);
  if (!fs.existsSync(abs)) return [];
  return fs.readdirSync(abs, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : /\.(ts|tsx|js)$/.test(e.name) ? [path.join(dir, e.name)] : []));
}
/** Source without its comments. A line comment starts the line or follows a space, so a web address is never cut. */
const bare = (s: string) => s.replace(/\{\/\*[\s\S]*?\*\/\}/g, "").replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|\s)\/\/[^\n]*/gm, "$1");

let failed = 0;
const ok = (name: string, pass: boolean, detail: unknown = "") => {
  if (!pass) failed++;
  console.log(pass ? "PASS" : "FAIL", name, pass ? "" : JSON.stringify(detail).slice(0, 300));
};

// ---------- one address, one label
ok("the one door is beta.ologyapp.com/join", JOIN_URL === "https://beta.ologyapp.com/join");
ok("the one label is Find my trader type", JOIN_LABEL === "Find my trader type");

// ---------- the link carries how the visitor came, and nothing else
const none = () => undefined;
const jar = (o: Record<string, string>) => (name: string) => o[name];
const q = (href: string) => new URL(href).searchParams;
ok("every link goes to the one door", [joinHref(none, ""), joinHref(jar({ ology_referral: "AB12CD34" }), "?utm_source=x")].every((h) => h.startsWith(`${JOIN_URL}?`)));
let h = joinHref(none, "?ref=AB12CD34&utm_source=instagram&utm_medium=social&utm_campaign=the_other_chart");
ok("a first visit from a campaign link carries its tags and referral code", q(h).get("ref") === "AB12CD34" && q(h).get("utm_source") === "instagram" && q(h).get("utm_medium") === "social" && q(h).get("utm_campaign") === "the_other_chart", h);
h = joinHref(jar({ ology_referral: "FIRST001", ology_utm: "utm_source=tiktok&utm_campaign=launch" }), "?ref=LATER002&utm_source=instagram");
ok("first touch wins, the kept cookie beats today's address", q(h).get("ref") === "FIRST001" && q(h).get("utm_source") === "tiktok" && q(h).get("utm_campaign") === "launch" && q(h).get("utm_medium") === null, h);
h = joinHref(jar({ ology_referral: "AB12CD34" }), "");
ok("an old referral link still credits the member who shared it", q(h).get("ref") === "AB12CD34", h);
h = joinHref(none, "");
ok("a visitor with no tags is marked as coming from the site", q(h).get("utm_source") === "website" && [...q(h).keys()].length === 1, h);
h = joinHref(none, "?utm_source=newsletter");
ok("a tagged visitor is never relabeled as the site", q(h).get("utm_source") === "newsletter", h);
h = joinHref(none, "?ref=%3Cscript%3E&email=a@b.co&name=Tess&utm_term=z&utm_content=y");
ok("nothing but the three tags and a well formed referral code is ever put on the link", [...q(h).keys()].join(",") === "utm_source" && !/email|name|script/i.test(h), h);
const link = bare(read("components/JoinLink.tsx"));
ok("the link is a plain link that works before any script runs", /useState\(JOIN_URL\)/.test(link) && /<a href=\{href\}/.test(link));

// ---------- the application and the generator are gone
const src = ["app", "components", "hooks", "lib"].flatMap(walk).filter((f) => !f.startsWith("components/baseline/"));
const all = src.map((f) => bare(read(f))).join("\n");
const page = bare(read("app/page.tsx"));
for (const [label, re] of [
  ["the waitlist route", /\/api\/waitlist/],
  ["the chart route", /\/astro\b/],
  ["the HubSpot form post", /hsforms\.com/],
  ["the engine address", /NEXT_PUBLIC_BACKEND_URL/],
  ["Apply for beta access", /Apply for beta access/i],
  ["You're on the list", /on the list/i],
  ["Invitations go out", /Invitations go out/i],
  ["small waves", /small waves/i],
  ["by invitation", /by invitation/i],
] as const) {
  const n = (all.match(new RegExp(re.source, re.flags + "g")) ?? []).length;
  ok(`sweep, ${label} appears 0 times outside the baseline form`, n === 0, n);
}
ok("the home page asks for no name, email or birth data", !/<input|<form|type="email"|setEmail|setNames|birth_date|dob/.test(page));
ok("the home page keeps nothing in the browser about a reading", !/localStorage|sessionStorage/.test(page));
ok("the baseline form is untouched in what it sends", /1cf0462f-7910-44d1-98d1-f06789f65c27/.test(read("components/baseline/BaselineForm.tsx")));

// ---------- the sample and the one way in
const sample = read("components/SampleArchetype.tsx");
ok("the sample is labeled as a sample", />Sample archetype</.test(sample));
ok("the sample carries the one way in", /<JoinLink className="btn-glass" \/>/.test(bare(sample)));
const synopsis = JSON.parse(read("components/synopsis.json")) as Record<string, { Tagline: string; Pills: string[] }>;
const name = sample.match(/archetype: "([^"]+)"/)?.[1] ?? "";
const tag = sample.match(/tagline: "([^"]+)"/)?.[1] ?? "";
ok("the sample's name, line and conditions match the card file the reveal reads", Boolean(synopsis[name]) && synopsis[name]!.Tagline === tag && synopsis[name]!.Pills.every((p) => sample.includes(`"${p}"`)), { name, tag });
for (const suffix of [".mp4", "Card.jpg"]) ok(`the sample's ${suffix} file is in public`, fs.existsSync(path.join(root, "public", name.replace(/\s+/g, "") + suffix)));
ok("the sample sits where the application sat, on desktop and phone", (page.match(/<SampleArchetype /g) ?? []).length === 2);
ok("the old anchor still lands on it", /id="perform"/.test(page) && page.indexOf('id="perform"') < page.indexOf("<SampleArchetype "));
ok("every way in on the home page is the one link", (page.match(/<JoinLink /g) ?? []).length === 4 && !/href="#perform"/.test(page));
const header = bare(read("components/SiteHeader.tsx"));
ok("and in the header of the other pages", (header.match(/<JoinLink /g) ?? []).length === 2 && !/href="\/#perform"[^>]*>\s*Apply/.test(header));
ok("referral and campaign capture still runs on the home page", /useReferralCapture\(\);/.test(page));
ok("Member login is still there", /href=\{LOGIN_URL\}/.test(page) && /href=\{LOGIN_URL\}/.test(header));

// ---------- the words
const faq = faqsList.find((f) => f.question === "How do I get in?")?.answer ?? "";
ok("How do I get in? names the one way in and no application", /Find my trader type/.test(faq) && /seats are limited/.test(faq) && !/apply|invitation is ready|waves/i.test(faq), faq);
const layout = read("app/layout.tsx");
ok("the search and share descriptions no longer say apply", (layout.match(/Find your trader type in the free beta\./g) ?? []).length === 3 && !/Apply/.test(layout));
const visible = [JOIN_LABEL, faq, ">Sample archetype<", "One of fifteen. Yours is read from your birth date, time, and place.", "Find your trader type.", "Ology reads your birth date, time, and place into one of fifteen archetypes. Here is one."];
ok("the new words follow the voice rules", visible.every((w) => !/[—–!]|\bpredict|\bforecast|\bsignal|win rate|price target/i.test(w) && !/OLOGY/.test(w)), visible);

console.log(failed === 0 ? "\nall passed" : `\n${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
