"use client";

import { useEffect, useRef, useState } from "react";

// Muted looping video that downloads only when it comes near the viewport.
// A copy hidden by CSS (display none) never intersects, so it never loads.
export default function LazyVideo({
  src,
  className,
  poster,
}: {
  src: string;
  className?: string;
  poster?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setActive(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // iPhone will not start a video by itself in Low Power Mode, and some
  // browsers block it until the visitor touches the page (OLG-421). The
  // poster keeps the frame filled meanwhile, and the first touch, click or
  // key press anywhere starts the video.
  useEffect(() => {
    if (!active) return;
    const el = ref.current;
    if (!el) return;
    const events = ["touchend", "pointerup", "click", "keydown"] as const;
    const retry = () => {
      if (el.paused) el.play().catch(() => {});
    };
    const stop = () => events.forEach((e) => document.removeEventListener(e, retry));
    el.addEventListener("playing", stop, { once: true });
    events.forEach((e) => document.addEventListener(e, retry, { passive: true }));
    el.play().catch(() => {});
    return () => {
      el.removeEventListener("playing", stop);
      stop();
    };
  }, [active]);

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      autoPlay={active}
      preload="none"
      poster={poster}
      className={className}
      src={active ? src : undefined}
    />
  );
}
