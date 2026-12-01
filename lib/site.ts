// Site state. The beta opened on Nov 30, so the site is live unless
// NEXT_PUBLIC_SITE_STATE is set to "prelaunch" in Vercel (OLG-425). Before
// that it was the other way round and the login links never showed, because
// the setting was never switched.
export const SITE_LIVE = process.env.NEXT_PUBLIC_SITE_STATE !== "prelaunch";

export const BETA_URL = "https://beta.ologyapp.com";
// Member login goes straight to the sign in form.
export const LOGIN_URL = `${BETA_URL}/signin`;
