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
 * PROVISIONAL. These are the History portal's 2020 levels, a composite that
 * runs within a few tenths of a percent of the index. They hold the layout
 * only. The official closes replace every one of them before this ships, and
 * the source check fails while this flag is set.
 */
export const CLOSES_PROVISIONAL = true;
export const CLOSES: Record<string, number> = {
  "2020-01-09": 3278.51,
  "2020-01-10": 3269.07,
  "2020-01-24": 3299.79,
  "2020-01-23": 3329.40,
  "2020-01-27": 3246.89,
  "2020-02-07": 3334.21,
  "2020-02-10": 3359.10,
  "2020-02-21": 3347.06,
  "2020-02-24": 3236.05,
  "2020-03-06": 2985.54,
  "2020-03-09": 2752.38,
  "2020-03-23": 2237.70,
  "2020-03-24": 2440.44,
  "2020-04-07": 2661.05,
  "2020-04-08": 2750.37,
  "2020-04-22": 2801.26,
  "2020-04-23": 2801.06,
  "2020-05-06": 2852.95,
  "2020-05-07": 2887.38,
  "2020-05-21": 2959.64,
  "2020-05-22": 2965.26,
  "2020-06-04": 3125.05,
  "2020-06-05": 3205.14,
  "2020-06-19": 3097.75,
  "2020-06-22": 3117.62,
  "2020-07-02": 3133.78,
  "2020-07-06": 3182.16,
  "2020-07-17": 3229.03,
  "2020-07-20": 3255.12,
  "2020-07-31": 3277.20,
  "2020-08-03": 3299.99,
  "2020-08-18": 3398.85,
  "2020-08-19": 3384.70,
  "2020-09-01": 3538.96,
  "2020-09-02": 3590.15,
  "2020-09-16": 3400.66,
  "2020-09-17": 3370.75,
  "2020-10-01": 3382.79,
  "2020-10-02": 3350.67,
  "2020-10-15": 3487.78,
  "2020-10-16": 3485.67,
  "2020-10-30": 3277.41,
  "2020-11-02": 3314.14,
  "2020-11-13": 3594.17,
  "2020-11-16": 3639.03,
  "2020-11-27": 3650.07,
  "2020-11-30": 3633.91,
  "2020-12-11": 3676.47,
  "2020-12-14": 3660.01,
  "2020-12-29": 3728.26,
  "2020-12-30": 3733.58,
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
