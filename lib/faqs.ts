// One list for the page and for search metadata (FaqStructuredData).
//
// OLG-545 (Dec 17). The six questions of the v2 home page. The first
// answer opens with the ruled sentence, Ology is a behavioral timing engine
// for markets, built on financial astrology. `link` marks the words of an
// answer that the page turns into a link. The search metadata carries the
// plain sentence.
export type Faq = { id: string; question: string; answer: string; link?: { text: string; href: string } };

export const faqsList: Faq[] = [
  {
    id: "faq-0",
    question: "What is Ology?",
    answer:
      "Ology is a behavioral timing engine for markets, built on financial astrology. It brings your birth chart, the day’s planetary positions, market context and your own trading journal together so you can look for patterns in your decisions.",
  },
  {
    id: "faq-1",
    question: "What do I need for my reading?",
    answer:
      "Your birth date and birthplace. Add your birth time if you know it, or select unknown. You can read your archetype without any background in astrology.",
  },
  {
    id: "faq-2",
    question: "How are my archetype and Trade DNA different?",
    answer:
      "Your archetype describes your overall approach to trading. Trade DNA looks more closely at Risk, Pressure, Conviction, Discipline and Horizon. Two people who share an archetype can respond very differently to pressure.",
  },
  {
    id: "faq-3",
    question: "Who can join the beta?",
    // OLG-518 (Dec 12). One door. No application and no invitation needed.
    answer:
      "The beta is free for people 18 and older in the United States. Choose Find my trader archetype to create an account. Returning members can sign in on the same page.",
  },
  {
    id: "faq-4",
    question: "Does Ology tell me what to trade?",
    answer: "No. Your reading is for reflection and education. You decide what to trade and whether to act.",
  },
  {
    id: "faq-5",
    question: "How does Ology handle my birth details?",
    answer:
      "Ology treats birth details as sensitive personal information. The privacy policy explains what Ology collects and how it’s used.",
    link: { text: "privacy policy", href: "/privacy-policy" },
  },
];
