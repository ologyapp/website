import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import StructuredData from "@/components/StructuredData";
import SiteAnalytics from "@/components/SiteAnalytics";
import MotionPrefs from "@/components/MotionPrefs";
import { SITE_URL } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const isVercelPreview =
  process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production";

// OLG-545 (Christina, Dec 16). Financial astrology is named as the field
// Ology works in, never as the product. Ology stays a behavioral timing engine.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Ology | Timing Intelligence for Modern Markets",
  description:
    "Ology is a behavioral timing engine for markets, built on financial astrology. It reads your Trade DNA against the current sky, market context, and your own record. Find your trader archetype in the free beta.",
  robots: isVercelPreview
    ? {
        index: false,
        follow: false,
      }
    : {
        index: true,
        follow: true,
      },

  // OLG-545. This canonical is the home page's. Every other page under
  // app/ must name its own, or it inherits this one and tells search
  // engines it is a copy of the home page (Privacy and Terms did until
  // Dec 16). scripts/checks/olg-545-seo.ts fails when a page forgets.
  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Ology | Timing Intelligence for Modern Markets",
    description:
      "Ology is a behavioral timing engine for markets, built on financial astrology. It reads your Trade DNA against the current sky, market context, and your own record. Find your trader archetype in the free beta.",
    url: SITE_URL,
    siteName: "Ology",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Ology",
      },
    ],
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Ology | Timing Intelligence for Modern Markets",
    description:
      "Ology is a behavioral timing engine for markets, built on financial astrology. It reads your Trade DNA against the current sky, market context, and your own record. Find your trader archetype in the free beta.",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} scroll-smooth h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {" "}
        <StructuredData />
        <MotionPrefs>{children}</MotionPrefs>
        <SiteAnalytics />
      </body>
    </html>
  );
}
