// OLG-545. Where a visitor with no campaign tags came from.
//
// Until now a person who found the site in a search engine, or was sent by
// an AI assistant or another site, reached the beta marked only as
// "website", the same as someone who typed the address. The place they
// came from was lost at the site's door. This reads the linking site once,
// on the first visit, and turns it into the same three tags a campaign
// link carries, so search and AI search show up as their own sources in
// the signup counts.
//
// Only the host of the linking site is read. Never the full address, never
// a search term. Pure, so the check can run it.

const SEARCH: Array<[RegExp, string]> = [
  [/(^|\.)google\.[a-z.]+$/, "google"],
  [/(^|\.)bing\.com$/, "bing"],
  [/(^|\.)duckduckgo\.com$/, "duckduckgo"],
  [/(^|\.)search\.yahoo\.com$/, "yahoo"],
  [/(^|\.)search\.brave\.com$/, "brave"],
  [/(^|\.)ecosia\.org$/, "ecosia"],
  [/(^|\.)kagi\.com$/, "kagi"],
  [/(^|\.)startpage\.com$/, "startpage"],
];

const AI: Array<[RegExp, string]> = [
  [/(^|\.)chatgpt\.com$/, "chatgpt"],
  [/(^|\.)chat\.openai\.com$/, "chatgpt"],
  [/(^|\.)perplexity\.ai$/, "perplexity"],
  [/(^|\.)claude\.ai$/, "claude"],
  [/(^|\.)gemini\.google\.com$/, "gemini"],
  [/(^|\.)copilot\.microsoft\.com$/, "copilot"],
  [/(^|\.)you\.com$/, "you"],
  [/(^|\.)phind\.com$/, "phind"],
];

const SOCIAL: Array<[RegExp, string]> = [
  [/(^|\.)instagram\.com$/, "instagram"],
  [/(^|\.)facebook\.com$/, "facebook"],
  [/(^|\.)linkedin\.com$/, "linkedin"],
  [/(^|\.)lnkd\.in$/, "linkedin"],
  [/^t\.co$/, "x"],
  [/(^|\.)x\.com$/, "x"],
  [/(^|\.)twitter\.com$/, "x"],
  [/(^|\.)reddit\.com$/, "reddit"],
  [/(^|\.)youtube\.com$/, "youtube"],
  [/(^|\.)tiktok\.com$/, "tiktok"],
  [/(^|\.)threads\.(net|com)$/, "threads"],
  [/(^|\.)substack\.com$/, "substack"],
];

export type FirstTouch = { utm_source: string; utm_medium: string };

/**
 * The tags for a linking site, or null when there is none worth keeping
 * (no linking site, or one of Ology's own addresses).
 */
export function firstTouchFromReferrer(referrer: string): FirstTouch | null {
  let host = "";
  try {
    host = referrer ? new URL(referrer).hostname.toLowerCase().replace(/^www\./, "") : "";
  } catch {
    return null;
  }
  if (!host || !host.includes(".")) return null;
  if (host === "ologyapp.com" || host.endsWith(".ologyapp.com") || host.endsWith(".vercel.app")) return null;

  // AI first. gemini.google.com is an assistant, and it also matches google.
  for (const [re, name] of AI) if (re.test(host)) return { utm_source: name, utm_medium: "ai_search" };
  for (const [re, name] of SEARCH) if (re.test(host)) return { utm_source: name, utm_medium: "organic_search" };
  for (const [re, name] of SOCIAL) if (re.test(host)) return { utm_source: name, utm_medium: "organic_social" };
  return { utm_source: host.replace(/[^a-z0-9.-]/g, "").slice(0, 60), utm_medium: "referral" };
}
