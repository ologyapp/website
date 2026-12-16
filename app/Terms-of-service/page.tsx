import type { Metadata } from "next";
import Terms from "@/components/Terms";

// OLG-545. Its own title and its own canonical address.
export const metadata: Metadata = {
  title: "Terms of Service | Ology",
  description: "The terms that apply when you use the Ology website.",
  alternates: { canonical: "/Terms-of-service" },
};

export default function Page() {
  return <Terms />;
}
