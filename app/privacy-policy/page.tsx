import type { Metadata } from "next";
import Privacy from "@/components/privacyPolicy";

// OLG-545. Its own title and its own canonical address.
export const metadata: Metadata = {
  title: "Privacy Policy | Ology",
  description: "How Ology Intelligence, Inc. collects, uses and protects your information.",
  alternates: { canonical: "/privacy-policy" },
};

export default function Page() {
  return <Privacy />;
}
