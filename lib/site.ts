// Site state. The beta opened on Nov 30, so the site is live unless
// NEXT_PUBLIC_SITE_STATE is set to "prelaunch" in Vercel (OLG-425). It now
// only chooses the wording of the "How do I get in?" answer. The Member
// login links always show. Before, they waited on that setting being "live",
// it was never switched, and nobody saw them.
export const SITE_LIVE = process.env.NEXT_PUBLIC_SITE_STATE !== "prelaunch";

export const BETA_URL = "https://beta.ologyapp.com";
// Member login goes straight to the sign in form.
export const LOGIN_URL = `${BETA_URL}/signin`;
