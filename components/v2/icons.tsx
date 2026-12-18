// OLG-545. The line icons of the v2 pages. Decoration only, every one is
// hidden from a screen reader and the control beside it carries the name.

export function Icon({
  d,
  size = 22,
  sw = 1.5,
  className,
  children,
}: {
  d?: string;
  size?: number;
  sw?: number;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {d ? <path d={d} /> : children}
    </svg>
  );
}

export const ARROW_RIGHT = "M3.75 12h16m-6-6 6 6-6 6";
export const ARROW_LEFT = "M20 12H4m6-6-6 6 6 6";
export const CHEVRON_RIGHT = "m9 5 7 7-7 7";
export const CHEVRON_LEFT = "M15 5 8 12l7 7";
export const ENLARGE = "M4 9V4h5m6 0h5v5M9 20H4v-5m16 0v5h-5";
export const OPEN = "M6 18 18 6M6 6h12v12";

// The five product icons, the app's own.
export function ObservatoryIcon() {
  return (
    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M17 4.5H7C5.61929 4.5 4.5 5.61929 4.5 7V17C4.5 18.3807 5.61929 19.5 7 19.5H17C18.3807 19.5 19.5 18.3807 19.5 17V7C19.5 5.61929 18.3807 4.5 17 4.5Z" stroke="currentColor" />
      <path d="M7 13.5L9.5 10.5L12 15L14.5 9L17 12" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M17 13.0999C17.6075 13.0999 18.1 12.6074 18.1 11.9999C18.1 11.3924 17.6075 10.8999 17 10.8999C16.3925 10.8999 15.9 11.3924 15.9 11.9999C15.9 12.6074 16.3925 13.0999 17 13.0999Z" fill="currentColor" />
    </svg>
  );
}
export function TradeDnaIcon() {
  return (
    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M12 19C15.866 19 19 15.866 19 12C19 8.13401 15.866 5 12 5C8.13401 5 5 8.13401 5 12C5 15.866 8.13401 19 12 19Z" stroke="currentColor" />
      <path d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z" stroke="currentColor" />
      <path d="M12 5V7.6M12 16.3999V18.9999M5 12H7.6M16.3999 12H18.9999" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M11.9999 13.0999C12.6074 13.0999 13.0999 12.6074 13.0999 11.9999C13.0999 11.3924 12.6074 10.8999 11.9999 10.8999C11.3924 10.8999 10.8999 11.3924 10.8999 11.9999C10.8999 12.6074 11.3924 13.0999 11.9999 13.0999Z" fill="currentColor" />
    </svg>
  );
}
export function WeekIcon() {
  return (
    <Icon size={24}>
      <rect x="3.8" y="5.1" width="16.4" height="15" rx="2.5" />
      <path d="M8 3v4m8-4v4M4 10h16M8 14h1m3 0h1m3 0h.2" />
    </Icon>
  );
}
export function DailyIcon() {
  return (
    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M12 15.2C13.7674 15.2 15.2 13.7674 15.2 12C15.2 10.2327 13.7674 8.80005 12 8.80005C10.2327 8.80005 8.80005 10.2327 8.80005 12C8.80005 13.7674 10.2327 15.2 12 15.2Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 4V6.2M12 17.8V20M4 12H6.2M17.8 12H20M6.5 6.5L8 8M16 16L17.5 17.5M17.5 6.5L16 8M8 16L6.5 17.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
export function JournalIcon() {
  return (
    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M6 4.5H15.5C16.9 4.5 18 5.6 18 7V19.5H8.5C7.1 19.5 6 18.4 6 17V4.5Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6 16.5C6 15.4 6.9 14.5 8 14.5H18" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9.5 8.5H14.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// OLG-555. The marks the final design adds.
export const CLOSE = "M6 6l12 12M18 6 6 18";
export const PLUS = "M12 5v14M5 12h14";
export const EXPAND = "M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5";

/** The four dots beside Browse archetypes. */
export function BrowseIcon() {
  return (
    <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <circle cx="6.75" cy="6.75" r="2.75" />
      <circle cx="17.25" cy="6.75" r="2.75" />
      <circle cx="6.75" cy="17.25" r="2.75" />
      <circle cx="17.25" cy="17.25" r="2.75" />
    </svg>
  );
}

/** The orbit of Ology Intelligence. A ring, its tilted path and one body on it. */
export function OrbitIcon({ size = 25 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
      <circle cx="12" cy="12" r="4.6" />
      <ellipse cx="12" cy="12" rx="10.4" ry="4.1" transform="rotate(-32 12 12)" />
      <circle cx="19.6" cy="6.5" r="1.25" fill="currentColor" stroke="none" />
    </svg>
  );
}
