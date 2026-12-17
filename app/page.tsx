import type { Metadata } from "next";
import { preload } from "react-dom";
import HomePage from "@/components/v2/HomePage";
import Enhance from "@/components/v2/Enhance";
import FaqStructuredData from "@/components/FaqStructuredData";
import { ARCHETYPES } from "@/lib/archetypes";
import { SITE_URL } from "@/lib/site";
import "./v2.css";

// OLG-545 (Dec 17). The home page owns two searches, Ology and trader
// archetype. Its canonical is the bare www address (set in the layout and
// named again here so the page says so itself).
const TITLE = "Ology | Trader Archetypes and Financial Astrology";
const DESCRIPTION =
  "Ology is a behavioral timing engine for markets, built on financial astrology. Find your trader archetype from your birth chart in the free US beta.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: "Ology",
    type: "website",
    images: [{ url: "/v2/share-home.jpg", width: 1200, height: 630, alt: "A sample Ology trader archetype reading" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/v2/share-home.jpg"] },
};

export default function Page() {
  // The three faces the first screen is set in. Nothing else is asked for early.
  for (const font of ["recoleta-regular", "Satoshi-Regular", "Satoshi-Medium"]) {
    preload(`/fonts/${font}.woff2`, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  }
  // The texture behind the first archetype is the largest thing on a phone's
  // first screen, so it is asked for with the page.
  preload(`/v2/archetypes/${ARCHETYPES[0].slug}.webp`, { as: "image", fetchPriority: "high" });
  return (
    <>
      <FaqStructuredData />
      <HomePage />
      <Enhance />
    </>
  );
}
