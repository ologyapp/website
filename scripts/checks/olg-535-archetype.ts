// OLG-535 acceptance check for the website. Run with
//   npx tsx scripts/checks/olg-535-archetype.ts
//
// Christina, Dec 14. Two things. The Find your trader type section is
// removed from the home page. And everywhere else the word is archetype,
// never type. The button reads Find my trader archetype.

import fs from "node:fs";
import path from "node:path";
import { JOIN_LABEL, JOIN_URL } from "../../lib/site";
import { faqsList } from "../../lib/faqs";

const root = path.resolve(__dirname, "../..");
const read = (p: string) => fs.readFileSync(path.join(root, p), "utf8");
function walk(dir: string): string[] {
  const abs = path.join(root, dir);
  if (!fs.existsSync(abs)) return [];
  return fs.readdirSync(abs, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : /\.(ts|tsx|js|css|json)$/.test(e.name) ? [path.join(dir, e.name)] : []));
}
const bare = (s: string) => s.replace(/\{\/\*[\s\S]*?\*\/\}/g, "").replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|\s)\/\/[^\n]*/gm, "$1");

let failed = 0;
const ok = (name: string, pass: boolean, detail: unknown = "") => {
  if (!pass) failed++;
  console.log(pass ? "PASS" : "FAIL", name, pass ? "" : JSON.stringify(detail).slice(0, 300));
};

const files = ["app", "components", "hooks", "lib"].flatMap(walk);
const all = files.map((f) => bare(read(f))).join("\n");
// OLG-545 (Dec 17). The home page is the v2 page (components/v2/HomePage.tsx).
const page = bare(read("components/v2/HomePage.tsx"));
const header = bare(read("components/SiteHeader.tsx"));

// ---------- archetype, never type
const hits = (re: RegExp) => files.filter((f) => re.test(bare(read(f))));
ok("sweep, trader type appears 0 times on the site", hits(/trader[\s-]*types?\b/i).length === 0, hits(/trader[\s-]*types?\b/i));
ok("sweep, no other type of trader or investor wording", hits(/\b(your|my|a|which|what) (trading |investor |investing )?type\b/i).length === 0, hits(/\b(your|my|a|which|what) (trading |investor |investing )?type\b/i));
ok("the one button reads Find my trader archetype", JOIN_LABEL === "Find my trader archetype" && JOIN_URL === "https://beta.ologyapp.com/join");
ok("the button's words are written in one place only", (all.match(/Find my trader archetype/g) ?? []).length === 2 && /export const JOIN_LABEL = "Find my trader archetype"/.test(read("lib/site.ts")));
const layout = read("app/layout.tsx");
ok("the search and both share descriptions say archetype", (layout.match(/Find your trader archetype in the free beta\./g) ?? []).length === 3);
const faq = faqsList.find((f) => f.question === "Who can join the beta?")?.answer ?? "";
ok("Who can join the beta? names the button by its words", /Choose Find my trader archetype to create an account\./.test(faq));
// Found on the way. The Dec 13 ruling took the invite code off every surface.
ok("no answer on the site mentions an invite code", faqsList.every((f) => !/invite|code you were/i.test(f.question + f.answer)), faq);
ok("the answer still tells a member where to sign in", /Returning members can sign in on the same page\./.test(faq));

// ---------- the section is removed
for (const [label, re] of [
  ["the section's anchor", /id="perform"/],
  ["its heading", /Find your trader/],
  ["its line", /reads your birth date, time, and place into one of/],
  ["its phone and reel", /PhoneFrame|LazyVideo|archetypereel/],
  ["its scroll hooks", /formRef|showForm/],
  ["its menu link", /Perform|"perform"|#perform/],
] as const) {
  const n = (page + header).match(new RegExp(re.source, "g"))?.length ?? 0;
  ok(`sweep, ${label} appears 0 times on the home page and the header`, n === 0, n);
}
ok("the reel and its player are out of the site", !fs.existsSync(path.join(root, "components/LazyVideo.tsx")) && !fs.existsSync(path.join(root, "public/archetypereel3.mp4")) && !fs.existsSync(path.join(root, "public/archetypereel3-poster.webp")));
// OLG-545 (Dec 17). Align, Decode and Ask were the sections of the old home
// page. Five assertions about them are retired. The v2 menu is asserted in
// their place, and the header of Privacy and Terms follows it.
const inPage = [...page.matchAll(/<a href="#(\w+)"/g)].map((m) => m[1]);
// OLG-555 (Dec 18). The menu is one list, used by the bar and by the phone
// menu. Archetypes now opens the directory page.
const nav = [...page.matchAll(/\{ href: "([^"]+)", label: "([^"]+)" \}/g)].map((m) => `${m[2]}>${m[1]}`);
ok("the home menu lists Inside Ology, Archetypes, Investor profiles, Financial astrology and FAQ", nav.join() === "Inside Ology>#inside,Archetypes>/archetypes,Investor profiles>#library,Financial astrology>/financial-astrology,FAQ>#faq", nav);
ok("every in-page menu link has a section to land on", [...nav.map((n) => n.split(">")[1]).filter((h) => h.startsWith("#")).map((h) => h.slice(1)), ...inPage].every((id) => page.includes(`id="${id}"`)), inPage);
const menus = [...header.matchAll(/\{ label: "([\w ]+)", id: "(\w+)" \}/g)].map((m) => m[2]);
ok("the header of Privacy and Terms links only to sections the home page has", menus.length === 3 && menus.every((id) => page.includes(`id="${id}"`)), menus);
ok("six ways in on the home page and one in its shared closing, two in the old header", (page.match(/<JoinCta /g) ?? []).length === 6 && (header.match(/<JoinLink /g) ?? []).length === 2);

console.log(failed === 0 ? "\nall passed" : `\n${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
