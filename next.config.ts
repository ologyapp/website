import type { NextConfig } from "next";
import { socialRedirects } from "./lib/socialLinks";

const nextConfig: NextConfig = {
  // OLG-525. The short addresses for the social profiles. The list lives
  // in lib/socialLinks.ts. permanent false means a 307, so a destination
  // can change later without a browser holding on to the old one.
  async redirects() {
    return socialRedirects();
  },
};

export default nextConfig;
