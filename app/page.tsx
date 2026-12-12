"use client";
import Image from "next/image";
import { LOGIN_URL } from "../lib/site";
import JoinLink from "../components/JoinLink";
import SampleArchetype from "../components/SampleArchetype";
import a1 from "../public/a1.png";
import a2 from "../public/a2.png";
import a3 from "../public/a3.png";
import a4 from "../public/a4.png";
import a5 from "../public/a5.png";
import a6 from "../public/a6.png";

import b1 from "../public/b1.png";
import b2 from "../public/b2.png";
import b3 from "../public/b3.png";
import b4 from "../public/b4.png";
import b5 from "../public/b5.png";
import b6 from "../public/b6.png";

import c1 from "../public/c1.png";
import c2 from "../public/c2.png";
import c3 from "../public/c3.png";
import c4 from "../public/c4.png";
import c5 from "../public/c5.png";
import c6 from "../public/c6.png";

import d1 from "../public/d1.png";
import d2 from "../public/d2.png";
import d3 from "../public/d3.png";
import d4 from "../public/d4.png";
import d5 from "../public/d5.png";
import d6 from "../public/d6.png";

import e1 from "../public/e1.png";
import e2 from "../public/e2.png";
import e3 from "../public/e3.png";
import e4 from "../public/e4.png";
import e5 from "../public/e5.png";
import e6 from "../public/e6.png";
import iphone from "../public/iphoneMockup.svg";
import useReferralCapture from "../hooks/useReferralCapture";

import {
  cyclesCards,
  missingLayers,
} from "@/mockData";
import {
  statusOf,
  cardStyle,
  railDotStyle,
  sortedRails,
  sortCards,
  liveSkyCards,
  todayIndex,
  marketDay,
  noopSubscribe,
} from "../components/cardMeta";

import {
  ArrowLeft,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  CloudDownload,
  Menu,
} from "lucide-react";
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import React, {
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { ChevronDownIcon, X } from "lucide-react";

import {
  Navigation,
  Pagination,
  Scrollbar,
  A11y,
  Mousewheel,
  EffectCoverflow,
} from "swiper/modules";

import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";

import FAQAccordion from "../components/FaqAccordion";
import Link from "next/link";
import CardCarousel from "../components/CardCarousel";
import LazyVideo from "../components/LazyVideo";
import HeroPhone, { PhoneFrame } from "../components/HeroPhone";

// Hero intro, in seconds. The logo holds centered over the image grid, then
// glides into the nav slot. Each later step waits on the one before it, not
// on a clock, so a slow first paint cannot make them overlap. On landing the
// header fades in around the logo and the hero copy enters, then the intro
// logo hands off to the nav logo underneath it.
const INTRO_LOGO_FLY_AT = 1.5;
const INTRO_LOGO_FLY_FOR = 0.9;
const INTRO_PHONE_AFTER_LANDING = 0.6;

// Brings a section into the main view below the fixed nav (OLG-254). The
// section's content (inside its padding) is centered in the space under the
// nav when it fits, otherwise its top lands a little under the nav. Layout
// offsets are used, not on screen positions, so a section still waiting to
// fade up lands in the same place.
function docTop(el: HTMLElement) {
  let y = 0;
  let n: HTMLElement | null = el;
  while (n) {
    y += n.offsetTop;
    n = n.offsetParent as HTMLElement | null;
  }
  return y;
}

function scrollToSection(id: string, smooth = true) {
  const el = document.getElementById(id);
  if (!el) return;
  const header = document.querySelector("header");
  const navBottom = header ? header.getBoundingClientRect().bottom : 96;
  const cs = getComputedStyle(el);
  const padTop = parseFloat(cs.paddingTop) || 0;
  const padBottom = parseFloat(cs.paddingBottom) || 0;
  const contentTop = docTop(el) + padTop;
  const contentHeight = el.offsetHeight - padTop - padBottom;
  const space = window.innerHeight - navBottom;
  const gap = Math.max(24, (space - contentHeight) / 2);
  window.scrollTo({
    top: Math.max(0, contentTop - navBottom - gap),
    behavior: smooth ? "smooth" : "auto",
  });
}

// One easing for every entrance on the page (OLG-251).
const EASE = [0.22, 1, 0.36, 1] as const;

const images = [
  a1,
  a2,
  a3,
  a4,
  a5,
  a6,
  b1,
  b2,
  b3,
  b4,
  b5,
  b6,
  c1,
  c2,
  c3,
  c4,
  c5,
  c6,
  d1,
  d2,
  d3,
  d4,
  d5,
  d6,
  e1,
  e2,
  e3,
  e4,
  e5,
  e6,
];

const mobileImages = [
  a4,
  e2,
  a6,
  b6,
  a1,
  b3,
  e1,
  d4,
  d1,
  e3,
  d2,
  b2,
  c5,
  d6,
  b5,
  c6,
  e4,
  a2,
];

const SectionReveal = ({ children }: { children: React.ReactNode }) => (
  <motion.section
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.12 }}
    transition={{ duration: 0.9, ease: EASE }}
    className="relative w-full flex justify-center"
  >
    {children}
  </motion.section>
);

function getTemporalState(status?: string): "past" | "current" | "future" {
  if (status === "ACTIVE") return "current";
  if (status === "COMING" || status === "UPCOMING") return "future";
  return "past"; // RECORD, or anything else
}

function getStatusColor(state: "past" | "current" | "future") {
  switch (state) {
    case "current":
      return "#7DD3C0"; // live — teal
    case "future":
      return "#E89B7F"; // upcoming — amber
    case "past":
      return "rgba(248, 247, 252, 0.45)"; // dimmed neutral
  }
}

function MouseTracker({ onMove }: { onMove: (x: number, y: number) => void }) {
  useEffect(() => {
    const handler = (e: MouseEvent) => onMove(e.clientX, e.clientY);
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, [onMove]);
  return null;
}

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const CARDS_PER_LOAD = 3;

  // Sky cards depend on today's date, so they join after mount. Server and
  // first client render match, then the live cards appear.
  const skyDay = React.useSyncExternalStore(
    noopSubscribe,
    marketDay,
    () => null,
  );
  const allCards = React.useMemo(() => {
    const now = skyDay ? new Date() : null;
    return sortCards([...liveSkyCards(now), ...cyclesCards], now ?? undefined);
  }, [skyDay]);
  // The phone list shows the whole timeline (its show more control is off).
  const visibleCards = allCards;

  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.replace("#", "");
      // slight delay so the DOM/sections have mounted before we try to scroll
      const timeout = setTimeout(() => {
        scrollToSection(id);
      }, 100);

      return () => clearTimeout(timeout);
    }
  }, []);

  const CARD_GAP = 20;
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const cardScrollRef = useRef<HTMLDivElement>(null);

  const handleCardScroll = () => {
    if (!cardScrollRef.current) return;
    const { scrollLeft, clientWidth } = cardScrollRef.current;
    // Each card is the list's width plus the 20px gap. Dividing by the
    // width alone drifted a card further off with every swipe.
    const index = Math.round(scrollLeft / (clientWidth + CARD_GAP));
    setActiveCardIndex(Math.min(Math.max(index, 0), visibleCards.length - 1));
  };

  // Open the phone list on today, like the desktop carousel. Runs again
  // when the live sky cards join after mount.
  useEffect(() => {
    const el = cardScrollRef.current;
    if (!el) return;
    const i = todayIndex(visibleCards);
    el.scrollTo({ left: i * (el.clientWidth + CARD_GAP), behavior: "auto" });
    setActiveCardIndex(i);
  }, [visibleCards]);

  const [aheadOpen, setAheadOpen] = useState(true);
  const [recordOpen, setRecordOpen] = useState(false);

  useReferralCapture();

  const [mousePosition, setMousePosition] = useState({
    x: 0,
    y: 0,
  });
  const cols = 6;
  const rows = 5;

  const [LINES, setLINES] = useState(11);

  useEffect(() => {
    const updateLines = () => {
      setLINES(window.innerWidth < 720 ? 6 : 11);
    };

    updateLines(); // run on mount

    window.addEventListener("resize", updateLines);

    return () => window.removeEventListener("resize", updateLines);
  }, []);

  const activeLines = useMemo(() => {
    // Fixed pattern, about 60 percent lit. Math.random here made the server
    // and browser render different lines, which failed hydration and forced
    // a full client re-render on every visit.
    return Array.from({ length: LINES }).map((_, i) => (i * 7 + 3) % 5 > 1);
  }, []);

  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, clientWidth } = scrollRef.current;
    const index = Math.round(scrollLeft / clientWidth);
    setActiveIndex(index);
  };

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, {
    stiffness: 600,
    damping: 100,
  });

  const smoothY = useSpring(mouseY, {
    stiffness: 600,
    damping: 100,
  });


  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a[href]");
      const href = a?.getAttribute("href") ?? "";
      const m = href.match(/^\/?#([\w-]+)$/);
      if (!m || !document.getElementById(m[1])) return;
      e.preventDefault();
      scrollToSection(m[1]);
      history.replaceState(null, "", `#${m[1]}`);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  // Which nav link is lit (OLG-283). The section crossing the middle of the
  // window is the active one, and none is lit while the hero or the closing
  // section is on screen. The old observer needed half a section in view,
  // so a link could stay lit after its section had left.
  useEffect(() => {
    const ids = ["align", "perform", "decode", "ask"];
    let frame = 0;
    const update = () => {
      frame = 0;
      const mid = window.innerHeight / 2;
      let current = "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= mid && r.bottom > mid) current = id;
      }
      setActiveSection(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // Intro logo. It appears centered, holds, then glides into the nav logo
  // slot and hands off to it, so it never sits over the hero copy.
  const [showLogo, setShowLogo] = useState(true);
  // Set when the intro logo reaches the nav slot, or when it is skipped.
  const [logoLanded, setLogoLanded] = useState(false);
  const introLogoRef = useRef<HTMLDivElement>(null);
  const navLogoRef = useRef<SVGSVGElement>(null);
  const [logoFlight, setLogoFlight] = useState<{
    x: number;
    y: number;
    scale: number;
  } | null>(null);

  useEffect(() => {
    const fly = setTimeout(() => {
      const el = introLogoRef.current;
      const from = el?.getBoundingClientRect();
      const to = navLogoRef.current?.getBoundingClientRect();
      if (!el || !from || !to || !from.height || window.scrollY > 20) {
        setShowLogo(false);
        setLogoLanded(true);
        return;
      }
      // The wrapper's CSS scale (scale-[2.5]) also scales the motion
      // translate, so the offset is divided by it. Sizes come from the
      // unscaled layout box, so an unfinished entrance cannot skew them.
      const cssScale = parseFloat(getComputedStyle(el).scale) || 1;
      const baseHeight = el.offsetHeight * cssScale;
      setLogoFlight({
        x: (to.left + to.width / 2 - (from.left + from.width / 2)) / cssScale,
        y: (to.top + to.height / 2 - (from.top + from.height / 2)) / cssScale,
        scale: to.height / baseHeight,
      });
    }, INTRO_LOGO_FLY_AT * 1000);

    return () => clearTimeout(fly);
  }, []);


  const heroRef = useRef(null);
  const { scrollY } = useScroll(); // whole-page scroll, not section-relative

  // The hero fades as it scrolls away, over most of a screen, on every
  // width. Desktop used to fade out within the first 120px of scroll.
  // OLG-251. The fade starts once 45 percent of the hero has scrolled by and
  // ends at its foot, measured from the hero's real height. A fixed 640px
  // range had the phone, which sits lower on phones, gone before it was seen.
  const heroHeight = useRef(900);
  useEffect(() => {
    const measure = () => {
      const el = heroRef.current as HTMLElement | null;
      if (el) heroHeight.current = el.offsetHeight;
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
  const opacity = useTransform(scrollY, (y) => {
    const start = heroHeight.current * 0.45;
    const end = heroHeight.current * 0.98;
    return Math.min(1, Math.max(0, 1 - (y - start) / (end - start)));
  });

  //pin section to top

  const sectionRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);
  const faqsRef = useRef<HTMLDivElement>(null);

  // Tracks scroll progress while this (taller) section moves through viewport

  const cardsRef = useRef(null);


  const [showCards, setShowCards] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [showLayers, setShowLayers] = useState(false);
  const [showFaqs, setShowFaqs] = useState(false);

  const BLOCKS = 5; // 0,100,200,300,400vh

  // Each section's content fades up once, when the section's top reaches
  // 85 percent of the screen, and stays. Before this the content only
  // appeared when a section's bottom was near the screen, which left a
  // screen of empty space under every heading, and hid again on scroll up.
  useEffect(() => {
    const pairs: [React.RefObject<HTMLDivElement | null>, (v: boolean) => void][] = [
      [sectionRef, setShowCards],
      [formRef, setShowForm],
      [layerRef, setShowLayers],
      [faqsRef, setShowFaqs],
    ];
    const observers = pairs.map(([ref, set]) => {
      const el = ref.current;
      if (!el) return null;
      const io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            set(true);
            io.disconnect();
          }
        },
        { rootMargin: "0px 0px -15% 0px" },
      );
      io.observe(el);
      return io;
    });
    return () => observers.forEach((io) => io?.disconnect());
  }, []);

  return (
    <div
      id="hero"
      className="flex flex-col relative mb-0! w-full!"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mouseX.set(e.clientX - rect.left);
        mouseY.set(e.clientY - rect.top);
      }}
    >
      <motion.div
        className="hidden pointer-events-none absolute inset-0 z-9999! mix-blend-screen"
        style={{
          background: useMotionTemplate`
      radial-gradient(
        80px circle at ${smoothX}px ${smoothY}px,
        rgba(210, 255, 240, 0.1),
        rgba(180, 235, 255, 0.04),
        transparent 90%
      )
    `,
        }}
      />

      <div className="fixed inset-0 z-0! overflow-hidden pointer-events-none bg-[#0d1220]"></div>

      {/* HERO SECTION. OLG-237, at least one screen tall and taller when
          the copy needs it, so the button never falls outside on short
          screens (a 768 tall laptop, a small phone). */}
      <section
        ref={heroRef}
        className="relative min-h-svh h-auto w-full! flex flex-col items-center! pb-10 box-border z-40!"
      >
        <motion.div
          style={{ opacity }}
          className="w-full! flex justify-center"
        >
          <div className="absolute inset-0 bg-[#0d1220]" />

          <div
            className="absolute inset-0 w-full h-full overflow-hidden flex items-center justify-center"
            style={{ perspective: "2600px" }}
          >
            {/* Mobile grid - 3 cols x 10 rows, fixed 342px row height */}
            <div
              className="grid grid-cols-3 lg:hidden w-full h-full"
              style={{ gridTemplateRows: "repeat(6, 1fr)" }}
            >
              {mobileImages.map((img, index) => {
                const cols = 3;
                const col = index % cols;
                const row = Math.floor(index / cols);

                const baseDelay = 0.1;
                const staggerStep = 0.03;
                const order = row + col;
                const itemDelay = baseDelay + order * staggerStep;

                return (
                  <motion.div
                    key={index}
                    className="relative w-full h-full overflow-hidden"
                    initial={{ opacity: 0, scale: 1, filter: "blur(1px)" }}
                    animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                    transition={{
                      duration: 0.9,
                      delay: itemDelay,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{
                      transformStyle: "preserve-3d",
                      willChange: "transform, opacity, filter",
                      backfaceVisibility: "hidden",
                    }}
                  >
                    <div className="relative w-full h-full">
                      <Image
                        src={img}
                        alt=""
                        fill
                        priority
                        sizes="33vw"
                        className="object-cover pointer-events-none select-none"
                      />
                      <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/40" />
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Desktop grid - 6 cols x 5 rows, fills parent height */}
            <div className="absolute inset-0 hidden lg:grid lg:grid-cols-6 lg:grid-rows-5 w-full h-full">
              {images.map((img, index) => {
                const cols = 6;
                const col = index % cols;
                const row = Math.floor(index / cols);

                const baseDelay = 0.1;
                const staggerStep = 0.03;
                const order = row + col;
                const itemDelay = baseDelay + order * staggerStep;

                return (
                  <motion.div
                    key={index}
                    className="relative min-w-0 min-h-0 overflow-hidden"
                    initial={{ opacity: 0, scale: 1, filter: "blur(1px)" }}
                    animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                    transition={{
                      duration: 0.9,
                      delay: itemDelay,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{
                      transformStyle: "preserve-3d",
                      willChange: "transform, opacity, filter",
                      backfaceVisibility: "hidden",
                    }}
                  >
                    <div className="relative w-full h-full scale-[1]">
                      <Image
                        src={img}
                        alt=""
                        fill
                        priority
                        sizes="17vw"
                        className="object-cover scale-[1.03] pointer-events-none select-none"
                      />
                      <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/40" />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <>
            <motion.div
              className="absolute inset-0 z-10 bg-[rgba(16,21,36,0.85)]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                delay: 0.6,
                duration: 0.5,
                ease: "easeOut",
              }}
            />

            <motion.div
              initial={{
                opacity: 0,
                backdropFilter: "blur(1px)",
              }}
              animate={{
                opacity: 1,
                backdropFilter: "blur(16px)",
              }}
              transition={{
                duration: 0.8,
                delay: 0.8,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute inset-0 z-10 bg-transparent"
            />
          </>

          <AnimatePresence>
            {showLogo && (
              <motion.div
                ref={introLogoRef}
                className="z-50! fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center scale-[2.5] text-[#F8F7FC] pointer-events-none select-none"
                initial={{
                  opacity: 0,
                  scale: 1.1,
                }}
                animate={
                  logoFlight
                    ? { opacity: 1, ...logoFlight }
                    : { opacity: 1, scale: 1 }
                }
                exit={{ opacity: 0, transition: { duration: 0.3 } }}
                onAnimationComplete={() => {
                  if (logoFlight) setLogoLanded(true);
                }}
                transition={
                  logoFlight
                    ? { duration: INTRO_LOGO_FLY_FOR, ease: [0.65, 0, 0.35, 1] }
                    : { duration: 0.8, ease: "easeOut" }
                }
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="101"
                  height="40"
                  viewBox="0 0 101 42"
                  fill="none"
                >
                  <path
                    d="M11.7222 31.8191C5.10567 31.8191 0.861077 26.7657 0.861077 21.0858C0.861077 15.2806 5.27213 10.9372 10.9732 10.9372C17.2153 10.9372 21.5431 15.6983 21.5431 21.5452C21.5431 27.3086 17.5898 31.8191 11.7222 31.8191ZM12.2216 30.4409C15.4675 30.4409 17.8811 27.4757 17.8811 22.7981C17.8811 16.9512 14.8017 12.3154 10.5571 12.3154C7.0199 12.3154 4.56469 15.2389 4.56469 19.9164C4.56469 25.2622 7.64411 30.4409 12.2216 30.4409Z"
                    fill="#F8F7FC"
                  />
                  <path
                    d="M25.3894 31.4015C24.89 31.4015 24.5987 31.1927 24.5987 30.8585V30.7332C24.5987 29.898 26.0552 29.9397 26.0552 28.478V5.00671C26.0552 3.37792 24.5987 3.12733 24.5987 2.50088V2.41735C24.5987 2.08324 24.8068 1.95795 25.1813 1.74913L28.4272 0.162101C29.2595 -0.255537 29.7172 0.203864 29.7172 0.746795V28.478C29.7172 29.9397 31.3402 29.898 31.3402 30.7332V30.8585C31.3402 31.1927 31.0073 31.4015 30.5079 31.4015H25.3894Z"
                    fill="#F8F7FC"
                  />
                  <path
                    d="M45.0863 31.8191C38.4698 31.8191 34.2252 26.7657 34.2252 21.0858C34.2252 15.2806 38.6362 10.9372 44.3373 10.9372C50.5793 10.9372 54.9072 15.6983 54.9072 21.5452C54.9072 27.3086 50.9539 31.8191 45.0863 31.8191ZM45.5857 30.4409C48.8316 30.4409 51.2452 27.4757 51.2452 22.7981C51.2452 16.9512 48.1657 12.3154 43.9211 12.3154C40.384 12.3154 37.9288 15.2389 37.9288 19.9164C37.9288 25.2622 41.0082 30.4409 45.5857 30.4409Z"
                    fill="#F8F7FC"
                  />
                  <path
                    d="M75.6903 11.3548C77.1051 11.3548 77.3548 11.9813 76.8554 12.3989C76.1064 13.1924 74.6915 13.0254 73.4431 13.3595C75.2325 14.6959 76.3561 16.9929 76.3561 19.1229C76.3561 22.5893 74.4418 25.3039 71.3624 26.6404C74.9828 27.4339 76.7722 29.4386 76.7722 31.9026C76.7722 35.7867 72.7357 38.1672 67.1178 38.1672C60.7093 38.1672 57.6299 34.492 57.6299 31.8191C57.6299 30.9838 58.0877 30.2321 59.1696 30.2321C61.7497 30.2321 60.418 36.789 67.3675 36.8308C70.7798 36.8308 73.0686 34.9514 73.0686 32.1532C73.0686 29.4803 71.2792 27.6427 68.4495 27.3921C67.9085 27.4339 67.4091 27.4757 66.8682 27.4757C61.8745 27.4757 57.9628 23.884 57.9628 19.3735C57.9628 14.4871 61.6248 10.9372 67.1595 10.9372C69.9892 10.9372 70.4469 11.3548 75.6903 11.3548ZM67.534 26.0975C70.7382 26.0975 72.7357 23.6334 72.7357 20.4176C72.7357 16.0741 70.1973 12.2736 66.4936 12.2736C63.4975 12.2736 61.5832 14.6959 61.5832 17.87C61.5832 22.3387 64.1633 26.0975 67.534 26.0975Z"
                    fill="#F8F7FC"
                  />
                  <path
                    d="M99.6682 11.3548C100.001 11.3548 100.251 11.5219 100.251 11.856V11.9813C100.251 12.8166 99.1688 12.7748 98.3782 14.5706L90.5132 31.9862C88.8902 35.6614 86.976 40.2554 82.8979 40.2554C79.7768 40.2554 77.7794 38.1672 77.7794 36.5384C77.7794 35.5779 78.362 34.8679 79.3607 34.8679C81.5246 34.8679 80.942 38.7937 83.5221 38.7937C85.3115 38.7937 87.1425 35.8702 88.5989 32.195L80.6091 14.5289C79.7768 12.7748 78.6117 12.8166 78.6117 11.9813V11.856C78.6117 11.5219 78.903 11.3548 79.2359 11.3548H84.6456C84.9786 11.3548 85.2282 11.5636 85.2282 11.856V11.9813C85.2282 12.8166 83.7301 12.7748 84.5208 14.5706L90.5132 28.7286L96.4639 14.9047C97.3794 12.7748 94.8826 12.8166 94.8826 11.9813V11.856C94.8826 11.5636 95.1323 11.3548 95.5068 11.3548H99.6682Z"
                    fill="#F8F7FC"
                  />
                  <path
                    d="M0.561072 3.32952C1.00238 3.11301 1.68422 3.41914 2.555 4.19479C3.42288 4.96786 4.46474 6.19547 5.61282 7.78602C7.90849 10.9664 10.6218 15.5881 13.2076 20.897C15.7935 26.2058 17.7606 31.1935 18.8512 34.9652C19.3966 36.8514 19.7219 38.4306 19.7966 39.5928C19.8716 40.7588 19.6935 41.4869 19.2522 41.7034C18.8109 41.9199 18.1291 41.6138 17.2583 40.8381C16.5294 40.1889 15.6778 39.219 14.7437 37.9828C14.5655 37.7471 14.3844 37.5017 14.2005 37.2469C13.0991 35.7211 11.9016 33.8634 10.6682 31.7574H11.1022C12.7004 34.4075 14.212 36.5595 15.4708 37.9828C16.7419 39.4202 17.755 40.1144 18.3388 39.828C19.9961 39.0149 17.5644 30.6051 12.9075 21.0442C8.25062 11.4833 3.13192 4.39186 1.47455 5.2049C0.856291 5.50823 0.807049 6.86873 1.23008 8.95175C1.57502 10.6502 2.23391 12.829 3.15435 15.3067L3.14183 15.2823L2.90079 15.6936L2.89557 15.6938C2.09517 13.6329 1.44325 11.7319 0.962055 10.0677C0.850705 9.68261 0.748507 9.31032 0.655766 8.95175C0.294271 7.55407 0.0761169 6.36506 0.0166312 5.44015C-0.0583611 4.27408 0.119764 3.54603 0.561072 3.32952Z"
                    fill="#F8F7FC"
                  />
                </svg>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Hero content (OLG-251). One grid, copy beside the phone from
              tablet up and above it on phones. One phone at every width. */}
          {/* Top fade (OLG-264). Blends the photo grid into the page color, which
              is the color Safari paints its status bar, so there is no hard edge
              under the status bar on iPhone. */}
          <div className="pointer-events-none absolute inset-x-0 top-0 z-[15] h-36 bg-gradient-to-b from-[#0d1220] via-[#0d1220]/70 to-transparent md:h-44" />

          <div className="site-container relative z-20 grid min-h-svh content-center items-center gap-y-8 pt-28 pb-12 md:content-normal md:grid-cols-[minmax(0,1fr)_auto] md:gap-x-12 md:gap-y-14 md:pt-36 md:pb-20 lg:gap-x-20">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={logoLanded ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              transition={{ duration: 0.9, ease: EASE }}
              className="flex flex-col items-center gap-7 text-center md:items-start md:gap-9 md:text-left"
            >
              <div className="flex flex-col gap-4 md:gap-6">
                <h1 className="t-display mx-auto max-w-[13ch] md:mx-0 md:max-w-none">
                  Timing Intelligence for Modern Markets
                </h1>
                <p className="t-lead max-w-[34rem]">
                  Ology is a behavioral timing engine for markets. It reads your Trade
                  DNA against the current sky, market context, and your own record,
                  so you see the conditions shaping a decision before you act.
                </p>
              </div>
              {/* OLG-425. Member login beside the one way in. */}
              <div className="hero-actions flex flex-wrap items-center justify-center gap-3 md:justify-start md:gap-4">
                                <a href={LOGIN_URL} className="btn-ghost">
                  Member login
                </a>
                <JoinLink className="btn-glass" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={logoLanded ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
              transition={{
                duration: 1.1,
                delay: logoLanded ? INTRO_PHONE_AFTER_LANDING * 0.4 : 0,
                ease: EASE,
              }}
              className="order-first flex justify-center md:order-none md:justify-end"
            >
              {/* On phones the phone sits small above the headline, as it did
                  before OLG-251, so the whole hero fits one screen (OLG-264). */}
              <HeroPhone className="h-[min(24svh,200px)] w-auto md:h-[min(540px,calc(100svh-220px))] lg:h-[min(660px,calc(100svh-220px))]" />
            </motion.div>
          </div>
        </motion.div>

        {/* header */}
        <div
          className="site-container fixed top-0 left-1/2 z-9999 -translate-x-1/2 pt-4 md:pt-6"
        >
          <motion.header
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: logoLanded ? 1 : 0,
            }}
            transition={{
              duration: 0.5,
              ease: "easeOut",
            }}
            onAnimationComplete={() => {
              if (logoLanded) setShowLogo(false);
            }}
            className="
              flex
              items-center
              justify-between
          
              px-4
              lg:px-5
              py-1
              lg:py-2
              rounded-[20px]
              nav-glass
              z-30!
            "
          >
            <div className="flex w-full items-center justify-between px-0 lg:px-4 lg:py-2 py-1 md:px-4 z-50!">
              <Link href="/">
                <svg
                  ref={navLogoRef}
                  xmlns="http://www.w3.org/2000/svg"
                  width="70"
                  height="29"
                  viewBox="0 0 101 42"
                  fill="none"
                >
                  <path
                    d="M11.7222 31.8191C5.10567 31.8191 0.861077 26.7657 0.861077 21.0858C0.861077 15.2806 5.27213 10.9372 10.9732 10.9372C17.2153 10.9372 21.5431 15.6983 21.5431 21.5452C21.5431 27.3086 17.5898 31.8191 11.7222 31.8191ZM12.2216 30.4409C15.4675 30.4409 17.8811 27.4757 17.8811 22.7981C17.8811 16.9512 14.8017 12.3154 10.5571 12.3154C7.0199 12.3154 4.56469 15.2389 4.56469 19.9164C4.56469 25.2622 7.64411 30.4409 12.2216 30.4409Z"
                    fill="#F8F7FC"
                  />
                  <path
                    d="M25.3894 31.4015C24.89 31.4015 24.5987 31.1927 24.5987 30.8585V30.7332C24.5987 29.898 26.0552 29.9397 26.0552 28.478V5.00671C26.0552 3.37792 24.5987 3.12733 24.5987 2.50088V2.41735C24.5987 2.08324 24.8068 1.95795 25.1813 1.74913L28.4272 0.162101C29.2595 -0.255537 29.7172 0.203864 29.7172 0.746795V28.478C29.7172 29.9397 31.3402 29.898 31.3402 30.7332V30.8585C31.3402 31.1927 31.0073 31.4015 30.5079 31.4015H25.3894Z"
                    fill="#F8F7FC"
                  />
                  <path
                    d="M45.0863 31.8191C38.4698 31.8191 34.2252 26.7657 34.2252 21.0858C34.2252 15.2806 38.6362 10.9372 44.3373 10.9372C50.5793 10.9372 54.9072 15.6983 54.9072 21.5452C54.9072 27.3086 50.9539 31.8191 45.0863 31.8191ZM45.5857 30.4409C48.8316 30.4409 51.2452 27.4757 51.2452 22.7981C51.2452 16.9512 48.1657 12.3154 43.9211 12.3154C40.384 12.3154 37.9288 15.2389 37.9288 19.9164C37.9288 25.2622 41.0082 30.4409 45.5857 30.4409Z"
                    fill="#F8F7FC"
                  />
                  <path
                    d="M75.6903 11.3548C77.1051 11.3548 77.3548 11.9813 76.8554 12.3989C76.1064 13.1924 74.6915 13.0254 73.4431 13.3595C75.2325 14.6959 76.3561 16.9929 76.3561 19.1229C76.3561 22.5893 74.4418 25.3039 71.3624 26.6404C74.9828 27.4339 76.7722 29.4386 76.7722 31.9026C76.7722 35.7867 72.7357 38.1672 67.1178 38.1672C60.7093 38.1672 57.6299 34.492 57.6299 31.8191C57.6299 30.9838 58.0877 30.2321 59.1696 30.2321C61.7497 30.2321 60.418 36.789 67.3675 36.8308C70.7798 36.8308 73.0686 34.9514 73.0686 32.1532C73.0686 29.4803 71.2792 27.6427 68.4495 27.3921C67.9085 27.4339 67.4091 27.4757 66.8682 27.4757C61.8745 27.4757 57.9628 23.884 57.9628 19.3735C57.9628 14.4871 61.6248 10.9372 67.1595 10.9372C69.9892 10.9372 70.4469 11.3548 75.6903 11.3548ZM67.534 26.0975C70.7382 26.0975 72.7357 23.6334 72.7357 20.4176C72.7357 16.0741 70.1973 12.2736 66.4936 12.2736C63.4975 12.2736 61.5832 14.6959 61.5832 17.87C61.5832 22.3387 64.1633 26.0975 67.534 26.0975Z"
                    fill="#F8F7FC"
                  />
                  <path
                    d="M99.6682 11.3548C100.001 11.3548 100.251 11.5219 100.251 11.856V11.9813C100.251 12.8166 99.1688 12.7748 98.3782 14.5706L90.5132 31.9862C88.8902 35.6614 86.976 40.2554 82.8979 40.2554C79.7768 40.2554 77.7794 38.1672 77.7794 36.5384C77.7794 35.5779 78.362 34.8679 79.3607 34.8679C81.5246 34.8679 80.942 38.7937 83.5221 38.7937C85.3115 38.7937 87.1425 35.8702 88.5989 32.195L80.6091 14.5289C79.7768 12.7748 78.6117 12.8166 78.6117 11.9813V11.856C78.6117 11.5219 78.903 11.3548 79.2359 11.3548H84.6456C84.9786 11.3548 85.2282 11.5636 85.2282 11.856V11.9813C85.2282 12.8166 83.7301 12.7748 84.5208 14.5706L90.5132 28.7286L96.4639 14.9047C97.3794 12.7748 94.8826 12.8166 94.8826 11.9813V11.856C94.8826 11.5636 95.1323 11.3548 95.5068 11.3548H99.6682Z"
                    fill="#F8F7FC"
                  />
                  <path
                    d="M0.561072 3.32952C1.00238 3.11301 1.68422 3.41914 2.555 4.19479C3.42288 4.96786 4.46474 6.19547 5.61282 7.78602C7.90849 10.9664 10.6218 15.5881 13.2076 20.897C15.7935 26.2058 17.7606 31.1935 18.8512 34.9652C19.3966 36.8514 19.7219 38.4306 19.7966 39.5928C19.8716 40.7588 19.6935 41.4869 19.2522 41.7034C18.8109 41.9199 18.1291 41.6138 17.2583 40.8381C16.5294 40.1889 15.6778 39.219 14.7437 37.9828C14.5655 37.7471 14.3844 37.5017 14.2005 37.2469C13.0991 35.7211 11.9016 33.8634 10.6682 31.7574H11.1022C12.7004 34.4075 14.212 36.5595 15.4708 37.9828C16.7419 39.4202 17.755 40.1144 18.3388 39.828C19.9961 39.0149 17.5644 30.6051 12.9075 21.0442C8.25062 11.4833 3.13192 4.39186 1.47455 5.2049C0.856291 5.50823 0.807049 6.86873 1.23008 8.95175C1.57502 10.6502 2.23391 12.829 3.15435 15.3067L3.14183 15.2823L2.90079 15.6936L2.89557 15.6938C2.09517 13.6329 1.44325 11.7319 0.962055 10.0677C0.850705 9.68261 0.748507 9.31032 0.655766 8.95175C0.294271 7.55407 0.0761169 6.36506 0.0166312 5.44015C-0.0583611 4.27408 0.119764 3.54603 0.561072 3.32952Z"
                    fill="#F8F7FC"
                  />
                </svg>
              </Link>
              <nav className="hidden md:block">
                <ul className="flex items-center gap-8 lg:gap-10 xl:gap-[65px]">
                  {[
                    { label: "Align", id: "align" },
                    { label: "Perform", id: "perform" },
                    { label: "Decode", id: "decode" },
                    { label: "Ask", id: "ask" },
                  ].map((item) => (
                    <li
                      key={item.id}
                      onClick={() => scrollToSection(item.id)}
                      className={`
                          cursor-pointer
                          text-[13px]
                          font-Satoshi
                          font-medium
                          tracking-[0.14em]
                          leading-[150%]
                          uppercase
                          transition-colors duration-300
                          ${
                            activeSection === item.id
                              ? "text-[#F8F7FC]"
                              : "text-[#F8F7FC]/60 hover:text-[#F8F7FC]"
                          }
                        `}
                    >
                      {item.label}
                    </li>
                  ))}
                  <li className="hidden md:flex items-center gap-3">
                                        <a href={LOGIN_URL} className="hidden lg:inline-block whitespace-nowrap font-Satoshi text-[14px] font-medium text-[#F8F7FC]/85 rounded-full border border-white/15 px-4 py-2 hover:text-[#F8F7FC] hover:border-white/30 transition-all duration-300">
                      Member login
                    </a>
                    <JoinLink className="font-Satoshi text-[14px] font-medium text-[#F8F7FC] rounded-full border border-white/20 bg-white/5 px-4 py-2 hover:bg-white/10 hover:border-white/30 transition-all duration-300" />
                  </li>
                </ul>
              </nav>

              <div className="md:hidden">
                <button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="text-[#F8F7FC] cursor-pointer mt-2"
                >
                  {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
                </button>
              </div>

              {mobileMenuOpen && (
                <div
                  className="
                      absolute
                      top-full
                      left-0
                      mt-4
                      w-full
                      rounded-[16.912px]
                      border
                      border-[#7478895c]
                      bg-[#1e2540]/90
                      backdrop-blur-xl
                      p-6
                      md:hidden
                      z-50! 
                    "
                >
                  <ul className="flex flex-col gap-6 z-50!">
                    {[
                      { label: "Align", id: "align" },
                      { label: "Perform", id: "perform" },
                      { label: "Decode", id: "decode" },
                      { label: "Ask", id: "ask" },
                    ].map((item) => (
                      <li
                        key={item.id}
                        onClick={() => {
                          setMobileMenuOpen(false);
                          scrollToSection(item.id);
                        }}
                        className="
                        cursor-pointer
                        text-[#F8F7FC]/80
                        text-[18px]
                        font-Satoshi
                        uppercase
                        hover:text-[#F8F7FC]
                        transition
                      "
                      >
                        {item?.label}
                      </li>
                    ))}
                                        <li className="text-[#F8F7FC] font-Satoshi">
                      <a href={LOGIN_URL}>Member login</a>
                    </li>
                    <li
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-[#F8F7FC] font-Satoshi"
                    >
                      <JoinLink />
                    </li>
                  </ul>
                </div>
              )}
            </div>
          </motion.header>
        </div>
      </section>

      {/* normal section */}
      <main className="flex justify-center ">
        <section className="site-container relative z-30! flex flex-col items-center! justify-between">
          <SectionReveal>
            <div ref={sectionRef} className="relative w-full!">
              <div
                id="align"
                className="section-y relative z-10 w-full flex flex-col items-center justify-start gap-10 lg:gap-12 h-auto"
              >
                <div className="flex flex-col items-center gap-5">
                  <h2 className="t-h2 text-center">
                    Where Cycles
                    <br className="md:hidden" /> Meet the Tape
                  </h2>

                  <h4 className="t-lead text-center mx-auto max-w-[44rem]">
                    Ology keeps a running record of the sky beside the market.{" "}
                    What is in effect now, what comes next, and what the record
                    holds.
                  </h4>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 28 }}
                  animate={
                    showCards ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }
                  }
                  transition={{ duration: 0.9, ease: EASE, delay: 0.08 }}
                  className="hidden lg:block w-full"
                >
                  {/* AHEAD */}
                  <div className=" flex flex-col w-full gap-[30px]">
                    <CardCarousel key={allCards.length} items={allCards} />
                  </div>
                </motion.div>

                <div className="relative mx-auto flex w-full max-w-[520px] flex-col items-center gap-6 lg:hidden">
                  <motion.div
                    ref={cardScrollRef}
                    onScroll={handleCardScroll}
                    className="w-full! flex overflow-x-auto snap-x snap-mandatory scrollbar-none gap-[20px]"
                  >
                    {visibleCards.map((data, id) => {
                      const status = statusOf(data);
                      const style = cardStyle(data.read);

                      return (
                        <div
                          key={id}
                          className="
                        relative
                        flex h-auto min-h-[250px]
                        w-full shrink-0 snap-center
                        p-[22px] md:p-[27.23px]
                        flex-col justify-between

                        bg-[#0D1220]/95
                        rounded-[9.757px]
                        border-[0.61px] border-[#2A2933]
                        backdrop-blur-xl

                        overflow-hidden
                        transition-all duration-500
                        z-30
                      "
                        >
                          <div className="w-full flex justify-between items-center ">
                            <h3 className="text-[#8B8996] font-Satoshi text-[12.638px] font-bold leading-[120%] tracking-[2.148px] uppercase">
                              {data.date}
                            </h3>

                            <div className="flex justify-start items-center gap-[8px]">
                              <div
                                className="w-[16.96px] h-[16.96px] rounded-full flex justify-center items-center"
                                style={style.button}
                              >
                                <div
                                  className="w-[10.64px] h-[10.64px] rounded-full"
                                  style={{ background: style.dot.background }}
                                />
                              </div>

                              <p className="text-[#F8F7FC] font-Satoshi text-[10.5px] font-normal leading-[120%] tracking-[1.6px] uppercase">
                                {data.read}
                              </p>
                            </div>
                          </div>

                          <div className="gap-[31.38px] flex flex-col mt-6 md:mt-3">
                            <h2 className="text-[#F8F7FC] font-Recoleta text-[18px] font-normal leading-[130%]">
                              {data.title}
                            </h2>

                            <p className="text-[#F8F7FC] font-Satoshi text-[15px] font-normal leading-[150%] text-[#F8F7FC]/80 -mt-4">
                              {data.content}
                            </p>
                          </div>

                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="537"
                            height="1"
                            viewBox="0 0 537 1"
                            fill="none"
                            className="mt-4 md:mt-0"
                          >
                            <path
                              d="M-1.52588e-05 0.484375L536.619 0.484375"
                              stroke="#6C8BA4"
                              strokeOpacity="0.1"
                              strokeWidth="0.968858"
                            />
                          </svg>

                          <div className="w-full flex justify-between items-center py-[6.6px] mt-4 md:mt-0 gap-4 lg:gap-auto">
                            <button
                              type="button"
                              className="flex gap-[20.2px] py-[7.318px] lg:py-[14.408px] px-[12.192px] lg:px-[15.88px] rounded-[6.098px]"
                              style={style.button}
                            >
                              <span className="text-center justify-center text-slate-50 text-[10.5px] font-bold tracking-[0.08em] font-Satoshi uppercase leading-6">
                                {data.button_text}
                              </span>
                            </button>

                            <div className="flex flex-col items-end justify-between gap-[17.26px]">
                              {data.outcome_tag && (
                                <p
                                  className="font-mono text-[10.13px] font-normal leading-[120%] tracking-[2.148px] uppercase px-2 py-[2px] rounded-[4px]"
                                  style={style.outcome}
                                >
                                  {data.outcome_tag}
                                </p>
                              )}

                              <div className="flex text-white items-center gap-[14.5px]">
                                {data.icon.map((svg: any, i: number) => {
                                  if (i !== 1) {
                                    return (
                                      <div
                                        key={i}
                                        className="w-[22.586px] h-[22.586px] flex items-center justify-center text-white"
                                        dangerouslySetInnerHTML={{
                                          __html: svg,
                                        }}
                                      />
                                    );
                                  }

                                  return (
                                    <div
                                      key={i}
                                      className="w-[12.8px] h-[12.4px] flex items-center justify-center text-white"
                                      dangerouslySetInnerHTML={{ __html: svg }}
                                    />
                                  );
                                })}
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </motion.div>

                  {/* Dot indicator pill. Hidden, the counter under it says the same
                      thing without 22 dots (OLG-251). */}
                  <div className="hidden">
                    <div
                      className="inline-flex items-center"
                      style={{
                        height: "20px",
                        padding: "4px 4px 4px 5px",
                        gap: "3px",
                        borderRadius: "23px",
                        background: "rgba(92, 92, 92, 0.60)",
                      }}
                    >
                      {visibleCards.map((_, id) => (
                        <div
                          key={id}
                          className={
                            visibleCards.length > 12
                              ? "h-[7px] w-[7px]"
                              : "h-[12px] w-[12px]"
                          }
                          style={
                            id === activeCardIndex
                              ? { borderRadius: "12px", background: "#D9D9D9" }
                              : {
                                  borderRadius: "12px",
                                  border: "1px solid #D9D9D9",
                                }
                          }
                        />
                      ))}
                    </div>
                  </div>

                  {/* active label — ACTIVE / AHEAD / RECORD, printed straight from statusOf() */}
                  <div className="h-[16px] relative overflow-hidden">
                    <AnimatePresence mode="wait">
                      <motion.p
                        key={activeCardIndex}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.25 }}
                        className="font-Satoshi text-[11px] font-bold tracking-[2px] uppercase whitespace-nowrap"
                        style={{ color: "#D8DAE8" }}
                      >
                        {statusOf(visibleCards[activeCardIndex])}
                      </motion.p>
                    </AnimatePresence>
                  </div>

                  {/* Index counter e.g. 1/18 */}
                  <p className="text-[#F8F7FC] font-Satoshi text-[10.485px] tracking-[2px]">
                    {activeCardIndex + 1} // {visibleCards.length}
                  </p>

                </div>
              </div>

              {/* line here */}

              <div className="absolute top-0 left-1/2 right-1/2 -mx-[50vw] w-screen h-full z-0 pointer-events-none overflow-hidden">
                {Array.from({ length: BLOCKS }).map((_, block) => (
                  <div
                    key={block}
                    className="absolute left-0 right-0 flex h-full"
                    style={{ top: `${block * 100}vh` }}
                  >
                    {Array.from({ length: LINES }).map((_, i) => {
                      const isActive = activeLines[i];

                      return (
                        <div key={i} className="relative flex-1">
                          <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-white/4" />

                          {isActive && (
                            <motion.div
                              className="absolute left-1/2 top-0 -translate-x-1/2"
                              animate={{
                                y: ["-15vh", "115vh"],
                                opacity: [0, 1, 0],
                              }}
                              transition={{
                                duration: 10 + (i % 3),
                                repeat: Infinity,
                                ease: "linear",
                                delay: block * 0.8 + i * 0.35,
                              }}
                            >
                              <div
                                className="absolute left-1/2 -translate-x-1/2 w-px h-20"
                                style={{
                                  background:
                                    "linear-gradient(to top, rgba(255,255,255,0.22), rgba(255,255,255,0.08), transparent)",
                                }}
                              />
                            </motion.div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </SectionReveal>

          {/* COSMIC RHYTHM */}
          <section className="relative w-full flex justify-center">
            <div className="relative w-full">
              <div
                id="perform"
                ref={formRef}
                className="section-y relative z-10 w-full flex flex-col lg:flex-row justify-center lg:justify-between gap-12 lg:gap-16 items-center"
              >
                {/* DESKTOP, the sample archetype (lg+) */}
                <motion.div
                  initial={{ opacity: 0, y: 28 }}
                  animate={
                    showForm ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }
                  }
                  transition={{ duration: 0.9, ease: EASE, delay: 0.08 }}
                  className="hidden lg:block flex-1 min-w-0 max-w-[540px] z-20"
                >
                  <div className="flex flex-col gap-5">
                    {/* OLG-267. Heading, line and form share one column width. */}
                    <h2 className="t-h2">
                      Find your trader type.
                    </h2>

                    <h4 className="t-lead">
                      Ology reads your birth date, time, and place into one of
                      fifteen archetypes. Here is one.
                    </h4>
                  </div>

                  {/* OLG-518. A sample archetype and the one way in. */}
                  <SampleArchetype className="mt-9" />
                </motion.div>

                {/* MOBILE / TABLET, the sample archetype (< lg) */}
                <div
                  className="flex relative lg:hidden z-50! flex-1 w-full min-w-0 flex-col items-center gap-10 z-20"
                >
                  <div className="flex flex-col items-center gap-5">
                    <h3 className="t-h2 text-center">
                      Find your trader type.
                    </h3>

                    <h4 className="t-lead text-center mx-auto max-w-[44rem]">
                      Ology reads your birth date, time, and place into one of fifteen
                      archetypes. Here is one.
                    </h4>
                  </div>

                  {/* MOBILE PHONE MOCKUP */}
                  <PhoneFrame className="block lg:hidden shrink-0 w-[38vw] max-w-[180px]">
                    <LazyVideo
                      src="/archetypereel3.mp4"
                      poster="/archetypereel3-poster.webp"
                      className="h-full w-full object-cover"
                    />
                  </PhoneFrame>

                  {/* OLG-518. A sample archetype and the one way in. The site
                      no longer takes applications or reads an archetype. */}
                  <SampleArchetype className="max-w-[540px]" />
                </div>

                {/* DESKTOP PHONE MOCKUP. OLG-254, true frame ratio, sized to fit
                    the window with the section's heading and form. */}
                <PhoneFrame className="hidden lg:block shrink-0 h-[min(620px,calc(100svh-190px))]">
                  <LazyVideo
                    src="/archetypereel3.mp4"
                    poster="/archetypereel3-poster.webp"
                    className="h-full w-full object-cover"
                  />
                </PhoneFrame>
              </div>

              <div className="block lg:hidden absolute top-0 left-1/2 right-1/2 -mx-[50vw] w-screen h-full z-0 pointer-events-none overflow-hidden">
                {Array.from({ length: BLOCKS }).map((_, block) => (
                  <div
                    key={block}
                    className="absolute left-0 right-0 flex h-full"
                    style={{ top: `${block * 100}vh` }}
                  >
                    {Array.from({ length: LINES }).map((_, i) => {
                      const isActive = activeLines[i];

                      return (
                        <div key={i} className="relative flex-1">
                          <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-white/4" />

                          {isActive && (
                            <motion.div
                              className="absolute left-1/2 top-0 -translate-x-1/2"
                              animate={{
                                y: ["-15vh", "115vh"],
                                opacity: [0, 1, 0],
                              }}
                              transition={{
                                duration: 10 + (i % 3),
                                repeat: Infinity,
                                ease: "linear",
                                delay: block * 0.8 + i * 0.35,
                              }}
                            >
                              <div
                                className="absolute left-1/2 -translate-x-1/2 w-px h-20"
                                style={{
                                  background:
                                    "linear-gradient(to top, rgba(255,255,255,0.22), rgba(255,255,255,0.08), transparent)",
                                }}
                              />
                            </motion.div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </section>

          <SectionReveal>
            <div className="relative w-full">
              <div
                id="decode"
                ref={layerRef}
                className="section-y relative z-10 w-full h-auto flex flex-col items-center gap-10 lg:gap-12"
              >
                <div className="flex flex-col items-center gap-5">
                  <h2 className="t-h2 text-center">
                    The Missing Layer in Modern Market Tools
                  </h2>

                  <h4 className="t-lead text-center mx-auto max-w-[44rem]">
                    Every tool describes the market. Ology describes the person about to
                    act on it.
                  </h4>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 28 }}
                  animate={
                    showLayers ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }
                  }
                  transition={{ duration: 0.9, ease: EASE, delay: 0.08 }}
                  className="hidden w-full md:flex items-stretch"
                >
                  {missingLayers.map((data, id) => (
                    <React.Fragment key={id}>
                      {/* Card */}
                      <div
                        className="
                        relative
                        flex-1 min-w-0
                        flex
                        flex-col
                        gap-6
                        p-5 lg:p-7
                        rounded-[16.912px]
                        bg-[rgba(19,25,43,0.94)]
                        backdrop-blur-[2px]
                        border border-white/20
                        shadow-inner
                        overflow-hidden
                        transition-all duration-500
                      "
                      >
                        <div className="flex justify-center">
                          <h4 className="text-[#F8F7FC] text-center font-Satoshi text-[11px] font-bold leading-[140%] tracking-[0.14em] uppercase">
                            {data.heading}
                          </h4>
                        </div>
                        <img src={data.imgPath} alt="" className="h-auto w-full" />

                        <div className="flex flex-col gap-4 items-center">
                          <h3 className="t-card-title text-center min-h-[2.6em] flex items-center justify-center">
                            {data.title}
                          </h3>

                          <p className="t-body text-center">
                            {data.subtitle}
                          </p>
                        </div>
                      </div>

                      {/* Divider */}
                      {id < missingLayers.length - 1 && (
                        <div className="hidden md:flex justify-center items-center px-2 lg:px-4 shrink-0">
                          <svg
                            width="31"
                            height="47"
                            viewBox="0 0 31 47"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <rect
                              y="8.28125"
                              width="30.6382"
                              height="30"
                              rx="15"
                              fill="#7FA8D4"
                              fillOpacity="0.1"
                            />
                            <path
                              d="M11.0478 22.9958L14.7883 22.9958L14.7883 19.2553L15.8473 19.2553L15.8473 22.9958L19.5878 22.9958L19.5878 24.0548L15.8473 24.0548L15.8473 27.8124L14.7883 27.8124L14.7883 24.0548L11.0478 24.0548L11.0478 22.9958Z"
                              fill="white"
                              fillOpacity="0.8"
                            />
                          </svg>
                        </div>
                      )}
                    </React.Fragment>
                  ))}
                </motion.div>

                <>
                  {/* Scrollable cards - mobile only */}
                  <motion.div
                    ref={scrollRef}
                    onScroll={handleScroll}
                    className="flex md:hidden w-full snap-x snap-mandatory overflow-x-auto gap-4 scrollbar-none"
                  >
                    {missingLayers.map((data, id) => (
                      <div
                        key={id}
                        className="
                          relative
                          w-full
                          shrink-0
                          snap-center
                          flex
                          flex-col
                          gap-[31.381px]
                          p-[22px]
                          rounded-[16.912px]
                          bg-[rgba(30,37,64,0.15)]
                          backdrop-blur-[2px]
                          border border-white/20
                          shadow-inner
                          overflow-hidden
                          transition-all duration-500
                        "
                      >
                        <div className="flex justify-center">
                          <h4 className="text-[#F8F7FC] text-center font-Satoshi text-[11px] font-bold leading-[140%] tracking-[0.14em] uppercase">
                            {data.heading}
                          </h4>
                        </div>
                        <img src={data.imgPath} alt="" className="h-auto w-full" />

                        <div className="flex flex-col gap-4 items-center">
                          <h3 className="t-card-title text-center min-h-[2.6em] flex items-center justify-center">
                            {data.title}
                          </h3>

                          <p className="t-body text-center">
                            {data.subtitle}
                          </p>
                        </div>
                      </div>
                    ))}
                  </motion.div>

                  {/* Dot indicator pill - mobile only */}
                  <div className="flex md:hidden justify-center">
                    <div
                      className="inline-flex items-start"
                      style={{
                        height: "20px",
                        padding: "4px 4px 4px 5px",
                        gap: "12px",
                        borderRadius: "23px",
                        background: "rgba(92, 92, 92, 0.60)",
                      }}
                    >
                      {missingLayers.map((_, id) => (
                        <div
                          key={id}
                          className="h-[12px] w-[12px]"
                          style={
                            id === activeIndex
                              ? {
                                  borderRadius: "12px",
                                  background: "#D9D9D9",
                                }
                              : {
                                  borderRadius: "12px",
                                  border: "1px solid #D9D9D9",
                                }
                          }
                        />
                      ))}
                    </div>
                  </div>
                </>

                {/* <div className="absolute inset-0 flex ">
              {Array.from({ length: LINES }).map((_, i) => {
                const isActive = activeLines[i];

                return (
                  <div key={i} className="relative flex-1">
                    <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-white/10" />

                    {isActive && (
                      <motion.div
                        className="absolute left-1/2 top-0 h-22.5 w-px -translate-x-1/2"
                        style={{
                          background:
                            "linear-gradient(to bottom, transparent, rgba(255,255,255,1), transparent)",
                        }}
                        animate={{
                          y: ["-20vh", "120vh"],
                          opacity: [0, 1, 0],
                        }}
                        transition={{
                          duration: 4 + (i % 3),
                          repeat: Infinity,
                          ease: "linear",
                          delay: i * 0.4,
                        }}
                      />
                    )}
                  </div>
                );
              })}
            </div> */}
              </div>
              {/* line here */}

              <div className="absolute top-0 left-1/2 right-1/2 -mx-[50vw] w-screen h-full z-0 pointer-events-none overflow-hidden">
                {Array.from({ length: BLOCKS }).map((_, block) => (
                  <div
                    key={block}
                    className="absolute left-0 right-0 flex h-full"
                    style={{ top: `${block * 100}vh` }}
                  >
                    {Array.from({ length: LINES }).map((_, i) => {
                      const isActive = activeLines[i];

                      return (
                        <div key={i} className="relative flex-1">
                          <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-white/4" />

                          {isActive && (
                            <motion.div
                              className="absolute left-1/2 top-0 -translate-x-1/2"
                              animate={{
                                y: ["-15vh", "115vh"],
                                opacity: [0, 1, 0],
                              }}
                              transition={{
                                duration: 10 + (i % 3),
                                repeat: Infinity,
                                ease: "linear",
                                delay: block * 0.8 + i * 0.35,
                              }}
                            >
                              <div
                                className="absolute left-1/2 -translate-x-1/2 w-px h-20"
                                style={{
                                  background:
                                    "linear-gradient(to top, rgba(255,255,255,0.22), rgba(255,255,255,0.08), transparent)",
                                }}
                              />
                            </motion.div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </SectionReveal>

          <SectionReveal>
            <div className="relative w-full">
              <div
                id="ask"
                ref={faqsRef}
                className="section-y relative z-10 w-full h-auto flex xl:flex-row flex-col xl:justify-between justify-start items-center xl:gap-16 gap-10"
              >
                <div className="flex flex-col gap-5 items-center xl:items-start xl:max-w-[26rem] xl:shrink-0">
                  <h2 className="t-h2">
                    FAQs
                  </h2>

                  <h4 className="t-lead text-center xl:text-start max-w-[36rem]">
                    Plain answers on the profile, the method, and what Ology
                    will never do. No astrology knowledge required.
                  </h4>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 28 }}
                  animate={
                    showFaqs ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }
                  }
                  transition={{ duration: 0.9, ease: EASE, delay: 0.08 }}
                  className="hidden xl:block w-full max-w-[780px]"
                >
                  <FAQAccordion />
                </motion.div>

                <div className="block xl:hidden w-full flex flex-col gap-4 items-center z-50!">
                  <FAQAccordion />
                </div>
              </div>

              <div className="block lg:hidden absolute top-0 left-1/2 right-1/2 -mx-[50vw] w-screen h-full z-0 pointer-events-none overflow-hidden">
                {Array.from({ length: BLOCKS }).map((_, block) => (
                  <div
                    key={block}
                    className="absolute left-0 right-0 flex h-full"
                    style={{ top: `${block * 100}vh` }}
                  >
                    {Array.from({ length: LINES }).map((_, i) => {
                      const isActive = activeLines[i];

                      return (
                        <div key={i} className="relative flex-1">
                          <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-white/4" />

                          {isActive && (
                            <motion.div
                              className="absolute left-1/2 top-0 -translate-x-1/2"
                              animate={{
                                y: ["-15vh", "115vh"],
                                opacity: [0, 1, 0],
                              }}
                              transition={{
                                duration: 10 + (i % 3),
                                repeat: Infinity,
                                ease: "linear",
                                delay: block * 0.8 + i * 0.35,
                              }}
                            >
                              <div
                                className="absolute left-1/2 -translate-x-1/2 w-px h-20"
                                style={{
                                  background:
                                    "linear-gradient(to top, rgba(255,255,255,0.22), rgba(255,255,255,0.08), transparent)",
                                }}
                              />
                            </motion.div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </SectionReveal>

          {/* OLG-234. Full width closing section. The parent column already
              centers it, so it needs no negative margin. The old
              ml-[calc(50%-50vw)] shifted it a second time and left a dark
              strip down the right edge on wide windows. */}
          <motion.section
            className="relative w-screen max-w-none shrink-0 min-h-screen h-auto overflow-hidden"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.div
              className="absolute inset-0 w-full h-screen overflow-hidden flex items-center justify-center"
              style={{ perspective: "2600px" }}
            >
              {/* Mobile grid - 3 cols x 10 rows, fixed 342px row height */}
              <div
                className="grid grid-cols-3 lg:hidden w-full h-screen"
                style={{ gridTemplateRows: "repeat(6, 1fr)" }}
              >
                {mobileImages.map((img, index) => {
                  const cols = 3;
                  const col = index % cols;
                  const row = Math.floor(index / cols);

                  const baseDelay = 1;
                  const staggerStep = 0.045;
                  const order = row + col;
                  const itemDelay = baseDelay + order * staggerStep;

                  return (
                    <motion.div
                      key={index}
                      className="relative w-full h-full overflow-hidden"
                      initial={{ opacity: 0, scale: 1, filter: "blur(1px)" }}
                      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                      transition={{
                        duration: 1.4,
                        delay: itemDelay,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      style={{
                        transformStyle: "preserve-3d",
                        willChange: "transform, opacity, filter",
                        backfaceVisibility: "hidden",
                      }}
                    >
                      <div className="relative w-full h-full">
                        <Image
                          src={img}
                          alt=""
                          fill
                          priority
                          sizes="33vw"
                          className="object-cover pointer-events-none select-none"
                        />
                        <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/40" />
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Desktop grid - 6 cols x 5 rows, fills parent height */}
              <div className="absolute inset-0 hidden lg:grid lg:grid-cols-6 lg:grid-rows-5 w-full h-full">
                {images.map((img, index) => {
                  const cols = 6;
                  const col = index % cols;
                  const row = Math.floor(index / cols);

                  const baseDelay = 1;
                  const staggerStep = 0.045;
                  const order = row + col;
                  const itemDelay = baseDelay + order * staggerStep;

                  return (
                    <motion.div
                      key={index}
                      className="relative min-w-0 min-h-0 overflow-hidden"
                      initial={{ opacity: 0, scale: 1, filter: "blur(1px)" }}
                      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                      transition={{
                        duration: 1.4,
                        delay: itemDelay,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      style={{
                        transformStyle: "preserve-3d",
                        willChange: "transform, opacity, filter",
                        backfaceVisibility: "hidden",
                      }}
                    >
                      <div className="relative w-full h-full scale-[1]">
                        <Image
                          src={img}
                          alt=""
                          fill
                          priority
                          sizes="17vw"
                          className="object-cover scale-[1.03] pointer-events-none select-none"
                        />
                        <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/40" />
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>

            <div className="flex flex-col items-center justify-between gap-16 pt-32 lg:pt-28 w-auto min-h-[76svh] lg:min-h-[85vh]">
              <motion.div
                className="site-container relative z-10 my-auto flex min-h-fit xl:items-center items-start justify-center"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.8,
                  delay: 0.2,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="flex max-w-335 flex-col items-center gap-10">
                  <div className="flex flex-col gap-5">
                    <h2 className="t-h2 text-center">
                      Ancient Patterns. <br className="block lg:hidden" />{" "}
                      Modern Lens.
                    </h2>

                    <p className="t-lead mx-auto max-w-[44rem] text-center">
                      Ology aligns your birth chart, collective sentiment, and
                      live market conditions into a single personalized timing
                      layer. It brings context to real decisions and leaves the
                      decisions where they belong, with you.
                    </p>
                  </div>

                  <JoinLink className="btn-glass" />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.8,
                  delay: 0.2,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="
             
              
              w-full
           
              gap-[30px]
              pt-[28px]
              lg:absolute
              pb-[10px]
              z-50!
              -mt-10
              lg:bottom-10
              flex flex-col items-center!
              
          
            "
              >
                <div className="site-container flex flex-col gap-4 items-center xl:grid xl:grid-cols-[1fr_auto_1fr] xl:gap-8">
                  <Link href="#hero" className="xl:justify-self-start">
                    <div className="flex justify-start items-center gap-5">
                      <div className="hidden lg:block">
                        <svg
                          width="20"
                          height="34"
                          viewBox="0 0 20 34"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M10.3496 25.2133C4.50781 25.2133 0.760247 20.7516 0.760247 15.7369C0.760247 10.6115 4.65477 6.77663 9.68826 6.77663C15.1994 6.77663 19.0204 10.9802 19.0204 16.1425C19.0204 21.231 15.53 25.2133 10.3496 25.2133ZM10.7905 23.9965C13.6563 23.9965 15.7872 21.3785 15.7872 17.2487C15.7872 12.0864 13.0684 7.99345 9.32085 7.99345C6.19788 7.99345 4.03018 10.5746 4.03018 14.7044C4.03018 19.4242 6.74899 23.9965 10.7905 23.9965Z"
                            fill="#F8F7FC"
                          />
                          <path
                            d="M0.495371 0.0598119C0.885003 -0.131338 1.487 0.138943 2.25581 0.823759C3.02207 1.50631 3.94193 2.59017 4.95557 3.99447C6.98242 6.80247 9.37798 10.8829 11.661 15.5701C13.9441 20.2573 15.6809 24.661 16.6438 27.991C17.1253 29.6564 17.4125 31.0506 17.4785 32.0767C17.5447 33.1062 17.3875 33.749 16.9978 33.9402C16.6082 34.1313 16.0062 33.861 15.2374 33.1762C14.5939 32.603 13.842 31.7467 13.0172 30.6553C12.8599 30.4471 12.7 30.2304 12.5376 30.0055C11.5652 28.6584 10.508 27.0183 9.41899 25.1588H9.80213C11.2132 27.4986 12.5478 29.3986 13.6592 30.6553C14.7814 31.9243 15.6759 32.5373 16.1913 32.2844C17.6546 31.5665 15.5077 24.1415 11.3961 15.7001C7.28449 7.25884 2.76518 0.997758 1.30188 1.71559C0.756021 1.9834 0.712545 3.18459 1.08604 5.02369C1.39058 6.52323 1.97232 8.44689 2.78498 10.6345L2.77393 10.613L2.56112 10.976L2.5565 10.9762C1.84983 9.1567 1.27425 7.47833 0.8494 6.00898C0.751089 5.66897 0.660858 5.34027 0.578977 5.02369C0.259813 3.78968 0.0672037 2.73989 0.0146837 1.92329C-0.0515271 0.893769 0.10574 0.250968 0.495371 0.0598119Z"
                            fill="#F8F7FC"
                          />
                        </svg>
                      </div>

                      <h4 className="text-[#F8F7FC] text-center font-Satoshi text-[13px] lg:text-[14px] font-medium leading-[140%]">
                        Timing intelligence for modern markets.
                      </h4>
                    </div>
                  </Link>
                  <div className="flex justify-center items-center gap-10">
                                        <a href={LOGIN_URL}>
                      <h5 className="text-[#F8F7FC] font-Satoshi text-[13px] lg:text-[14px] font-normal leading-normal">
                        Member login
                      </h5>
                    </a>
                    <Link href="/privacy-policy">
                      <h5 className="text-[#F8F7FC] font-Satoshi text-[13px] lg:text-[14px] font-normal leading-normal">
                        Privacy
                      </h5>
                    </Link>
                    <Link href="/Terms-of-service">
                      <h5 className="text-[#F8F7FC] font-Satoshi text-[13px] lg:text-[14px] font-normal leading-normal">
                        Terms
                      </h5>
                    </Link>

                    <Link
                      href="mailto:hello@ologyapp.com?subject=Ology%20Inquiry"
                      target="_blank"
                    >
                      <h5 className="text-[#F8F7FC] font-Satoshi text-[13px] lg:text-[14px] font-normal leading-normal">
                        Contact
                      </h5>
                    </Link>
                  </div>

                  <div className="flex justify-start items-center gap-[28px] xl:justify-self-end">
                    <Link href="https://x.com/OlogyHQ" target="_blank">
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 23 23"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M17.4323 1.81104H20.6412L13.6307 9.82363L21.878 20.727H15.4204L10.3626 14.1141L4.57527 20.727H1.36441L8.86288 12.1566L0.951172 1.81104H7.57271L12.1445 7.8554L17.4323 1.81104ZM16.306 18.8063H18.0841L6.60655 3.63084H4.69846L16.306 18.8063Z"
                          fill="white"
                        />
                      </svg>
                    </Link>
                    <Link
                      href="https://www.instagram.com/ologyapp/"
                      target="_blank"
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 23 23"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <g clipPath="url(#clip0_453_1182)">
                          <path
                            d="M11.4146 2.05553C14.4645 2.05553 14.8256 2.0689 16.0251 2.12241C17.1398 2.17146 17.7417 2.35873 18.143 2.51479C18.6736 2.71989 19.0571 2.96959 19.4539 3.36643C19.8552 3.76772 20.1005 4.14672 20.3056 4.67732C20.4616 5.07862 20.6489 5.68502 20.6979 6.79527C20.7514 7.99916 20.7648 8.36033 20.7648 11.4057C20.7648 14.4556 20.7514 14.8167 20.6979 16.0162C20.6489 17.1309 20.4616 17.7328 20.3056 18.1341C20.1005 18.6647 19.8508 19.0482 19.4539 19.445C19.0526 19.8463 18.6736 20.0915 18.143 20.2966C17.7417 20.4527 17.1353 20.64 16.0251 20.689C14.8212 20.7425 14.46 20.7559 11.4146 20.7559C8.36479 20.7559 8.00362 20.7425 6.80419 20.689C5.68948 20.64 5.08754 20.4527 4.68624 20.2966C4.15564 20.0915 3.77218 19.8418 3.37534 19.445C2.97405 19.0437 2.72881 18.6647 2.5237 18.1341C2.36764 17.7328 2.18037 17.1264 2.13133 16.0162C2.07782 14.8123 2.06444 14.4511 2.06444 11.4057C2.06444 8.35587 2.07782 7.9947 2.13133 6.79527C2.18037 5.68056 2.36764 5.07862 2.5237 4.67732C2.72881 4.14672 2.97851 3.76326 3.37534 3.36643C3.77664 2.96513 4.15564 2.71989 4.68624 2.51479C5.08754 2.35873 5.69394 2.17146 6.80419 2.12241C8.00362 2.0689 8.36479 2.05553 11.4146 2.05553ZM11.4146 0C8.31574 0 7.92782 0.0133765 6.71056 0.0668826C5.49775 0.120389 4.66395 0.316578 3.94162 0.597485C3.18807 0.891768 2.55046 1.27969 1.9173 1.9173C1.27969 2.55046 0.891768 3.18807 0.597485 3.93716C0.316578 4.66395 0.120389 5.49329 0.0668826 6.7061C0.0133765 7.92782 0 8.31574 0 11.4146C0 14.5135 0.0133765 14.9014 0.0668826 16.1187C0.120389 17.3315 0.316578 18.1653 0.597485 18.8877C0.891768 19.6412 1.27969 20.2788 1.9173 20.912C2.55046 21.5451 3.18807 21.9375 3.93716 22.2273C4.66395 22.5082 5.49329 22.7044 6.7061 22.7579C7.92336 22.8114 8.31128 22.8248 11.4102 22.8248C14.5091 22.8248 14.897 22.8114 16.1143 22.7579C17.3271 22.7044 18.1609 22.5082 18.8832 22.2273C19.6323 21.9375 20.2699 21.5451 20.903 20.912C21.5362 20.2788 21.9286 19.6412 22.2184 18.8921C22.4993 18.1653 22.6955 17.336 22.749 16.1232C22.8025 14.9059 22.8159 14.518 22.8159 11.4191C22.8159 8.3202 22.8025 7.93228 22.749 6.71502C22.6955 5.50221 22.4993 4.66841 22.2184 3.94607C21.9375 3.18807 21.5496 2.55046 20.912 1.9173C20.2788 1.28415 19.6412 0.891768 18.8921 0.601944C18.1653 0.321037 17.336 0.124848 16.1232 0.0713415C14.9014 0.0133765 14.5135 0 11.4146 0Z"
                            fill="white"
                          />
                          <path
                            d="M11.4146 5.55127C8.17753 5.55127 5.55127 8.17753 5.55127 11.4146C5.55127 14.6518 8.17753 17.278 11.4146 17.278C14.6518 17.278 17.278 14.6518 17.278 11.4146C17.278 8.17753 14.6518 5.55127 11.4146 5.55127ZM11.4146 15.218C9.31453 15.218 7.61125 13.5148 7.61125 11.4146C7.61125 9.31453 9.31453 7.61125 11.4146 7.61125C13.5148 7.61125 15.218 9.31453 15.218 11.4146C15.218 13.5148 13.5148 15.218 11.4146 15.218Z"
                            fill="white"
                          />
                          <path
                            d="M18.8787 5.31955C18.8787 6.07755 18.2634 6.68842 17.5099 6.68842C16.7519 6.68842 16.141 6.07309 16.141 5.31955C16.141 4.56155 16.7563 3.95068 17.5099 3.95068C18.2634 3.95068 18.8787 4.566 18.8787 5.31955Z"
                            fill="white"
                          />
                        </g>
                        <defs>
                          <clipPath id="clip0_453_1182">
                            <rect
                              width="22.8293"
                              height="22.8293"
                              fill="white"
                            />
                          </clipPath>
                        </defs>
                      </svg>
                    </Link>
                    <a
                      href="https://www.linkedin.com/company/ologyapp/"
                      target="_blank"
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 23 23"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <g clipPath="url(#clip0_453_1183)">
                          <path
                            d="M21.1394 0H1.68544C0.753544 0 0 0.735709 0 1.64531V21.1795C0 22.0891 0.753544 22.8293 1.68544 22.8293H21.1394C22.0713 22.8293 22.8293 22.0891 22.8293 21.184V1.64531C22.8293 0.735709 22.0713 0 21.1394 0ZM6.77298 19.4539H3.38426V8.55652H6.77298V19.4539ZM5.07862 7.07172C3.99066 7.07172 3.11227 6.19333 3.11227 5.10983C3.11227 4.02633 3.99066 3.14794 5.07862 3.14794C6.16212 3.14794 7.04051 4.02633 7.04051 5.10983C7.04051 6.18887 6.16212 7.07172 5.07862 7.07172ZM19.4539 19.4539H16.0697V14.1568C16.0697 12.895 16.0474 11.2675 14.3084 11.2675C12.5472 11.2675 12.2796 12.6453 12.2796 14.0676V19.4539H8.89985V8.55652H12.1459V10.0458H12.1905C12.6408 9.18967 13.7466 8.28453 15.3919 8.28453C18.8208 8.28453 19.4539 10.5407 19.4539 13.4746V19.4539Z"
                            fill="white"
                          />
                        </g>
                        <defs>
                          <clipPath id="clip0_453_1183">
                            <rect
                              width="22.8293"
                              height="22.8293"
                              fill="white"
                            />
                          </clipPath>
                        </defs>
                      </svg>
                    </a>
                  </div>
                </div>

                <div className="site-container text-center">
                  <p className="text-[#E8E9F3]/55 text-center font-Satoshi text-[12px] lg:text-[13px] font-normal leading-[140%]">
                    Ology provides behavioral and timing context for
                    informational purposes only and is not an investment
                    adviser. © {new Date().getFullYear()} Ology Intelligence, Inc.
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Dark overlay and blur, always on. They used to fade in 1.5s
                after arrival, so the raw stock photos showed sharp first. */}
            <div className="absolute inset-0 bg-[rgba(16,21,36,0.85)] pointer-events-none" />
            <div className="absolute inset-0 backdrop-blur-lg pointer-events-none" />
          </motion.section>
        </section>
      </main>
    </div>
  );
}
