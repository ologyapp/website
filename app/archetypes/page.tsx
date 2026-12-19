import type { Metadata } from "next";
import { preload } from "react-dom";
import ArchetypesPage from "@/components/v2/ArchetypesPage";
import Enhance from "@/components/v2/Enhance";
import { JsonLd } from "@/components/StructuredData";
import { DIRECTORY, DIRECTORY_DESCRIPTION, DIRECTORY_MODIFIED, DIRECTORY_PUBLISHED, DIRECTORY_TITLE } from "@/lib/directory";
import { SITE_URL } from "@/lib/site";
import "../v2.css";

// OLG-555 (Christina, Dec 18), rebuilt as the card library in OLG-565 (Dec 19). The archetype directory, the page the
// Archetypes link in the navigation opens. Its own title, description, share
// picture and canonical address.
const PATH = "/archetypes";

export const metadata: Metadata = {
  title: DIRECTORY_TITLE,
  description: DIRECTORY_DESCRIPTION,
  alternates: { canonical: "/archetypes" },
  openGraph: {
    title: DIRECTORY_TITLE,
    description: DIRECTORY_DESCRIPTION,
    url: `${SITE_URL}${PATH}`,
    siteName: "Ology",
    type: "website",
    images: [{ url: "/v2/share-archetypes.jpg", width: 1200, height: 630, alt: "Meet the 15 trader archetypes, five of the Ology archetype cards" }],
  },
  twitter: { card: "summary_large_image", title: DIRECTORY_TITLE, description: DIRECTORY_DESCRIPTION, images: ["/v2/share-archetypes.jpg"] },
};

export default function Page() {
  for (const font of ["recoleta-regular", "Satoshi-Regular", "Satoshi-Medium"]) {
    preload(`/fonts/${font}.woff2`, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  }
  // What the page shows, and no more. The page, where it sits on the site,
  // and the list of fifteen names it prints.
  const url = `${SITE_URL}${PATH}`;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#webpage`,
        url,
        name: DIRECTORY_TITLE,
        description: DIRECTORY_DESCRIPTION,
        datePublished: DIRECTORY_PUBLISHED,
        dateModified: DIRECTORY_MODIFIED,
        inLanguage: "en-US",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        mainEntity: { "@id": `${url}#list` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Ology", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Trader archetypes", item: url },
        ],
      },
      {
        "@type": "ItemList",
        "@id": `${url}#list`,
        name: "The 15 Ology trader archetypes",
        numberOfItems: DIRECTORY.length,
        itemListElement: DIRECTORY.map((a, i) => ({ "@type": "ListItem", position: i + 1, name: a.name, description: a.tagline })),
      },
    ],
  };
  return (
    <>
      <JsonLd data={data} />
      <ArchetypesPage />
      <Enhance />
    </>
  );
}
