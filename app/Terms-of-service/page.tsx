import type { Metadata } from "next";
import { preload } from "react-dom";
import Enhance from "@/components/v2/Enhance";
import "../v2.css";
import Terms from "@/components/Terms";

// OLG-545. Its own title and its own canonical address.
export const metadata: Metadata = {
  title: "Terms of Service | Ology",
  description: "The terms that apply when you use the Ology website.",
  alternates: { canonical: "/Terms-of-service" },
};

export default function Page() {
  for (const font of ["recoleta-regular", "Satoshi-Regular", "Satoshi-Medium"]) {
    preload(`/fonts/${font}.woff2`, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  }
  return (
    <>
      <Terms />
      <Enhance />
    </>
  );
}
