"use client";

// OLG-545. The one script of the v2 pages.
//
// The pages are complete without it. This adds the movement (the wheel, the
// tabs, the header) and opens the dialogs that are already in the page. It
// also keeps how the visitor came (hooks/useReferralCapture), on the home
// page and on the guide alike, so a visitor who lands on the guide from a
// search or an AI answer is still known by that source at the door.

import { useEffect } from "react";
import useReferralCapture from "@/hooks/useReferralCapture";
import { enhance } from "./enhance";
import { rememberLanding } from "./JoinCta";

export default function Enhance() {
  useReferralCapture();
  useEffect(() => {
    rememberLanding();
    return enhance(document);
  }, []);
  return null;
}
