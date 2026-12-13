// OLG-518. The link to the one door, carrying how the visitor came.
//
// A referral code and campaign tags are first touch. They were kept in
// two cookies when the visitor first landed (hooks/useReferralCapture),
// so they survive in-page navigation and a later visit. The tags on the
// address right now are the fallback, for the first paint of the first
// visit, before those cookies are written. Nothing else is ever added to
// the link. No name, no email, nothing typed on this site.

import { JOIN_URL } from "./site";

export const REFERRAL_COOKIE = "ology_referral";
export const UTM_COOKIE = "ology_utm";
const TAGS = ["utm_source", "utm_medium", "utm_campaign"] as const;

const clean = (v: string | null | undefined) => (v ?? "").trim().slice(0, 80);

/**
 * `cookies` is a lookup by name, `search` is the address's query string.
 * A visitor with no tags at all is marked as coming from the site, so the
 * beta can tell site visitors from people who typed its address.
 */
export function joinHref(cookies: (name: string) => string | undefined, search: string): string {
  const now = new URLSearchParams(search);
  const kept = new URLSearchParams(cookies(UTM_COOKIE) ?? "");
  const out = new URLSearchParams();

  const from = TAGS.some((k) => clean(kept.get(k))) ? kept : now;
  for (const k of TAGS) {
    const v = clean(from.get(k));
    if (v) out.set(k, v);
  }
  if (![...out.keys()].length) out.set("utm_source", "website");

  const ref = clean(cookies(REFERRAL_COOKIE)) || clean(now.get("ref"));
  if (/^[A-Za-z0-9-]{4,24}$/.test(ref)) out.set("ref", ref);

  return `${JOIN_URL}?${out.toString()}`;
}
