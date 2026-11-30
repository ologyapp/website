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
  const [playing, setPlaying] = useState(false);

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

  // With a poster, the still is its own image and the video stays invisible
  // until it is actually playing (OLG-422). iPhone draws its own play button
  // on a video it will not start, as in Low Power Mode. An invisible video
  // cannot show that button, and no autoplay attribute is set, which is what
  // asks iPhone to draw it. Starting is done by play() above.
  if (poster) {
    return (
      <div className="relative h-full w-full">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={poster}
          alt=""
          className={`absolute inset-0 ${className ?? ""}`}
          draggable={false}
        />
        <video
          ref={ref}
          muted
          loop
          playsInline
          preload="none"
          onPlaying={() => setPlaying(true)}
          className={`lazy-video absolute inset-0 transition-opacity duration-300 ${playing ? "opacity-100" : "opacity-0"} ${className ?? ""}`}
          src={active ? src : undefined}
        />
      </div>
    );
  }

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="none"
      className={`lazy-video ${className ?? ""}`}
      src={active ? src : undefined}
    />
  );
}
