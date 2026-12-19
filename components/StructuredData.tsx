import { SITE_URL } from "@/lib/site";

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
        logo: { "@type": "ImageObject", url: `${SITE_URL}/v2/brand/ology-mark-512.png`, width: 512, height: 512 },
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
        // OLG-545 (Dec 17). The product is a web application, and every
        // line here is on the home page. Free, in beta, for adults in the
        // United States.
        "@type": "WebApplication",
        "@id": APP,
        name: "Ology",
        url: SITE_URL,
        applicationCategory: "FinanceApplication",
        operatingSystem: "Web",
        browserRequirements: "Requires JavaScript",
        publisher: { "@id": ORG },
        isAccessibleForFree: true,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
          description: "Free beta for people 18 and older in the United States",
          eligibleRegion: { "@type": "Country", name: "United States" },
        },
        description:
          "Ology is a behavioral timing engine for markets, built on financial astrology. It brings your birth chart, the day’s planetary positions, market context and your own trading journal together so you can look for patterns in your decisions.",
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
