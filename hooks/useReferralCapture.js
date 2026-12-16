"use client";

import { useEffect } from "react";
import Cookies from "js-cookie";
import { firstTouchFromReferrer } from "../lib/firstTouch";

const COOKIE_NAME = "ology_referral";
export const UTM_COOKIE = "ology_utm";
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];

export default function useReferralCapture() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    // Referral, first touch wins.
    const ref = params.get("ref");
    if (ref && !Cookies.get(COOKIE_NAME)) {
      Cookies.set(COOKIE_NAME, ref, { expires: 30, sameSite: "lax" });
    }

    // Campaign tags, first touch wins, carried to the beta on the join link (lib/joinHref.ts).
    const utm = new URLSearchParams();
    for (const key of UTM_KEYS) {
      const value = params.get(key);
      if (value) utm.set(key, value);
    }
    // OLG-545. A visitor with no tags on the link is marked by the site
    // that sent them (a search engine, an AI assistant, another site), so
    // they do not reach the beta as plain "website". See lib/firstTouch.ts.
    if (![...utm.keys()].length) {
      const touch = firstTouchFromReferrer(document.referrer);
      if (touch) {
        utm.set("utm_source", touch.utm_source);
        utm.set("utm_medium", touch.utm_medium);
      }
    }
    if ([...utm.keys()].length && !Cookies.get(UTM_COOKIE)) {
      Cookies.set(UTM_COOKIE, utm.toString(), { expires: 30, sameSite: "lax" });
    }
  }, []);
}
