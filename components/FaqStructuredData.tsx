import { faqsList } from "@/lib/faqs";
import { SITE_URL } from "@/lib/site";
import { JsonLd } from "@/components/StructuredData";

// OLG-545. The questions are marked up only on the page that shows them,
// the home page. They used to ride along on Privacy and Terms too, where
// no question appears. One list for the page and for this (lib/faqs.ts).
export default function FaqStructuredData() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: faqsList.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      }}
    />
  );
}
