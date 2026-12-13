"use client";

// OLG-518 (Christina, Dec 12). The site no longer takes applications or
// reads an archetype itself. In their place, one sample archetype and one
// way in.
//
// The sample is a real reading. It is what the live engine returned on
// Dec 12, 2026 for the demo chart (Sep 5, 1991, noon, New York), drawn
// with the same card a member's reveal uses (the .rv styles in
// globals.css). Its long lines come from components/synopsis.json, the
// same file the card has always read. It is labeled as a sample.

import synopsis from "./synopsis.json";
import LazyVideo from "./LazyVideo";
import JoinLink from "./JoinLink";
import { ZodiacAquarius, ZodiacLeo, ZodiacLibra, ZodiacVirgo } from "lucide-react";

export const SAMPLE = {
  archetype: "Volatility Warden",
  tagline: "Calmest when the market is bleeding.",
  conditions: ["Selloffs and panic lows", "Volatility spikes", "Capitulation reversals"],
  placements: [
    { planet: "Sun", sign: "Virgo", Icon: ZodiacVirgo },
    { planet: "Moon", sign: "Leo", Icon: ZodiacLeo },
    { planet: "Mars", sign: "Libra", Icon: ZodiacLibra },
    { planet: "Saturn", sign: "Aquarius", Icon: ZodiacAquarius },
  ],
} as const;

const words = synopsis[SAMPLE.archetype as keyof typeof synopsis];
const media = SAMPLE.archetype.replace(/\s+/g, "");

export default function SampleArchetype({ className = "" }: { className?: string }) {
  return (
    <div
      data-sample-archetype
      className={`rv relative w-full overflow-hidden rounded-[16.912px] border border-white/20 ${className}`}
      style={{
        backgroundImage: `url(/${media}Card.jpg)`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <LazyVideo
        src={`/${media}.mp4`}
        poster={`/${media}Card.jpg`}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 z-10 bg-black/45" />

      <div className="rv-body">
        <div className="rv-top">
          <div className="rv-id">
            <p className="t-label">Sample archetype</p>
            <p className="rv-name">{SAMPLE.archetype}</p>
            <p className="rv-tag">{SAMPLE.tagline}</p>
          </div>
          <p className="rv-syn">{words.Synopsis}</p>
        </div>

        <div className="rv-pills">
          {SAMPLE.placements.map(({ planet, sign, Icon }) => (
            <div key={planet} className="rv-pill">
              <Icon size={16} />
              <span>
                {planet} in {sign}
              </span>
            </div>
          ))}
        </div>

        <div className="rv-rule" />

        <div className="rv-boxes">
          <div className="rv-box">
            <p className="rv-box-title">Best Market Conditions</p>
            <ul className="rv-box-body">
              {SAMPLE.conditions.map((c) => (
                <li key={c}>✦ {c}</li>
              ))}
            </ul>
          </div>
          <div className="rv-box">
            <p className="rv-box-title">Shadow</p>
            <p className="rv-box-body">{words.Shadow}</p>
          </div>
        </div>

        <div className="rv-rule" />

        <div className="flex flex-col items-center gap-3 text-center">
          <JoinLink className="btn-glass" />
          <p className="rv-note">One of fifteen. Yours is read from your birth date, time, and place.</p>
        </div>
      </div>
    </div>
  );
}
