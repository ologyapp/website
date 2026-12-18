"use client";

// OLG-545. The one primary action, with a count of where it was pressed.
//
// The link itself is the site's existing one door link (JoinLink), so the
// referral code and first touch tags ride along exactly as before. The
// count is a page event in the site's own analytics, named join_click. It
// says which button (each name belongs to one page) and which page the
// visit began on. Two properties, the most Vercel keeps on the Pro plan.
// It is a press, never a signup. The beta counts a start only when Create
// account opens. Nothing about the person is sent.

import { track } from "@vercel/analytics";
import JoinLink from "@/components/JoinLink";

export type JoinLocation =
  | "header"
  | "hero"
  | "reading"
  | "archetypes"
  | "library"
  | "investor"
  | "close"
  | "guide_nav"
  | "guide_close"
  // OLG-555. The phone menu, the directory and the legal pages.
  | "menu"
  | "directory_nav"
  | "directory"
  | "directory_close"
  | "legal_nav";

const LANDING_KEY = "ology.landing";

/** The first page of this visit, path only. Kept in the tab and nowhere else. */
export function rememberLanding() {
  try {
    if (!sessionStorage.getItem(LANDING_KEY)) sessionStorage.setItem(LANDING_KEY, window.location.pathname);
  } catch {}
}

function landing(): string {
  try {
    return sessionStorage.getItem(LANDING_KEY) ?? window.location.pathname;
  } catch {
    return window.location.pathname;
  }
}

export default function JoinCta({
  location,
  className = "glass",
  children,
}: {
  location: JoinLocation;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <JoinLink
      className={className}
      onClick={() => {
        try {
          track("join_click", { location, landing: landing() });
        } catch {}
      }}
    >
      {children}
    </JoinLink>
  );
}
