import type { NextConfig } from "next";
import { socialRedirects } from "./lib/socialLinks";
import { securityHeaderRules } from "./lib/securityHeaders";

const nextConfig: NextConfig = {
  // OLG-525. The short addresses for the social profiles. The list lives
  // in lib/socialLinks.ts. permanent false means a 307, so a destination
  // can change later without a browser holding on to the old one.
  async redirects() {
    return socialRedirects();
  },
  // OLG-528. Security headers on every address. The list and the reason
  // for each one live in lib/securityHeaders.ts.
  async headers() {
    return securityHeaderRules();
  },
};

export default nextConfig;
