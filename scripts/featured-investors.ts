// OLG-545. The weekly look at which investor could take the rotating seat.
//
//   npm run featured                      prints this week's reading. Changes nothing.
//   npm run featured -- candidates.json   reads a list of candidates with their evidence.
//
// It never edits lib/featuredInvestors.ts and never publishes. A change to
// the page is a person editing `live` in a pull request Christina approves.
// The rule is written at the top of lib/featuredInvestors.ts.
//
// candidates.json is a list of { slug, archetypeApproved, evidence: [{ title,
// publisher, url, date }] }. The evidence is gathered by hand or by Hoshi
// from dated, independent sources, and is kept with the proposal.

import fs from "node:fs";
import path from "node:path";
import { FEATURED, type Evidence } from "../lib/featuredInvestors";
import { INVESTOR_POOL } from "../lib/investors";

type Candidate = { slug: string; archetypeApproved?: boolean; evidence?: Evidence[] };

const DAY = 86_400_000;
const today = process.env.FEATURED_TODAY ? new Date(process.env.FEATURED_TODAY) : new Date();
const monday = new Date(today.getTime() - ((today.getUTCDay() + 6) % 7) * DAY).toISOString().slice(0, 10);

export function judge(c: Candidate, now: Date) {
  const reasons: string[] = [];
  const inPool = INVESTOR_POOL.find((p) => p.slug === c.slug);
  if (!c.archetypeApproved) reasons.push("no approved archetype on record for the public page");
  if (!inPool) reasons.push("no public example in lib/investors.ts");
  const file = path.join(process.cwd(), "public/v2/portraits", `${c.slug}.jpg`);
  if (!fs.existsSync(file)) reasons.push("no cleared portrait in public/v2/portraits");
  if (inPool && !(inPool.photo.credit && inPool.photo.source && inPool.photo.license)) reasons.push("portrait credit, source or licence missing");
  const fresh = (c.evidence ?? []).filter((e) => {
    const age = (now.getTime() - new Date(e.date).getTime()) / DAY;
    return age >= 0 && age <= 14 && /^https:\/\//.test(e.url);
  });
  const publishers = new Set(fresh.map((e) => e.publisher.trim().toLowerCase()));
  if (publishers.size < 2) reasons.push(`current interest needs two independent dated sources inside 14 days, found ${publishers.size}`);
  if (FEATURED.live.includes(c.slug)) reasons.push("already on the page");
  return { slug: c.slug, qualifies: reasons.length === 0, reasons, evidence: fresh };
}

function main() {
  const file = process.argv[2];
  const candidates: Candidate[] = file ? JSON.parse(fs.readFileSync(file, "utf8")) : [];
  const seat = FEATURED.live[FEATURED.rotatingSeat];
  console.log(`Week of ${monday}. On the page now: ${FEATURED.live.join(", ")}.`);
  console.log(`The seat that may rotate holds ${seat}. Automatic publication is ${FEATURED.autoPublish ? "ON" : "off"}.`);
  console.log(`Public examples with a cleared portrait: ${INVESTOR_POOL.map((p) => p.slug).join(", ")}.`);
  if (candidates.length === 0) {
    console.log("No candidates were given. Nothing qualifies, the week is skipped and the page stays as it is.");
    return;
  }
  const read = candidates.map((c) => judge(c, today));
  for (const r of read) console.log(`${r.qualifies ? "QUALIFIES" : "does not qualify"}  ${r.slug}${r.reasons.length ? "  (" + r.reasons.join("; ") + ")" : ""}`);
  const pick = read.find((r) => r.qualifies);
  if (!pick) {
    console.log("Nothing qualifies. The week is skipped and the page stays as it is.");
    return;
  }
  const next = [...FEATURED.live];
  next[FEATURED.rotatingSeat] = pick.slug;
  console.log("\nProposal, for Christina to approve. Nothing has been changed.");
  console.log(JSON.stringify({ week: monday, out: seat, in: pick.slug, live: next, evidence: pick.evidence }, null, 2));
}

if (process.argv[1] && process.argv[1].includes("featured-investors")) main();
