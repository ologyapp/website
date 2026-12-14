// OLG-528. Security audit of Dec 13. Every page of the site carries the
// headers that stop another site from framing it, and the framework is
// past the releases with open advisories.
//
// Run: npx tsx scripts/checks/olg-528-security.ts

import fs from "node:fs";
import path from "node:path";
import { SECURITY_HEADERS, securityHeaderRules } from "../../lib/securityHeaders";

let failed = 0;
let count = 0;
const ok = (name: string, pass: boolean, got = "") => {
  count += 1;
  if (!pass) failed += 1;
  console.log(`${pass ? "ok  " : "FAIL"} ${name}${pass || !got ? "" : `  (${got})`}`);
};
const read = (p: string) => fs.readFileSync(p, "utf8");
const get = (key: string) => SECURITY_HEADERS.find((h) => h.key.toLowerCase() === key.toLowerCase())?.value ?? "";

ok("no site may frame the site, said both ways", get("Content-Security-Policy") === "frame-ancestors 'none'" && get("X-Frame-Options") === "DENY");
ok("files are read only as the type they declare", get("X-Content-Type-Options") === "nosniff");
ok("other sites learn the origin, never the page", get("Referrer-Policy") === "strict-origin-when-cross-origin");
ok("camera, microphone, location, payment and usb are off", ["camera=()", "microphone=()", "geolocation=()", "payment=()", "usb=()"].every((p) => get("Permissions-Policy").includes(p)));
ok("HTTPS only for two years", /^max-age=63072000\b/.test(get("Strict-Transport-Security")));
ok("the policy only limits framing, so no script, style, picture or video of the site is blocked by it", !/script-src|style-src|default-src|connect-src|img-src|media-src/.test(get("Content-Security-Policy")));

const config = read("next.config.ts");
const rules = securityHeaderRules();
ok("the one rule covers every address with the whole list", rules.length === 1 && rules[0]?.source === "/:path*" && rules[0]?.headers.length === SECURITY_HEADERS.length);
ok("the config returns that rule and keeps the short social addresses", /async headers\(\) \{\s*return securityHeaderRules\(\);\s*\}/.test(config) && /return socialRedirects\(\);/.test(config));

const used: string[] = [];
const walk = (dir: string) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name === "node_modules" || e.name === ".next" || e.name.startsWith(".")) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (/\.(ts|tsx)$/.test(e.name) && /navigator\.geolocation|getUserMedia\(|navigator\.usb|PaymentRequest\(|<iframe/.test(read(p))) used.push(p);
  }
};
for (const d of ["app", "components", "lib", "hooks"]) if (fs.existsSync(d)) walk(d);
ok("nothing on the site uses a turned off feature or frames a page", used.length === 0, used.join());

// The framework. 16.2.6 carried three advisories, open to 16.4.4.
const lock = JSON.parse(read("package-lock.json")) as { packages: Record<string, { version?: string }> };
const next = lock.packages["node_modules/next"]?.version ?? "0.0.0";
const [maj = 0, min = 0, pat = 0] = next.split(".").map(Number);
ok(`Next is past 16.4.4 (${next})`, maj > 16 || (maj === 16 && (min > 4 || (min === 4 && pat > 4))));
ok("package.json asks for the same Next the lockfile holds", JSON.parse(read("package.json")).dependencies.next === next);

console.log(`\n${count - failed} of ${count} passed`);
process.exit(failed ? 1 : 0);
