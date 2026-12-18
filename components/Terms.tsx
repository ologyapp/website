// OLG-555. The words below are the approved text, unchanged. Only the layout
// moved, into components/v2/LegalPage.tsx (the Figma final website page).
import LegalPage, { type LegalSection } from "./v2/LegalPage";

const terms: LegalSection[] = [
  {
    title: "The one that matters most",
    content:
      "Ology is not an investment adviser, broker, or financial planner, and nothing in the service is financial, investment, tax, or legal advice. Ology provides behavioral self-knowledge and timing context for informational and educational purposes. We make no forecasts, no price predictions, and no trade recommendations, and nothing in the service should be read as one. Every trading and investment decision you make is yours alone, made at your own risk, and you should consult a licensed professional for advice specific to your situation. Markets involve risk, including the loss of principal, and past patterns, celestial or otherwise, do not determine future outcomes.",
  },

  {
    title: "What Ology is",
    content:
      "Ology generates a behavioral timing profile from your natal chart, provides a calendar of celestial and market context, offers a journal for your own record, and includes Ology Intelligence (OI), an AI layer that reflects your profile and record back to you. The interpretive framework draws on the astrological tradition. It is a lens for self-understanding, not a scientific instrument, and we do not claim natal astrology has predictive validity for individual outcomes. Our own materials say the same thing.",
  },

  {
    title: "Your account",
    content:
      "You must be at least 18 to use Ology. You are responsible for the accuracy of the information you provide, for keeping your credentials secure, and for activity under your account. One account per person. We may suspend or close accounts that violate these terms, abuse the service, or attempt to misuse OI or the engine.",
  },

  {
    title: "Your content",
    content:
      "Your journal entries, OI conversations, and profile inputs remain yours. You grant us the limited license needed to operate the service, store your content, display it back to you, and use it in aggregated, de-identified form to improve the product, as described in the Privacy Policy. We claim no other rights to it.",
  },

  {
    title: "Our content",
    content:
      "The Ology name, marks, engine, archetype framework, copy, and design are the property of Ology Intelligence, Inc. You may not copy, scrape, resell, reverse engineer, or build competing services from them. Your archetype card is yours to share anywhere, that is what it is for.",
  },

  {
    title: "Ology Intelligence (OI)",
    content:
      "Ology Intelligence (OI) is an AI system. It is designed and constrained never to give trade recommendations or predictions, and it can still be wrong, incomplete, or misread your situation. Do not treat its output as advice of any kind. If OI ever appears to recommend a trade or predict a market, that is a malfunction of the product, not a feature of it, and we ask you to report it to hello@ologyapp.com.",
  },

  {
    title: "Market data",
    content:
      "Market data in the service comes from third-party providers, may be delayed, and is provided as-is. Do not rely on it for time-sensitive trading decisions.",
  },

  {
    title: "Beta terms",
    content:
      "During beta, the service is provided free and as-is, features may change or break, data may be reset with notice, and access may be granted, staged, or withdrawn at our discretion. Beta access is a preview, not a promise of future terms or pricing.",
  },

  {
    title: "Disclaimers and limits",
    content:
      "The service is provided as-is and as-available, without warranties of any kind, express or implied, including merchantability, fitness for a particular purpose, and non-infringement. To the maximum extent permitted by law, Ology Intelligence, Inc. is not liable for indirect, incidental, special, consequential, or punitive damages, or for trading or investment losses of any kind, and our total liability for any claim is limited to the greater of one hundred dollars or the amount you paid us in the twelve months before the claim. Some jurisdictions do not allow certain limits, so parts of this section may not apply to you.",
  },

  {
    title: "Indemnity",
    content:
      "You agree to indemnify Ology Intelligence, Inc. against claims arising from your violation of these terms or your misuse of the service.",
  },

  {
    title: "Termination",
    content:
      "You can close your account at any time, and deletion of your data follows the Privacy Policy. We can suspend or terminate access for violations of these terms, with notice where practicable.",
  },

  {
    title: "Changes",
    content:
      "If these terms change materially, we will notify you by email or in the app before the change takes effect, and continued use after the effective date is acceptance.",
  },

  {
    title: "Governing law and disputes",
    content:
      "These terms are governed by the laws of the State of Tennessee, without regard to conflict of law rules, and disputes will be resolved in the state or federal courts of Hamilton County, Tennessee.",
  },

  {
    title: "Contact",
    content:
      "Ology Intelligence, Inc., Chattanooga, Tennessee. Privacy requests and questions to hello@ologyapp.com.",
  },
];

const INTRO =
  "These terms are the agreement between you and Ology Intelligence, Inc. when you use the Ology website and join the waitlist. By joining the waitlist, you accept them. The Ology app carries its own Terms of Service, shown when you create an account, and where the two differ those terms govern your use of the app. They are written to be understood, because a term you did not understand is a term we should not enforce.";

export default function Terms() {
  return <LegalPage title="Terms of Service" effective="Effective November 28, 2026" intro={INTRO} other={{ label: "Read the Privacy Policy", href: "/privacy-policy" }} jump={[2, 3, 8, 14]} sections={terms} />;
}
