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
export const ARROW_DOWN = "M12 4v16m-6-6 6 6 6-6";
export const ARROW_UP = "M12 20V4m-6 6 6-6 6 6";
export const CHEVRON_RIGHT = "m9 5 7 7-7 7";
export const CHEVRON_LEFT = "M15 5 8 12l7 7";
export const PAUSE = "M9 6.5v11m6-11v11";
export const PLAY = "M8.5 6.2v11.6l9.2-5.8z";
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

/** The Ology Intelligence mark, as the app draws it (beta-web components/OiButton). The wordmark's O with its orbit stroke, and an I. */
export function OiMark({ height = 21 }: { height?: number }) {
  return (
    <svg className="oi-mark" aria-hidden="true" width={(height * 17) / 21} height={height} viewBox="0 0 17 21" fill="currentColor">
      <path d="M6.04853 15.2003C2.63446 15.2003 0.444305 12.5928 0.444305 9.66204C0.444305 6.66665 2.72035 4.42549 5.66203 4.42549C8.88285 4.42549 11.116 6.88214 11.116 9.89909C11.116 12.8729 9.0761 15.2003 6.04853 15.2003ZM6.3062 14.4892C7.98102 14.4892 9.22641 12.9591 9.22641 10.5456C9.22641 7.52863 7.63747 5.13662 5.44731 5.13662C3.62218 5.13662 2.35533 6.6451 2.35533 9.05865C2.35533 11.817 3.94426 14.4892 6.3062 14.4892Z" />
      <path d="M0.289506 0.500028C0.517215 0.388316 0.869038 0.546274 1.31835 0.946496C1.76617 1.34539 2.30375 1.97883 2.89614 2.79953C4.08068 4.44059 5.4807 6.8253 6.81496 9.56461C8.14923 12.3039 9.16427 14.8775 9.72698 16.8236C10.0084 17.7969 10.1762 18.6117 10.2148 19.2114C10.2535 19.8131 10.1616 20.1888 9.93392 20.3005C9.70621 20.4122 9.35438 20.2542 8.90508 19.854C8.52898 19.519 8.08957 19.0186 7.60755 18.3807C7.51563 18.2591 7.42216 18.1324 7.32728 18.001C6.75898 17.2137 6.1411 16.2551 5.50466 15.1685H5.72858C6.55325 16.5359 7.33324 17.6463 7.98272 18.3807C8.6386 19.1223 9.16137 19.4806 9.46257 19.3328C10.3177 18.9132 9.06304 14.5739 6.66012 9.64059C4.25722 4.7073 1.61603 1.04818 0.760849 1.4677C0.441836 1.62421 0.416427 2.32622 0.634708 3.40103C0.812689 4.27739 1.15267 5.40162 1.6276 6.68012L1.62115 6.66753L1.49677 6.87971L1.49408 6.87983C1.08108 5.81645 0.744701 4.83557 0.496408 3.97685C0.438953 3.77815 0.38622 3.58604 0.338367 3.40103C0.15184 2.67984 0.0392753 2.06633 0.00858147 1.58909C-0.0301136 0.987411 0.0617967 0.611744 0.289506 0.500028Z" />
      <path d="M12.348 14.7869C12.348 14.513 12.896 14.4977 12.896 13.9498V5.25901C12.896 4.71108 12.348 4.69586 12.348 4.40667V4.37623C12.348 4.25447 12.4698 4.19359 12.6524 4.19359H14.555C14.7376 4.19359 14.8594 4.25447 14.8594 4.37623V4.40667C14.8594 4.69586 14.281 4.71108 14.281 5.25901V13.9498C14.281 14.4977 14.8594 14.513 14.8594 14.7869V14.8174C14.8594 14.9391 14.7376 15 14.555 15H12.6524C12.4698 15 12.348 14.9391 12.348 14.8174V14.7869Z" />
    </svg>
  );
}
