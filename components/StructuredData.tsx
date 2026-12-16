import { BETA_URL, SITE_URL } from "@/lib/site";

// OLG-545. One linked graph in place of three loose blocks. The company,
// the site and the product each carry an @id and point at one another, so
// a search engine or an AI assistant reads them as one thing called Ology
// and does not have to guess which Ology this is. Every sentence here was
// already on the site. No new claims, no ratings, no review counts.
export default function StructuredData() {
  const ORG = `${SITE_URL}/#organization`;
  const SITE = `${SITE_URL}/#website`;
  const APP = `${SITE_URL}/#software`;

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG,
        name: "Ology",
        legalName: "Ology Intelligence, Inc.",
        alternateName: ["Ology Intelligence", "ologyapp"],
        url: SITE_URL,
        logo: { "@type": "ImageObject", url: `${SITE_URL}/og-image.jpg`, width: 1200, height: 630 },
        email: "hello@ologyapp.com",
        sameAs: [
          "https://x.com/OlogyHQ",
          "https://www.instagram.com/ologyapp",
          "https://www.linkedin.com/company/ologyapp",
        ],
        description:
          "Ology is a behavioral timing engine for markets, built on financial astrology. It reads your Trade DNA against the current sky, market context, and your own record.",
        knowsAbout: ["Financial astrology", "Trading psychology", "Behavioral finance", "Market timing"],
      },
      {
        "@type": "WebSite",
        "@id": SITE,
        url: SITE_URL,
        name: "Ology",
        inLanguage: "en-US",
        publisher: { "@id": ORG },
      },
      {
        "@type": "SoftwareApplication",
        "@id": APP,
        name: "Ology",
        url: BETA_URL,
        applicationCategory: "FinanceApplication",
        operatingSystem: "Web",
        publisher: { "@id": ORG },
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
          description: "Free beta, limited seats",
        },
        description:
          "A personal archetype and Trade DNA, a daily timing read, a calendar of the sky beside the market, and a journal for your own record.",
      },
    ],
  };

  return <JsonLd data={graph} />;
}

// "<" is escaped so no text can ever close the script tag.
export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
