// Site state. The beta opened on Nov 30, so the site is live unless
// NEXT_PUBLIC_SITE_STATE is set to "prelaunch" in Vercel (OLG-425). It
// chose the wording of the "How do I get in?" answer until OLG-518 gave
// that answer one wording, and nothing reads it now.
export const SITE_LIVE = process.env.NEXT_PUBLIC_SITE_STATE !== "prelaunch";

// OLG-545. The one public address of this site. Vercel serves the site on
// www and sends the bare domain there (308), so every address the site
// tells a search engine about uses www. A canonical or sitemap on the bare
// domain points at an address that only redirects.
export const SITE_URL = "https://www.ologyapp.com";

export const BETA_URL = "https://beta.ologyapp.com";
// OLG-518 (Christina, Dec 12). One door. Every button on the site that
// brings someone in goes to this one address, with this one label. The
// site no longer takes applications or reads archetypes itself.
//
// OLG-534 (Christina, Dec 14). Member login is gone from the site. It and
// this button landed a signed in member on the same page, so there is one
// button. A member who is signed out taps Sign in on the page it opens.
export const JOIN_URL = `${BETA_URL}/join`;
// OLG-545 (Christina, Dec 17). Sign in is back on the site for a returning
// member, beside the one primary button. It goes to the beta's own sign in
// page. Find my trader archetype stays the one primary action.
export const SIGNIN_URL = `${BETA_URL}/signin`;
// OLG-535 (Christina, Dec 14). Archetype, never type, in every place the
// button or its words appear.
export const JOIN_LABEL = "Find my trader archetype";
