// OLG-525 (Christina, Dec 13). Clean addresses for the social profiles.
//
// A profile shows the address itself, so campaign tags in a bio clutter
// it. Each short address here is answered by the server with a temporary
// redirect (307, never cached for good) straight to the one door, with
// the tags added on the way. No page is shown in between.
//
// THIS IS THE ONE LIST. To change where an address goes, or add one, edit
// this table and nothing else. next.config.ts builds the redirects from it.
//
// The tags are evergreen. source is the platform, medium is always
// organic_social, and campaign says whose profile it is, founder_bio or
// brand_bio. They do not name a marketing campaign and never need to change.
//
// A referral code is kept. If the short address is opened with ?ref=CODE,
// or the visitor already holds a referral cookie from an earlier visit to
// this site, the code goes along to the door.

import { JOIN_URL } from "./site";
import { REFERRAL_COOKIE } from "./joinHref";

export type SocialLink = {
  /** The public address, after ologyapp.com. Lowercase, one segment. */
  path: string;
  /** Who uses it. For people reading this file, never sent anywhere. */
  profile: string;
  source: "instagram" | "x" | "linkedin";
  campaign: "founder_bio" | "brand_bio";
};

export const SOCIAL_MEDIUM = "organic_social";

export const SOCIAL_LINKS: SocialLink[] = [
  { path: "/christina", profile: "Christina, Instagram", source: "instagram", campaign: "founder_bio" },
  { path: "/archetype", profile: "Ology, Instagram", source: "instagram", campaign: "brand_bio" },
  { path: "/finstrology", profile: "Christina, X", source: "x", campaign: "founder_bio" },
  { path: "/x", profile: "Ology, X", source: "x", campaign: "brand_bio" },
  { path: "/ce", profile: "Christina, LinkedIn", source: "linkedin", campaign: "founder_bio" },
  { path: "/linkedin", profile: "Ology, LinkedIn", source: "linkedin", campaign: "brand_bio" },
];

/** Where a short address lands. */
export function socialDestination(link: SocialLink): string {
  return `${JOIN_URL}?utm_source=${link.source}&utm_medium=${SOCIAL_MEDIUM}&utm_campaign=${link.campaign}`;
}

/**
 * The redirect rules for next.config.ts. The referral cookie is the one the
 * home page writes (hooks/useReferralCapture).
 * Two per address. The first fires
 * only for a visitor who holds a referral cookie and whose link has no ref
 * of its own, and adds that code. The second is the plain one. A ref on
 * the link itself is passed through by Next as it is.
 */
export function socialRedirects() {
  return SOCIAL_LINKS.flatMap((link) => [
    {
      source: link.path,
      has: [{ type: "cookie" as const, key: REFERRAL_COOKIE, value: "(?<kept>[A-Za-z0-9]{4,16})" }],
      missing: [{ type: "query" as const, key: "ref" }],
      destination: `${socialDestination(link)}&ref=:kept`,
      permanent: false,
    },
    { source: link.path, destination: socialDestination(link), permanent: false },
  ]);
}
