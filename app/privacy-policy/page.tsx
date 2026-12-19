import type { Metadata } from "next";
import { preload } from "react-dom";
import Enhance from "@/components/v2/Enhance";
import "../v2.css";
import Privacy from "@/components/privacyPolicy";

// OLG-545. Its own title and its own canonical address.
export const metadata: Metadata = {
  title: "Privacy Policy | Ology",
  description: "How Ology Intelligence, Inc. collects, uses and protects your information.",
  alternates: { canonical: "/privacy-policy" },
};

export default function Page() {
  for (const font of ["recoleta-regular", "Satoshi-Regular", "Satoshi-Medium"]) {
    preload(`/fonts/${font}.woff2`, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  }
  return (
    <>
      <Privacy />
      <Enhance />
    </>
  );
}
