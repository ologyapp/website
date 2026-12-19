// OLG-518 acceptance check for the website. Run with
//   npx tsx scripts/checks/olg-518-one-door.ts
//
// Christina, Dec 12. The site no longer takes applications or reads an
// archetype. It shows one way in, Find my trader archetype (the label
// was Find my trader type until Dec 14, OLG-535. The sample
// archetype beside it was removed on Dec 14, OLG-534), which goes to beta.ologyapp.com/join carrying the referral code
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
ok("the one label is Find my trader archetype", JOIN_LABEL === "Find my trader archetype");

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
// OLG-545 (Dec 17). The home page is the v2 page. Its markup is in
// components/v2/HomePage.tsx and app/page.tsx names its metadata.
const page = bare(read("components/v2/HomePage.tsx")) + bare(read("app/page.tsx"));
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

// ---------- the one way in
// OLG-534 (Christina, Dec 14). The sample archetype card and Member login
// are gone. Eleven assertions about them are retired here and their
// replacements are in olg-534-one-button.ts.
// OLG-535 (Christina, Dec 14). The trader type section is removed, so
// the assertion that its old anchor lands on it is retired. The four
// links left are the hero, the bar, the phone menu and the closing section.
// OLG-545 (Dec 17). Eight places on the v2 home page, the bar, the hero, the
// library twice (desktop and phone), the close, and the three dialogs. Each
// is JoinCta, which is JoinLink with a press count and nothing else.
const cta = bare(read("components/v2/JoinCta.tsx"));
// OLG-555 (Dec 18). Six on the home page itself, the bar of the opening, the
// library, the phone menu and the three dialogs, and a seventh in the closing
// invitation every page shares (components/v2/parts.tsx).
ok("every way in on the home page is the one link", (page.match(/<JoinCta /g) ?? []).length === 6 && /<JoinCta location=\{location\} className="glass" \/>/.test(bare(read("components/v2/parts.tsx"))) && /<JoinLink\b/.test(cta) && !/href=|joinHref|utm_/.test(cta) && !/href="#perform"/.test(page));
const header = bare(read("components/SiteHeader.tsx"));
ok("and in the header of the other pages", (header.match(/<JoinLink /g) ?? []).length === 2 && !/href="\/#perform"[^>]*>\s*Apply/.test(header));
// OLG-545 (Dec 17). The capture runs on the guide as well, so a visitor who
// lands there from a search or an AI answer keeps that source.
ok("referral and campaign capture still runs on the home page, and on the guide", /useReferralCapture\(\);/.test(read("components/v2/Enhance.tsx")) && /<Enhance \/>/.test(read("app/page.tsx")) && /<Enhance \/>/.test(read("app/financial-astrology/page.tsx")));

// ---------- the words
// OLG-545 (Dec 17). The v2 page asks it as Who can join the beta?
const faq = faqsList.find((f) => f.question === "Who can join the beta?")?.answer ?? "";
ok("Who can join the beta? names the one way in and no application", /Find my trader archetype/.test(faq) && /free for people 18 and older in the United States/.test(faq) && !/apply|invitation is ready|waves/i.test(faq), faq);
const layout = read("app/layout.tsx");
ok("the search and share descriptions no longer say apply", (layout.match(/Find your trader archetype in the free beta\./g) ?? []).length === 3 && !/Apply/.test(layout));
const visible = [JOIN_LABEL, faq, "Find your trader archetype in the free beta."];
ok("the new words follow the voice rules", visible.every((w) => !/[—–!]|\bpredict|\bforecast|\bsignal|win rate|price target/i.test(w) && !/OLOGY/.test(w)), visible);

console.log(failed === 0 ? "\nall passed" : `\n${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
