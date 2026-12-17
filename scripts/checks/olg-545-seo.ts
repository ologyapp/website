// OLG-545 acceptance check for the website. Run with
//   npx tsx scripts/checks/olg-545-seo.ts
//
// Technical search fixes, Dec 16. One public address (www) everywhere a
// search engine reads one. Every page names its own canonical. The sitemap
// is built from one list and carries dates. One h1, and the tape cards are
// not page headings. A visitor from search or an AI assistant keeps that
// source on the way to the beta.

import fs from "node:fs";
import path from "node:path";
import { SITE_URL, JOIN_URL } from "../../lib/site";
import { PUBLIC_PAGES } from "../../lib/publicPages";
import { firstTouchFromReferrer } from "../../lib/firstTouch";
import { joinHref } from "../../lib/joinHref";
import { faqsList } from "../../lib/faqs";
import sitemap from "../../app/sitemap";
import robots from "../../app/robots";

const root = path.resolve(__dirname, "../..");
const read = (p: string) => fs.readFileSync(path.join(root, p), "utf8");
function walk(dir: string): string[] {
  const abs = path.join(root, dir);
  if (!fs.existsSync(abs)) return [];
  return fs.readdirSync(abs, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : /\.(ts|tsx|js)$/.test(e.name) ? [path.join(dir, e.name)] : []));
}
const bare = (s: string) => s.replace(/\{\/\*[\s\S]*?\*\/\}/g, "").replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|\s)\/\/[^\n]*/gm, "$1");

let failed = 0;
const ok = (name: string, pass: boolean, detail: unknown = "") => {
  if (!pass) failed++;
  console.log(pass ? "PASS" : "FAIL", name, pass ? "" : JSON.stringify(detail).slice(0, 300));
};

// ---------- one public address
ok("the site's address is www, the one Vercel serves", SITE_URL === "https://www.ologyapp.com");
const files = ["app", "components", "lib", "hooks"].flatMap(walk);
const bareDomain = files.filter((f) => /https:\/\/ologyapp\.com/.test(bare(read(f))));
ok("sweep, the bare domain is written as an address 0 times", bareDomain.length === 0, bareDomain);
const layout = read("app/layout.tsx");
ok("metadata base and the share address come from SITE_URL", /metadataBase: new URL\(SITE_URL\)/.test(layout) && /url: SITE_URL,/.test(layout));

// ---------- sitemap and robots
const map = sitemap();
ok("the sitemap lists exactly the public pages", map.length === PUBLIC_PAGES.length && map.every((m) => m.url.startsWith(SITE_URL)));
ok("every sitemap row carries a date that is a real day, not in the future", map.every((m) => /^\d{4}-\d{2}-\d{2}$/.test(String(m.lastModified)) && new Date(String(m.lastModified)).getTime() <= Date.now() + 86400000), map);
ok("the home page row is the bare www address, no trailing slash", map[0].url === SITE_URL);
const rb = robots();
ok("robots points at the www sitemap and lets every crawler in", rb.sitemap === `${SITE_URL}/sitemap.xml` && JSON.stringify(rb.rules).includes('"allow":"/"'));
ok("robots blocks no AI or search crawler by name", !/GPTBot|OAI-SearchBot|ClaudeBot|PerplexityBot|Google-Extended|bingbot/i.test(bare(read("app/robots.ts"))));

// ---------- every page names its own canonical
const pages = walk("app").filter((f) => /page\.tsx$/.test(f) && f !== path.join("app", "page.tsx"));
const noCanonical = pages.filter((f) => !/alternates:\s*\{\s*canonical:\s*"\/[^"]+"/.test(read(f)));
ok(`every page besides home names its own canonical (${pages.length} pages)`, pages.length >= 3 && noCanonical.length === 0, noCanonical);
for (const page of PUBLIC_PAGES.filter((p) => p.path !== "/")) {
  const file = path.join("app", page.path.slice(1), "page.tsx");
  const src = fs.existsSync(path.join(root, file)) ? read(file) : "";
  ok(`${page.path} is a real page whose canonical is itself`, src.includes(`canonical: "${page.path}"`) && /title: /.test(src));
}
ok("a page kept out of search is not in the sitemap", !PUBLIC_PAGES.some((p) => p.path === "/baseline") && /index: false/.test(read("app/baseline/page.tsx")));

// ---------- headings
// OLG-545 (Dec 17). The home page is the v2 page. app/page.tsx names its
// metadata and its questions markup, components/v2/HomePage.tsx is its markup.
const page = bare(read("app/page.tsx"));
const home = bare(read("components/v2/HomePage.tsx"));
const carousel = bare(read("components/CardCarousel.tsx"));
ok("the home page has exactly one h1", (home.match(/<h1\b/g) ?? []).length === 1 && (bare(read("components/v2/GuidePage.tsx")).match(/<h1\b/g) ?? []).length === 1);
// The tape is off the v2 home page. Its carousel file is kept, unused, and still holds no h2.
ok("no tape card title is an h2 in the carousel", !/<h2\b/.test(carousel));

// ---------- structured data
const sd = read("components/StructuredData.tsx");
ok("one linked graph, company, site and product, each with an @id", /"@graph"/.test(sd) && ["#organization", "#website", "#software"].every((id) => sd.includes(id)));
ok("the questions are marked up on the home page only", !/FAQPage/.test(sd) && /FAQPage/.test(read("components/FaqStructuredData.tsx")) && /<FaqStructuredData \/>/.test(page) && !/FaqStructuredData/.test(layout));
ok("no rating or review is claimed", !/aggregateRating|reviewCount|ratingValue/.test(sd));

// ---------- financial astrology named as the field (ruled Dec 16)
const desc = layout.match(/Ology is a behavioral timing engine for markets, built on financial astrology\./g) ?? [];
ok("search and both share descriptions name financial astrology as the field", desc.length === 3);
ok("the old description is gone", !/timing engine for markets\. It reads your Trade DNA/.test(layout));
ok("structured data names it too", /built on financial astrology/.test(sd) && /knowsAbout/.test(sd));
const fa = faqsList.find((f) => f.id === "faq-0");
// OLG-545 (Dec 17). The first question is What is Ology? and its answer opens with the ruled sentence.
ok("the first answer opens with the ruled sentence, Ology the engine and financial astrology the field", !!fa && fa.question === "What is Ology?" && fa.answer.startsWith("Ology is a behavioral timing engine for markets, built on financial astrology."));
const allCopy = desc.join(" ") + JSON.stringify(faqsList);
ok("Ology is never called an astrology app", !/astrology (app|platform|tool)\b/i.test(allCopy));
ok("no banned word or em dash in the new copy", !/predictive|forecast|win rate|price target|\bsignal|\u2014/i.test(allCopy));
ok("no colon in the new answer", !/:/.test(fa?.answer ?? ":"));

// ---------- where a visitor came from
const t = firstTouchFromReferrer;
ok("Google search", JSON.stringify(t("https://www.google.com/")) === '{"utm_source":"google","utm_medium":"organic_search"}');
ok("Google in another country", t("https://www.google.co.uk/search")?.utm_source === "google");
ok("Bing", t("https://www.bing.com/search?q=x")?.utm_medium === "organic_search");
ok("ChatGPT is AI search", JSON.stringify(t("https://chatgpt.com/")) === '{"utm_source":"chatgpt","utm_medium":"ai_search"}');
ok("Gemini is AI search, not Google search", JSON.stringify(t("https://gemini.google.com/app")) === '{"utm_source":"gemini","utm_medium":"ai_search"}');
ok("Perplexity and Claude are AI search", t("https://www.perplexity.ai/search/abc")?.utm_medium === "ai_search" && t("https://claude.ai/chat/1")?.utm_source === "claude");
ok("Instagram's link wrapper is Instagram", JSON.stringify(t("https://l.instagram.com/?u=x")) === '{"utm_source":"instagram","utm_medium":"organic_social"}');
ok("any other site is a referral named by its host", JSON.stringify(t("https://www.astrodir.example/listing?id=9")) === '{"utm_source":"astrodir.example","utm_medium":"referral"}');
ok("Ology's own addresses and no linking site give nothing", t("https://beta.ologyapp.com/join") === null && t("https://www.ologyapp.com/") === null && t("") === null && t("not a url") === null);
ok("only the host is kept, never the search or the path", !JSON.stringify(t("https://www.google.com/search?q=private+words")).includes("private"));
// the tags reach the door
const kept = "utm_source=google&utm_medium=organic_search";
const href = joinHref((n) => (n === "ology_utm" ? kept : undefined), "");
ok("a visitor from Google reaches the door as google, organic_search", href === `${JOIN_URL}?utm_source=google&utm_medium=organic_search`, href);
ok("a visitor with no source is still marked website", joinHref(() => undefined, "") === `${JOIN_URL}?utm_source=website`);
const hook = read("hooks/useReferralCapture.js");
ok("campaign tags on the link win over the linking site", hook.indexOf("firstTouchFromReferrer(document.referrer)") > hook.indexOf("params.get(key)") && /if \(!\[\.\.\.utm\.keys\(\)\]\.length\) \{\s*const touch/.test(hook));

console.log(failed ? `\n${failed} FAILED` : "\nall passed");
process.exit(failed ? 1 : 0);
