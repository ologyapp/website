// Site state. The beta opened on Nov 30, so the site is live unless
// NEXT_PUBLIC_SITE_STATE is set to "prelaunch" in Vercel (OLG-425). It
// chose the wording of the "How do I get in?" answer until OLG-518 gave
// that answer one wording, and nothing reads it now. The Member login
// links always show. Before, they waited on that setting being "live",
// it was never switched, and nobody saw them.
export const SITE_LIVE = process.env.NEXT_PUBLIC_SITE_STATE !== "prelaunch";

export const BETA_URL = "https://beta.ologyapp.com";
// Member login goes straight to the sign in form.
export const LOGIN_URL = `${BETA_URL}/signin`;

// OLG-518 (Christina, Dec 12). One door. Every button on the site that
// brings someone in goes to this one address, with this one label. The
// site no longer takes applications or reads archetypes itself.
export const JOIN_URL = `${BETA_URL}/join`;
export const JOIN_LABEL = "Find my trader type";
