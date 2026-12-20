import type { Metadata } from "next";
import { preload } from "react-dom";
import GuidePage from "@/components/v2/GuidePage";
import Enhance from "@/components/v2/Enhance";
import { JsonLd } from "@/components/StructuredData";
import { GUIDE_DESCRIPTION, GUIDE_HEADLINE, GUIDE_MODIFIED, GUIDE_PUBLISHED, GUIDE_QUESTIONS, GUIDE_TITLE } from "@/lib/guide";
import { SITE_URL } from "@/lib/site";
import "../v2.css";

// OLG-545 (Christina, Dec 16 and 17). The first public guide. Financial
// astrology is the field, Ology is the engine built on it. Its own title,
// description, share picture and canonical address.
const PATH = "/financial-astrology";

export const metadata: Metadata = {
  title: GUIDE_TITLE,
  description: GUIDE_DESCRIPTION,
  alternates: { canonical: "/financial-astrology" },
  openGraph: {
    title: GUIDE_TITLE,
    description: GUIDE_DESCRIPTION,
    url: `${SITE_URL}${PATH}`,
    siteName: "Ology",
    type: "article",
    publishedTime: GUIDE_PUBLISHED,
    modifiedTime: GUIDE_MODIFIED,
    images: [{ url: "/v2/share-guide.jpg", width: 1200, height: 630, alt: "Financial astrology for traders, an Ology guide, beside the northern sky from Cellarius’s 1708 star atlas" }],
  },
  twitter: { card: "summary_large_image", title: GUIDE_TITLE, description: GUIDE_DESCRIPTION, images: ["/v2/share-guide.jpg"] },
};

export default function Page() {
  for (const font of ["recoleta-regular", "Satoshi-Regular", "Satoshi-Medium"]) {
    preload(`/fonts/${font}.woff2`, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  }
  // What the page shows, and no more. The article, where it sits on the
  // site, and the four questions printed at its foot.
  const url = `${SITE_URL}${PATH}`;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: GUIDE_HEADLINE,
        description: GUIDE_DESCRIPTION,
        url,
        mainEntityOfPage: { "@id": `${url}#webpage` },
        image: `${SITE_URL}/v2/share-guide.jpg`,
        datePublished: GUIDE_PUBLISHED,
        dateModified: GUIDE_MODIFIED,
        inLanguage: "en-US",
        author: { "@id": `${SITE_URL}/#organization` },
        publisher: { "@id": `${SITE_URL}/#organization` },
        about: { "@type": "Thing", name: "Financial astrology" },
      },
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: GUIDE_TITLE,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Ology", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Financial astrology for traders", item: url },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        isPartOf: { "@id": `${url}#webpage` },
        mainEntity: GUIDE_QUESTIONS.map((q) => ({
          "@type": "Question",
          name: q.question,
          acceptedAnswer: { "@type": "Answer", text: q.answer },
        })),
      },
    ],
  };
  return (
    <>
      <JsonLd data={data} />
      <GuidePage />
      <Enhance />
    </>
  );
}
