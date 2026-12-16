import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// OLG-545. Every crawler may read the public site, search engines and the
// AI search crawlers alike. The first wave form and the short social
// addresses are kept out, they are not pages to find in search.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/baseline"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
