// OLG-545. What the v2 pages do once a script may run. Carried from the
// approved interactive reference (site.js), behaviour for behaviour.
//
// Everything here works on what the server already wrote. It adds no words
// and fetches nothing but pictures the visitor asks for. Every listener is
// tied to one signal, so leaving the page removes all of them.
//
// What it does NOT do, on purpose. It never touches the join links. Those
// are the site's own JoinLink, which carries the referral code and the
// first touch tags (lib/joinHref.ts). The reference page rewrote them with
// a shortcut that marked every untagged visitor "website".

const DWELL = 9300; // how long one archetype stays, in ms
const HOLD = 14000; // how long the wheel rests after a visitor turns it by hand, in ms
const STEP = 24; // degrees the hand travels per archetype

export function enhance(doc: Document): () => void {
  const root = doc.querySelector<HTMLElement>(".o2");
  if (!root) return () => {};
  const ac = new AbortController();
  const { signal } = ac;
  const win = doc.defaultView!;
  const $ = <T extends HTMLElement = HTMLElement>(s: string) => root.querySelector<T>(s);
  const all = <T extends HTMLElement = HTMLElement>(s: string) => Array.from(root.querySelectorAll<T>(s));
  const on = <K extends keyof HTMLElementEventMap>(
    el: EventTarget | null | undefined,
    type: K | string,
    fn: (e: HTMLElementEventMap[K]) => void,
    opts: AddEventListenerOptions = {},
  ) => el?.addEventListener(type, fn as EventListener, { ...opts, signal });
  const cleanups: Array<() => void> = [() => ac.abort()];
  const still = win.matchMedia("(prefers-reduced-motion: reduce)");
  // One of a set is shown and the rest are off. The pages mark that with
  // data-off (styled display none), so that with scripts off a plain style
  // can lay every one of them open.
  const setOff = (el: HTMLElement, off: boolean) => (off ? el.setAttribute("data-off", "") : el.removeAttribute("data-off"));

  // ---------- tabs, on both pages
  function chooseTab(tab: HTMLElement) {
    for (const b of Array.from(tab.parentElement!.querySelectorAll<HTMLElement>("[role=tab]"))) {
      b.setAttribute("aria-selected", String(b === tab));
      b.tabIndex = b === tab ? 0 : -1;
      const panel = doc.getElementById(b.getAttribute("aria-controls") ?? "");
      if (panel) setOff(panel, b !== tab);
    }
    const pick = tab.parentElement!.parentElement?.querySelector<HTMLSelectElement>("select#dimension");
    if (pick) pick.value = tab.id;
  }
  for (const bar of all("[role=tablist]")) {
    const items = Array.from(bar.querySelectorAll<HTMLElement>("[role=tab]"));
    items.forEach((t, i) => {
      on(t, "click", () => chooseTab(t));
      on(t, "keydown", (e) => {
        const to = ({ ArrowLeft: (i + items.length - 1) % items.length, ArrowRight: (i + 1) % items.length, Home: 0, End: items.length - 1 } as Record<string, number>)[e.key];
        if (to != null) {
          e.preventDefault();
          chooseTab(items[to]);
          items[to].focus({ preventScroll: true });
        }
      });
    });
  }

  // ---------- the guide's contents list follows the reader
  const chapterLinks = all<HTMLAnchorElement>("[data-chapter]");
  const sections = chapterLinks.map((a) => doc.getElementById(a.dataset.chapter!)!).filter(Boolean);
  function setChapter() {
    if (!sections.length) return;
    let now = sections[0];
    for (const part of sections) if (part.getBoundingClientRect().top < Math.min(280, win.innerHeight * 0.36)) now = part;
    if (win.scrollY + win.innerHeight >= doc.body.scrollHeight - 8) now = sections[sections.length - 1];
    chapterLinks.forEach((a) => {
      if (a.dataset.chapter === now.id) a.setAttribute("aria-current", "location");
      else a.removeAttribute("aria-current");
    });
  }
  chapterLinks.forEach((a, i) =>
    on(a, "click", (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      win.history.replaceState(null, "", `#${sections[i].id}`);
      sections[i].scrollIntoView();
      sections[i].setAttribute("tabindex", "-1");
      sections[i].focus({ preventScroll: true });
    }),
  );
  if (sections.length) {
    setChapter();
    on(win, "scroll", setChapter, { passive: true });
    on(win, "resize", setChapter);
  }

  // ---------- dialogs. The browser's own, so Escape closes them and focus
  // goes back to the control that opened them.
  let afterDialog: () => void = () => {};
  const dialogs = all<HTMLDialogElement>("dialog");
  const show = (d: HTMLDialogElement) => {
    if (!d.open) d.showModal();
    d.scrollTop = 0;
    afterDialog();
  };
  dialogs.forEach((d) => {
    on(d.querySelector(".x"), "click", () => d.close());
    on(d, "click", (e) => {
      const b = d.getBoundingClientRect();
      if (e.target === d && (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom)) d.close();
    });
    on(d, "close", () => afterDialog());
  });
  cleanups.push(() => dialogs.forEach((d) => d.open && d.close()));

  // ---------- the guide. On a phone the five dimensions are one native
  // select, on wider screens they are keyboard tabs. Both turn the same panels.
  const dimension = $<HTMLSelectElement>("select#dimension");
  if (dimension) {
    const box = dimension.closest<HTMLElement>(".dna-box")!;
    const narrow = win.matchMedia("(max-width: 660px)");
    const syncDimension = () => {
      if (narrow.matches) box.setAttribute("data-picker", "");
      else box.removeAttribute("data-picker");
      box.querySelectorAll(".reading-panel").forEach((p) => {
        p.setAttribute("role", narrow.matches ? "region" : "tabpanel");
        if (narrow.matches) p.setAttribute("aria-live", "polite");
        else p.removeAttribute("aria-live");
      });
    };
    syncDimension();
    on(narrow, "change", syncDimension);
    on(dimension, "change", () => {
      const tab = doc.getElementById(dimension.value);
      if (tab) chooseTab(tab);
    });
  }

  // ---------- the guide's three prints. One shows at a time in a steady
  // frame. Opening one brings the whole sheet, which can be enlarged and
  // moved around. This viewer is its own and shares nothing with the
  // product preview on the home page.
  const works = all("[data-work]");
  if (works.length) {
    const frame = $(".works")!;
    const viewer = $<HTMLDialogElement>("#plate-view")!;
    const pane = $(".print-view")!;
    const size = $("#detail-size")!;
    const note = $(".object-note")!;
    let at = 0;
    const switchWork = (n: number) => {
      at = (n + works.length) % works.length;
      works.forEach((w, i) => setOff(w, i !== at));
    };
    const setSize = (big: boolean) => {
      pane.classList.toggle("detailed", big);
      size.textContent = big ? "Fit to screen" : "Zoom in";
      size.setAttribute("aria-pressed", String(big));
      if (!big) pane.scrollTop = pane.scrollLeft = 0;
    };
    all("[data-step]").forEach((b) => on(b, "click", () => switchWork(at + Number(b.dataset.step))));
    on(frame, "keydown", (e) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      switchWork(at + (e.key === "ArrowLeft" ? -1 : 1));
      works[at].querySelector<HTMLElement>(".inspect")?.focus({ preventScroll: true });
    });
    works.forEach((fig, i) => {
      const link = fig.querySelector<HTMLAnchorElement>(".inspect")!;
      on(link, "click", (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        at = i;
        const img = doc.createElement("img");
        img.src = link.href;
        img.alt = fig.querySelector("img")!.alt;
        img.decoding = "async";
        pane.replaceChildren(img);
        $("#art-title")!.textContent = fig.dataset.title ?? "";
        note.replaceChildren(...Array.from(fig.querySelectorAll(".plate-credit, .curator")).map((n) => n.cloneNode(true)));
        note.querySelectorAll("[hidden]").forEach((n) => n.removeAttribute("hidden"));
        show(viewer);
        setSize(false);
      });
    });
    on(size, "click", () => setSize(!pane.classList.contains("detailed")));
    on(pane, "click", () => setSize(!pane.classList.contains("detailed")));
    on(pane, "keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        setSize(!pane.classList.contains("detailed"));
      }
    });
    on(viewer, "close", () => pane.replaceChildren());
  }

  const home = $("#home");
  if (!home) return () => cleanups.forEach((f) => f());

  // ---------- the header
  const menu = $("#menu")!;
  const nav = $("#nav")!;
  const masthead = $("#home>header")!;
  const mainJoin = $(".intro .join");
  function fixedHeader() {
    const scrolled = win.scrollY > 18;
    masthead.classList.toggle("over", scrolled);
    masthead.classList.toggle("past", scrolled && !!mainJoin && mainJoin.getBoundingClientRect().bottom < masthead.offsetHeight);
  }
  fixedHeader();
  on(win, "scroll", fixedHeader, { passive: true });
  on(win, "resize", fixedHeader);
  doc.fonts?.ready.then(() => !signal.aborted && fixedHeader());
  const toggle = (open: boolean) => {
    nav.classList.toggle("show", open);
    menu.setAttribute("aria-expanded", String(open));
  };
  on(menu, "click", () => toggle(!nav.classList.contains("show")));
  on(doc, "click", (e) => {
    if (!menu.contains(e.target as Node)) toggle(false);
  });
  on(doc, "keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("show")) {
      toggle(false);
      menu.focus();
    }
  });

  // ---------- the wheel
  const spec = $(".specimen")!;
  const center = $(".centerpiece")!;
  const examples = all(".example");
  const auras = all(".aura");
  const segments = all(".pick");
  const auto = $(".motion-setting")!;
  const hand = root.querySelector<SVGGElement>(".hand");
  const travel = root.querySelector<SVGGElement>(".travel");
  const trace = root.querySelector<SVGGElement>(".trace");
  const etch = root.querySelector<SVGGElement>(".etch");
  const status = $("#slideStatus")!;
  const entries = examples.map((el) => ({ name: el.dataset.name!, tagline: el.dataset.tagline!, color: el.dataset.color!, line: el.dataset.line! }));
  const count = entries.length;

  let index = 0;
  let angle = 0;
  // `manual` is the visitor's own choice, made with the footer control and
  // kept for their next visit. `held` is a short rest after they turn the
  // wheel by hand, so it does not move under their thumb.
  let manual = false;
  let held = 0;
  try {
    manual = win.localStorage.getItem("ology-motion") === "off";
  } catch {
    /* storage can be closed. The choice then lasts for this visit. */
  }
  let hovering = false;
  let focused = false;
  let inView = true;
  let start: number | null = null;
  let elapsed = 0;
  let raf = 0;
  let arc = 0;

  const stopped = () => still.matches || manual || held > 0 || hovering || focused || !inView || doc.hidden || !!root.querySelector("dialog[open]");
  function playState() {
    auto.hidden = still.matches;
    auto.textContent = manual ? "Enable motion" : "Reduce motion";
    auto.setAttribute("aria-pressed", String(manual));
    root!.toggleAttribute("data-still", manual);
  }
  function clock() {
    win.cancelAnimationFrame(raf);
    start = null;
    if (!stopped()) raf = win.requestAnimationFrame(frame);
  }
  function frame(now: number) {
    if (stopped()) {
      start = null;
      return;
    }
    if (start !== null) elapsed += Math.min(120, now - start);
    start = now;
    if (elapsed >= DWELL) {
      elapsed = 0;
      arc += STEP;
      setHero(index + 1, false, 1);
    }
    if (hand) hand.style.transform = `rotate(${arc + (STEP * elapsed) / DWELL}deg)`;
    raf = win.requestAnimationFrame(frame);
  }
  function loadAura(i: number) {
    const el = auras[i];
    if (el && !el.style.backgroundImage && el.dataset.bg) el.style.backgroundImage = `url(${el.dataset.bg})`;
  }
  function setHero(n: number, byHand = true, dir = 0) {
    const next = (n + count) % count;
    const a = entries[next];
    if (byHand) {
      win.clearTimeout(held);
      held = win.setTimeout(() => {
        held = 0;
        clock();
      }, HOLD);
      clock();
      arc += (STEP * elapsed) / DWELL;
      elapsed = 0;
      status.textContent = `${a.name}. ${a.tagline}`;
    }
    if (next === index) return;
    const step = dir || (((next - index + 22) % 15) - 7);
    angle += step * 11;
    index = next;
    loadAura(index);
    spec.style.setProperty("--tone", a.color);
    spec.style.setProperty("--tone-line", a.line);
    travel?.style.setProperty("--turn", `${angle}deg`);
    trace?.style.setProperty("--tilt", `${-angle * 1.7}deg`);
    etch?.style.setProperty("--angle", `${-angle * 0.22}deg`);
    center.setAttribute("aria-label", `Open the ${a.name} reading. ${a.tagline}`);
    examples.forEach((el, i) => {
      el.classList.toggle("visible", i === index);
      auras[i]?.classList.toggle("active", i === index);
      segments[i]?.setAttribute("aria-pressed", String(i === index));
    });
  }

  afterDialog = clock;

  const chooser = $<HTMLDialogElement>("#archetypes")!;
  const read = $<HTMLDialogElement>("#reading")!;
  const readings = all("[data-reading]");
  function reading() {
    const a = entries[index];
    read.style.setProperty("--tone", a.color);
    read.setAttribute("aria-label", `${a.name} reading`);
    readings.forEach((el, i) => setOff(el, i !== index));
    show(read);
  }
  all("[data-browse]").forEach((b) =>
    on(b, "click", (e) => {
      e.preventDefault();
      toggle(false);
      if (read.open) read.close();
      show(chooser);
      const list = chooser.querySelector<HTMLElement>(".alltypes")!;
      if (list.scrollHeight > list.clientHeight) {
        const row = segments[index];
        list.scrollTop += row.getBoundingClientRect().top - list.getBoundingClientRect().top - (list.clientHeight - row.offsetHeight) / 2;
      }
    }),
  );
  segments.forEach((b, i) =>
    on(b, "click", () => {
      chooser.close();
      setHero(i);
      reading();
    }),
  );
  on(center, "click", reading);
  on(auto, "click", () => {
    manual = !manual;
    try {
      win.localStorage.setItem("ology-motion", manual ? "off" : "on");
    } catch {
      /* see above */
    }
    playState();
    clock();
  });
  cleanups.push(() => win.clearTimeout(held));
  on($(".car-prev"), "click", () => setHero(index - 1, true, -1));
  on($(".car-next"), "click", () => setHero(index + 1, true, 1));
  on(spec, "keydown", (e) => {
    if (["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)) {
      e.preventDefault();
      setHero(({ ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: count - 1 } as Record<string, number>)[e.key]);
    }
  });
  on(center, "pointerenter", (e) => {
    if ((e as PointerEvent).pointerType === "mouse") {
      hovering = true;
      clock();
    }
  });
  on(center, "pointerleave", () => {
    hovering = false;
    clock();
  });
  on(spec, "focusin", () => {
    focused = true;
    clock();
  });
  on(spec, "focusout", () => {
    focused = false;
    clock();
  });
  on(doc, "visibilitychange", clock);
  on(still, "change", () => {
    playState();
    clock();
  });
  if ("IntersectionObserver" in win) {
    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        clock();
      },
      { threshold: 0.12 },
    );
    io.observe(spec);
    cleanups.push(() => io.disconnect());
  }
  // A sideways swipe turns the wheel. It never takes a vertical scroll.
  let touch: Touch | null = null;
  let skipClick = false;
  const stage = $(".stage")!;
  on(stage, "touchstart", (e) => (touch = (e as TouchEvent).touches.length === 1 ? (e as TouchEvent).touches[0] : null), { passive: true });
  on(stage, "touchcancel", () => (touch = null));
  on(
    stage,
    "touchend",
    (e) => {
      if (!touch) return;
      const t = (e as TouchEvent).changedTouches[0];
      const dx = t.clientX - touch.clientX;
      const dy = t.clientY - touch.clientY;
      touch = null;
      if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.6) {
        setHero(index + (dx < 0 ? 1 : -1));
        skipClick = true;
        win.setTimeout(() => (skipClick = false), 420);
      }
    },
    { passive: true },
  );
  on(
    stage,
    "click",
    (e) => {
      if (skipClick) {
        e.preventDefault();
        e.stopPropagation();
        skipClick = false;
      }
    },
    { capture: true },
  );
  playState();
  clock();
  cleanups.push(() => win.cancelAnimationFrame(raf));
  // The other fourteen textures wait until the page is idle.
  const idle = win.requestIdleCallback ?? ((f: () => void) => win.setTimeout(f, 1200));
  idle(() => !signal.aborted && auras.forEach((_, i) => loadAura(i)));

  // ---------- enlarge a preview. The same crop the page shows, larger, and
  // nothing else. The picture is copied as it stands, both layouts, so the
  // browser picks a sharper rendition of the same file. Pinch zoom is the
  // browser's own. A tap or Enter steps the picture up and lets it move.
  const zoom = $<HTMLDialogElement>("#zoom")!;
  const area = $(".preview-area")!;
  const closer = () => area.classList.toggle("closer");
  all("[data-zoom]").forEach((b) =>
    on(b, "click", () => {
      const panel = doc.getElementById(`panel${b.dataset.zoom}`)!;
      const shown = panel.querySelector<HTMLElement>(".product-view picture")!;
      const copy = shown.cloneNode(true) as HTMLElement;
      copy.querySelectorAll<HTMLImageElement | HTMLSourceElement>("img, source").forEach((n) => {
        n.sizes = "96vw";
        if (n instanceof HTMLImageElement) {
          n.loading = "eager";
          n.removeAttribute("fetchpriority");
        }
      });
      area.classList.remove("closer");
      // The crop's own sizes travel with it, so the dialog fits this crop and no other.
      zoom.style.cssText = shown.style.cssText;
      area.replaceChildren(copy);
      $("#zTitle")!.textContent = panel.dataset.view ?? "Inside Ology";
      show(zoom);
      area.scrollTop = area.scrollLeft = 0;
    }),
  );
  on(area, "click", closer);
  on(area, "keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      closer();
    }
  });
  on(zoom, "close", () => area.replaceChildren());

  // ---------- the four investor examples
  const person = $<HTMLDialogElement>("#person")!;
  const people = all("[data-person-panel]");
  let active = 0;
  function profile(k: number) {
    active = (k + people.length) % people.length;
    people.forEach((el, i) => setOff(el, i !== active));
    const p = people[active];
    person.setAttribute("aria-label", `Investor reading, ${p.dataset.name}`);
    person.style.setProperty("--tone", p.dataset.color!);
    $("#count")!.textContent = `${active + 1} of ${people.length}`;
    if (!person.open) show(person);
    else person.scrollTop = 0;
  }
  all("[data-person]").forEach((b) => on(b, "click", () => profile(Number(b.dataset.person))));
  on($("#backPerson"), "click", () => profile(active - 1));
  on($("#nextPerson"), "click", () => profile(active + 1));
  on(person, "keydown", (e) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      profile(active + (e.key === "ArrowLeft" ? -1 : 1));
    }
  });
  on($("#creditsButton"), "click", () => show($<HTMLDialogElement>("#credits")!));

  // ---------- addresses that open something
  function fromHash() {
    if (win.location.hash === "#journal") {
      const tab = $("#tab4")!;
      chooseTab(tab);
      $("#inside")!.scrollIntoView({ behavior: "instant" });
      tab.focus({ preventScroll: true });
    }
    if (win.location.hash === "#archetypes") show(chooser);
  }
  fromHash();
  on(win, "hashchange", fromHash);

  return () => cleanups.forEach((f) => f());
}
