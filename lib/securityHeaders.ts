// OLG-528. Response headers every page carries.
//
// Before this the site sent none of its own, so any site could load the
// beta inside a hidden frame and trick a signed in member into clicking
// (clickjacking). These are the ones that cannot change how the app looks
// or works. A full content security policy that lists every script and
// address the site may load is a larger change and is not part of this.
//
//   frame-ancestors 'none' and X-Frame-Options DENY   no site may frame the site.
//   nosniff                                           a file is only ever read as the type it says it is.
//   Referrer-Policy                                   other sites learn the address the member came from, never the page.
//   Permissions-Policy                                the site uses none of these, so no script in it can ask for them.
//   Strict-Transport-Security                         two years of HTTPS only, the value Vercel already sends on ologyapp.com.

export const SECURITY_HEADERS: ReadonlyArray<{ key: string; value: string }> = [
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
];

/** The one rule next.config.ts returns. Every address, the whole list. */
export function securityHeaderRules() {
  return [{ source: "/:path*", headers: [...SECURITY_HEADERS] }];
}
