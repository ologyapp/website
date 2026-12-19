// OLG-545. THE ONE LIST of pages this site wants found in search.
//
// The sitemap is built from it, and the check (scripts/checks/olg-545-seo.ts)
// makes sure every page here names its own canonical address. To add a
// public page, add its folder under app/, give it a title, a description
// and `alternates: { canonical: "<path>" }`, then add one row here.
//
// lastModified is the day the page's words last changed, set by hand.
// A search engine trusts the date only while it stays honest.

export type PublicPage = {
  path: string;
  lastModified: string;
  changeFrequency: "weekly" | "monthly";
  priority: number;
};

export const PUBLIC_PAGES: PublicPage[] = [
  { path: "/", lastModified: "2026-12-18", changeFrequency: "weekly", priority: 1 },
  // OLG-545 (Dec 17). The first public guide.
  { path: "/financial-astrology", lastModified: "2026-12-18", changeFrequency: "monthly", priority: 0.8 },
  // OLG-555 (Dec 18). The archetype directory.
  { path: "/archetypes", lastModified: "2026-12-18", changeFrequency: "monthly", priority: 0.8 },
  { path: "/privacy-policy", lastModified: "2026-11-28", changeFrequency: "monthly", priority: 0.3 },
  { path: "/Terms-of-service", lastModified: "2026-11-28", changeFrequency: "monthly", priority: 0.3 },
];
