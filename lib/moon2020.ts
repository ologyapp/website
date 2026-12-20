// OLG-565. Every new and full moon of 2020 and the S&P 500 session it falls on.
//
// Times. Universal Time, to the minute, as listed in NASA's phase tables
// (Espenak, Phases of the Moon 2001 to 2100).
// Sessions. A phase before the 4 p.m. New York close counts on that day's
// session. A phase after the close, or on a day the market was shut, counts
// on the next session. None of the 25 falls within 45 minutes of a close, so
// the rounding of a time cannot move it to another session.
// Changes. Close to close, the session's close against the one before it,
// from S&P Dow Jones Indices' daily closing levels (FRED series SP500).

export type Phase = "new" | "full";
export type MoonDay = { phase: Phase; utc: string; session: string; prior: string };

export const MOONS_2020: MoonDay[] = [
  { phase: "full", utc: "2020-01-10T19:21Z", session: "2020-01-10", prior: "2020-01-09" },
  { phase: "new", utc: "2020-01-24T21:42Z", session: "2020-01-27", prior: "2020-01-24" },
  { phase: "full", utc: "2020-02-09T07:33Z", session: "2020-02-10", prior: "2020-02-07" },
  { phase: "new", utc: "2020-02-23T15:32Z", session: "2020-02-24", prior: "2020-02-21" },
  { phase: "full", utc: "2020-03-09T17:48Z", session: "2020-03-09", prior: "2020-03-06" },
  { phase: "new", utc: "2020-03-24T09:28Z", session: "2020-03-24", prior: "2020-03-23" },
  { phase: "full", utc: "2020-04-08T02:35Z", session: "2020-04-08", prior: "2020-04-07" },
  { phase: "new", utc: "2020-04-23T02:26Z", session: "2020-04-23", prior: "2020-04-22" },
  { phase: "full", utc: "2020-05-07T10:45Z", session: "2020-05-07", prior: "2020-05-06" },
  { phase: "new", utc: "2020-05-22T17:39Z", session: "2020-05-22", prior: "2020-05-21" },
  { phase: "full", utc: "2020-06-05T19:12Z", session: "2020-06-05", prior: "2020-06-04" },
  { phase: "new", utc: "2020-06-21T06:41Z", session: "2020-06-22", prior: "2020-06-19" },
  { phase: "full", utc: "2020-07-05T04:44Z", session: "2020-07-06", prior: "2020-07-02" },
  { phase: "new", utc: "2020-07-20T17:33Z", session: "2020-07-20", prior: "2020-07-17" },
  { phase: "full", utc: "2020-08-03T15:59Z", session: "2020-08-03", prior: "2020-07-31" },
  { phase: "new", utc: "2020-08-19T02:42Z", session: "2020-08-19", prior: "2020-08-18" },
  { phase: "full", utc: "2020-09-02T05:22Z", session: "2020-09-02", prior: "2020-09-01" },
  { phase: "new", utc: "2020-09-17T11:00Z", session: "2020-09-17", prior: "2020-09-16" },
  { phase: "full", utc: "2020-10-01T21:05Z", session: "2020-10-02", prior: "2020-10-01" },
  { phase: "new", utc: "2020-10-16T19:31Z", session: "2020-10-16", prior: "2020-10-15" },
  { phase: "full", utc: "2020-10-31T14:49Z", session: "2020-11-02", prior: "2020-10-30" },
  { phase: "new", utc: "2020-11-15T05:07Z", session: "2020-11-16", prior: "2020-11-13" },
  { phase: "full", utc: "2020-11-30T09:30Z", session: "2020-11-30", prior: "2020-11-27" },
  { phase: "new", utc: "2020-12-14T16:17Z", session: "2020-12-14", prior: "2020-12-11" },
  { phase: "full", utc: "2020-12-30T03:28Z", session: "2020-12-30", prior: "2020-12-29" },
];

/**
 * S&P 500 daily closes from FRED, series SP500 (S&P Dow Jones Indices),
 * https://fred.stlouisfed.org/series/SP500, read Dec 20, 2026. Only the 50
 * sessions the 25 phases need, each the close of the session and the one
 * before it.
 */
export const CLOSES_PROVISIONAL = false;
export const CLOSES: Record<string, number> = {
  "2020-01-09": 3274.70,
  "2020-01-10": 3265.35,
  "2020-01-24": 3295.47,
  "2020-01-27": 3243.63,
  "2020-02-07": 3327.71,
  "2020-02-10": 3352.09,
  "2020-02-21": 3337.75,
  "2020-02-24": 3225.89,
  "2020-03-06": 2972.37,
  "2020-03-09": 2746.56,
  "2020-03-23": 2237.40,
  "2020-03-24": 2447.33,
  "2020-04-07": 2659.41,
  "2020-04-08": 2749.98,
  "2020-04-22": 2799.31,
  "2020-04-23": 2797.80,
  "2020-05-06": 2848.42,
  "2020-05-07": 2881.19,
  "2020-05-21": 2948.51,
  "2020-05-22": 2955.45,
  "2020-06-04": 3112.35,
  "2020-06-05": 3193.93,
  "2020-06-19": 3097.74,
  "2020-06-22": 3117.86,
  "2020-07-02": 3130.01,
  "2020-07-06": 3179.72,
  "2020-07-17": 3224.73,
  "2020-07-20": 3251.84,
  "2020-07-31": 3271.12,
  "2020-08-03": 3294.61,
  "2020-08-18": 3389.78,
  "2020-08-19": 3374.85,
  "2020-09-01": 3526.65,
  "2020-09-02": 3580.84,
  "2020-09-16": 3385.49,
  "2020-09-17": 3357.01,
  "2020-10-01": 3380.80,
  "2020-10-02": 3348.44,
  "2020-10-15": 3483.34,
  "2020-10-16": 3483.81,
  "2020-10-30": 3269.96,
  "2020-11-02": 3310.24,
  "2020-11-13": 3585.15,
  "2020-11-16": 3626.91,
  "2020-11-27": 3638.35,
  "2020-11-30": 3621.63,
  "2020-12-11": 3663.46,
  "2020-12-14": 3647.49,
  "2020-12-29": 3727.04,
  "2020-12-30": 3732.04,
};

export type MoonRow = MoonDay & { close: number; prev: number; change: number };

export const ROWS_2020: MoonRow[] = MOONS_2020.map((m) => {
  const close = CLOSES[m.session];
  const prev = CLOSES[m.prior];
  if (close == null || prev == null) throw new Error(`No close for ${m.session} or ${m.prior}`);
  return { ...m, close, prev, change: (close / prev - 1) * 100 };
});

export type View = "year" | "march" | "rest";
export const inView = (r: MoonRow, v: View) => (v === "year" ? true : v === "march" ? r.session.slice(5, 7) === "03" : r.session.slice(5, 7) !== "03");

/** The simple average and the count of positive sessions, for one phase in one view. */
export function summary(v: View, phase: Phase) {
  const rows = ROWS_2020.filter((r) => r.phase === phase && inView(r, v));
  const mean = rows.reduce((s, r) => s + r.change, 0) / rows.length;
  return { mean, up: rows.filter((r) => r.change > 0).length, n: rows.length };
}

export const pct = (x: number) => `${x > 0 ? "+" : x < 0 ? "−" : ""}${Math.abs(x).toFixed(2)}%`;
