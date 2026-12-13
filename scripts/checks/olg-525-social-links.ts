// OLG-525 acceptance check. Run with
//   npx tsx scripts/checks/olg-525-social-links.ts
//
// Christina, Dec 13. Six short addresses for the social profiles, each a
// temporary server redirect to the one door with its platform and its
// founder or brand tag, from one list, with nothing in the way.
//
// This reads the list and the rules built from it. The answers themselves
// (status 307 and the Location line) are read from a running build before
// a merge is asked for.

import fs from "node:fs";
import path from "node:path";
import { JOIN_URL } from "../../lib/site";
import { SOCIAL_LINKS, SOCIAL_MEDIUM, socialDestination, socialRedirects } from "../../lib/socialLinks";

const root = path.resolve(__dirname, "../..");
let failed = 0;
const ok = (name: string, pass: boolean, detail: unknown = "") => {
  if (!pass) failed++;
  console.log(pass ? "PASS" : "FAIL", name, pass ? "" : JSON.stringify(detail).slice(0, 300));
};

// ---------- the six, exactly as ruled
const RULED: Record<string, string> = {
  "/christina": "https://beta.ologyapp.com/join?utm_source=instagram&utm_medium=organic_social&utm_campaign=founder_bio",
  "/archetype": "https://beta.ologyapp.com/join?utm_source=instagram&utm_medium=organic_social&utm_campaign=brand_bio",
  "/finstrology": "https://beta.ologyapp.com/join?utm_source=x&utm_medium=organic_social&utm_campaign=founder_bio",
  "/x": "https://beta.ologyapp.com/join?utm_source=x&utm_medium=organic_social&utm_campaign=brand_bio",
  "/ce": "https://beta.ologyapp.com/join?utm_source=linkedin&utm_medium=organic_social&utm_campaign=founder_bio",
  "/linkedin": "https://beta.ologyapp.com/join?utm_source=linkedin&utm_medium=organic_social&utm_campaign=brand_bio",
};
ok("there are exactly the six ruled addresses", SOCIAL_LINKS.map((l) => l.path).sort().join() === Object.keys(RULED).sort().join());
for (const link of SOCIAL_LINKS) ok(`${link.path} goes where it was ruled to go`, socialDestination(link) === RULED[link.path], socialDestination(link));
ok("every one lands on the one door", SOCIAL_LINKS.every((l) => socialDestination(l).startsWith(`${JOIN_URL}?`)));
ok("the tags are evergreen, platform, organic_social, and founder or brand", SOCIAL_MEDIUM === "organic_social" && SOCIAL_LINKS.every((l) => ["instagram", "x", "linkedin"].includes(l.source) && ["founder_bio", "brand_bio"].includes(l.campaign)));
ok("each platform has one founder and one brand address", ["instagram", "x", "linkedin"].every((s) => SOCIAL_LINKS.filter((l) => l.source === s).map((l) => l.campaign).sort().join() === "brand_bio,founder_bio"));
ok("no two addresses are the same, in any casing", new Set(SOCIAL_LINKS.map((l) => l.path.toLowerCase())).size === SOCIAL_LINKS.length);
ok("every address is one clean lowercase segment", SOCIAL_LINKS.every((l) => /^\/[a-z0-9]+$/.test(l.path)));

// ---------- the rules
const rules = socialRedirects();
ok("every rule is temporary, a 307, never cached for good", rules.every((r) => r.permanent === false && !("statusCode" in r)));
ok("two rules an address, the referral cookie one first", rules.length === 12 && SOCIAL_LINKS.every((l, i) => rules[i * 2]!.source === l.path && "has" in rules[i * 2]! && rules[i * 2 + 1]!.source === l.path && !("has" in rules[i * 2 + 1]!)));
ok("the plain rule lands exactly on the ruled address", SOCIAL_LINKS.every((l, i) => rules[i * 2 + 1]!.destination === RULED[l.path]));
const withCookie = rules.filter((r) => "has" in r) as Array<{ has: Array<{ type: string; key: string; value: string }>; missing: Array<{ type: string; key: string }>; destination: string }>;
ok("a kept referral code is added only when well formed, and only when the link has none", withCookie.every((r) => r.has[0]!.type === "cookie" && r.has[0]!.key === "ology_referral" && r.has[0]!.value === "(?<kept>[A-Za-z0-9]{4,16})" && r.missing[0]!.type === "query" && r.missing[0]!.key === "ref" && r.destination.endsWith("&ref=:kept")));
ok("no rule points back at this site, so there is no loop", rules.every((r) => /^https:\/\/beta\.ologyapp\.com\/join\?/.test(r.destination)));
ok("no third party is in the path", rules.every((r) => new URL(r.destination.replace(":kept", "X")).hostname === "beta.ologyapp.com"));
const config = fs.readFileSync(path.join(root, "next.config.ts"), "utf8").replace(/^\s*\/\/.*$/gm, "");
ok("the site's redirects are built from the one list and nothing else", /return socialRedirects\(\);/.test(config) && (config.match(/destination|source:/g) ?? []).length === 0);

// ---------- nothing already lives at these addresses
const taken = (dir: string) => (fs.existsSync(path.join(root, dir)) ? fs.readdirSync(path.join(root, dir)).map((n) => n.toLowerCase().replace(/\.[a-z0-9]+$/, "")) : []);
const names = SOCIAL_LINKS.map((l) => l.path.slice(1));
ok("no page of the site has one of these names", names.every((n) => !taken("app").includes(n)), taken("app"));
ok("no public file has one of these names", names.every((n) => !taken("public").includes(n)));
const proxy = fs.readFileSync(path.join(root, "proxy.ts"), "utf8");
ok("the proxy file does not handle any of them", names.every((n) => !new RegExp(`["'/]${n}["'/]`, "i").test(proxy)));
const sitemap = fs.readFileSync(path.join(root, "app/sitemap.ts"), "utf8");
ok("none is listed for search engines", names.every((n) => !new RegExp(`/${n}\\b`).test(sitemap)));

console.log(failed === 0 ? "\nall passed" : `\n${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
