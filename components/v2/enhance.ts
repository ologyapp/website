// OLG-545, OLG-555. What the public pages do once a script may run.
//
// Everything here works on what the server already wrote. It adds no words
// and fetches nothing but pictures the visitor asks for. Every listener is
// tied to one signal, so leaving the page removes all of them.
//
// What it does NOT do, on purpose. It never touches the join links. Those
// are the site's own JoinLink, which carries the referral code and the
// first touch tags (lib/joinHref.ts). The reference page rewrote them with
// a shortcut that marked every untagged visitor "website".

// The wheel moves on by itself every few seconds (Christina, Dec 20, OLG-566),
// replacing the OLG-555 rule that it moved only when turned. That one timer is
// the only one. The rest of the pages' gentle motion (Christina, Dec 18) is
// drawn by the stylesheet. This file only tells it when a block has arrived.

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
  // One of a set is shown and the rest are off. The pages mark that with
  // data-off (styled display none), so that with scripts off a plain style
  // can lay every one of them open.
  const setOff = (el: HTMLElement, off: boolean) => (off ? el.setAttribute("data-off", "") : el.removeAttribute("data-off"));

  // ---------- the last screen. The closing invitation and the foot share one screen, so the
  // invitation is the window's height less the foot's. The stylesheet carries a close default.
  const foot = root.querySelector<HTMLElement>("footer");
  if (foot && "ResizeObserver" in win) {
    const fit = () => root.style.setProperty("--foot-h", `${foot.offsetHeight}px`);
    fit();
    const sized = new ResizeObserver(fit);
    sized.observe(foot);
    cleanups.push(() => sized.disconnect());
  }

  // ---------- the bar stays in view (Christina, Dec 22). The home header is pinned here, so that with scripts off it
  // is the plain row it always was. Once the page has moved, the bar of any page closes up into glass.
  const bar = root.querySelector<HTMLElement>(".top, .backbar");
  if (bar) {
    bar.classList.add("pinned");
    const stick = () => bar.classList.toggle("stuck", win.scrollY > 8);
    stick();
    on(win, "scroll", stick, { passive: true });
  }

  // ---------- gentle motion, on every page
  // A block that starts below the screen waits, then eases in as it arrives.
  // A block already on screen at load is never hidden, so nothing flashes.
  // With scripts off, or where the visitor asks for reduced motion, nothing
  // waits and everything is simply there. No word, link or size changes.
  const ARRIVES =
    "#inside .inside-head, #inside .panel, .oi-copy, .oi-card, .library-copy > *, .portraits .profile, .byline, .teaser-copy, .moons, " +
    "#faq h2, .qs .q, .invite .wrap > *, .lib-head, .cards li, .band .split:not(.start) > *, .studies-lede, .cycle-box, .three > *, .moments li, .data-box, .study-groups .study-group, .dna-panel, .pair > *, .fold";
  if (!win.matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in win) {
    const arrive = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          arrive.unobserve(el);
          el.classList.remove("wait");
          // Once it has settled, the block goes back to its own hover and focus transitions.
          el.addEventListener("transitionend", (t) => t.target === el && t.propertyName === "transform" && el.classList.remove("reveal"), { signal });
        }
      },
      { rootMargin: "0px 0px -9% 0px" },
    );
    const order = new Map<Element, number>();
    for (const el of all(ARRIVES)) {
      if (el.getBoundingClientRect().top < win.innerHeight) continue;
      const parent = el.parentElement!;
      const n = order.get(parent) ?? 0;
      order.set(parent, n + 1);
      el.style.setProperty("--d", `${Math.min(n, 4) * 90}ms`);
      el.classList.add("reveal", "wait");
      arrive.observe(el);
    }
    cleanups.push(() => arrive.disconnect());
    // The planets and the glow of the opening rest while the opening is off screen.
    const hero = $(".hero");
    if (hero) {
      const idle = new IntersectionObserver(([e]) => hero.classList.toggle("resting", !e.isIntersecting));
      idle.observe(hero);
      cleanups.push(() => idle.disconnect());
    }
  }

  // ---------- tabs, on both pages
  function chooseTab(tab: HTMLElement) {
    for (const b of Array.from(tab.parentElement!.querySelectorAll<HTMLElement>("[role=tab]"))) {
      b.setAttribute("aria-selected", String(b === tab));
      b.tabIndex = b === tab ? 0 : -1;
      const panel = doc.getElementById(b.getAttribute("aria-controls") ?? "");
      if (panel) setOff(panel, b !== tab);
    }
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
  const dialogs = all<HTMLDialogElement>("dialog");
  const show = (d: HTMLDialogElement) => {
    if (!d.open) d.showModal();
    d.scrollTop = 0;
  };
  dialogs.forEach((d) => {
    on(d.querySelector(".x"), "click", () => d.close());
    on(d, "click", (e) => {
      const b = d.getBoundingClientRect();
      if (e.target === d && (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom)) d.close();
    });
  });
  cleanups.push(() => dialogs.forEach((d) => d.open && d.close()));

  // ---------- the library. Each card opens that archetype's profile.
  // OLG-575. The plate on the library's opening opens the same profile as its card.
  const openers = all("[data-read], [data-peek]");
  if (openers.length) {
    const read = $<HTMLDialogElement>("#profile")!;
    const readings = all("[data-reading]");
    openers.forEach((b) =>
      on(b, "click", () => {
        const k = Number(b.dataset.read ?? b.dataset.peek);
        const now = readings[k];
        read.style.setProperty("--acc", now.dataset.color ?? "#7fa8d4");
        read.setAttribute("aria-label", `${now.dataset.name} profile`);
        readings.forEach((el, i) => setOff(el, i !== k));
        show(read);
      }),
    );
  }

  // OLG-575. The plate moves through the fifteen in the stylesheet. A hold never freezes it half way through a change. It
  // waits for the plate's beat, which turns over each time an archetype has settled, and holds from there. The pointer on
  // the plate asks for a hold, and so does the stop, which is out of sight until the keyboard reaches it.
  const plate = $(".plate");
  const plateStop = $<HTMLButtonElement>(".plate-pause");
  if (plate && plateStop && !win.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let stopped = false;
    let over = false;
    const settled = () => {
      const beat = plate.getAnimations?.().find((a) => (a as CSSAnimation).animationName === "o2-plate-beat");
      const at = beat?.effect?.getComputedTiming().progress;
      return typeof at !== "number" || at < 0.68;
    };
    const hold = () => {
      if (!stopped && !over) plate.classList.remove("held");
      else if (settled()) plate.classList.add("held");
    };
    plateStop.hidden = false;
    on(plateStop, "click", () => {
      stopped = !stopped;
      plateStop.textContent = stopped ? "Play the motion" : "Pause the motion";
      plateStop.dataset.state = stopped ? "paused" : "playing";
      hold();
    });
    on(plate, "pointerenter", () => {
      over = true;
      hold();
    });
    on(plate, "pointerleave", () => {
      over = false;
      hold();
    });
    on(plate, "animationiteration", (e) => {
      if (e.target === plate) hold();
    });
    if ("IntersectionObserver" in win) {
      const seen = new IntersectionObserver(([e]) => plate.classList.toggle("resting", !e.isIntersecting));
      seen.observe(plate);
      cleanups.push(() => seen.disconnect());
    }
  }

  // ---------- the guide. The 2020 chart's three views, and the source numbers.
  for (const box of all("[data-view].data-box")) {
    const buttons = Array.from(box.querySelectorAll<HTMLButtonElement>("[data-set-view]"));
    buttons.forEach((b) =>
      on(b, "click", () => {
        box.dataset.view = b.dataset.setView!;
        buttons.forEach((o) => o.setAttribute("aria-pressed", String(o === b)));
      }),
    );
  }
  // A source number opens the list at the foot and lands on its record.
  const sourceList = $<HTMLDetailsElement>("#source-list");
  if (sourceList) {
    all<HTMLAnchorElement>('a.ref[href^="#src-"]').forEach((a) =>
      on(a, "click", (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        const to = doc.getElementById(a.getAttribute("href")!.slice(1));
        if (!to) return;
        e.preventDefault();
        sourceList.open = true;
        win.history.replaceState(null, "", `#${to.id}`);
        to.scrollIntoView({ block: "center" });
        to.setAttribute("tabindex", "-1");
        to.focus({ preventScroll: true });
        to.classList.remove("lit");
        void to.offsetWidth;
        to.classList.add("lit");
      }),
    );
    // An address that names a source opens the list too.
    const hash = win.location.hash;
    if (hash.startsWith("#src-")) {
      sourceList.open = true;
      doc.getElementById(hash.slice(1))?.scrollIntoView({ block: "center" });
    }
  }

  const home = $("#home");
  if (!home) return () => cleanups.forEach((f) => f());

  // ---------- the menu, below 1100. A sheet with the same links as the bar.
  // A link to a part of this page closes the sheet first, then moves there.
  const menu = $<HTMLDialogElement>("#menu")!;
  on($("[data-open-menu]"), "click", () => show(menu));
  menu.querySelectorAll<HTMLAnchorElement>("a").forEach((a) =>
    on(a, "click", (e) => {
      const hash = a.getAttribute("href") ?? "";
      if (!hash.startsWith("#")) {
        menu.close();
        return;
      }
      e.preventDefault();
      menu.close();
      const to = doc.getElementById(hash.slice(1));
      if (!to) return;
      win.history.replaceState(null, "", hash);
      to.scrollIntoView();
      to.setAttribute("tabindex", "-1");
      to.focus({ preventScroll: true });
    }),
  );
  const wide = win.matchMedia("(min-width: 1100px)");
  on(wide, "change", () => wide.matches && menu.open && menu.close());

  // ---------- the wheel. It starts on the first archetype and moves on by
  // itself, and the visitor can turn it. Previous and next wrap through all fifteen.
  const spec = $(".specimen")!;
  const center = $(".centerpiece")!;
  const examples = all(".example");
  const auras = all(".aura");
  const segments = all(".pick");
  const bodies = Array.from(root.querySelectorAll<SVGGElement>(".orbit .body"));
  const trace = root.querySelector<SVGGElement>(".trace");
  const etch = root.querySelector<SVGGElement>(".etch");
  const status = $("#slideStatus")!;
  const entries = examples.map((el) => ({
    name: el.dataset.name!,
    tagline: el.dataset.tagline!,
    color: el.dataset.color!,
    line: el.dataset.line!,
    bodies: (el.dataset.bodies ?? "").split(" "),
  }));
  const count = entries.length;

  let index = 0;
  let angle = 0;

  function loadAura(i: number) {
    const el = auras[i];
    if (el && !el.style.backgroundImage && el.dataset.bg) el.style.backgroundImage = `url(${el.dataset.bg})`;
  }
  function setHero(n: number, dir = 0, auto = false) {
    const next = (n + count) % count;
    const a = entries[next];
    // A step of its own is not announced, so a screen reader is not interrupted every few seconds.
    if (!auto) status.textContent = `${a.name}. ${a.tagline}`;
    spec.classList.toggle("drift", auto);
    if (!auto) later();
    if (next === index) return;
    const step = dir || (((next - index + 22) % 15) - 7);
    angle += step * 11;
    index = next;
    loadAura(index);
    // The opening carries the tone, so the glow behind the wheel turns with it.
    const toned = spec.closest<HTMLElement>(".hero") ?? spec;
    toned.style.setProperty("--tone", a.color);
    toned.style.setProperty("--tone-line", a.line);
    // The bodies this archetype's chapter names come into view and the rest leave. They never stop circling.
    bodies.forEach((b) => b.classList.toggle("on", a.bodies.includes(b.dataset.body!)));
    trace?.style.setProperty("--tilt", `${-angle * 1.7}deg`);
    etch?.style.setProperty("--angle", `${-angle * 0.22}deg`);
    center.setAttribute("aria-label", `Browse archetypes. Showing ${a.name}. ${a.tagline}`);
    examples.forEach((el, i) => {
      el.classList.toggle("visible", i === index);
      auras[i]?.classList.toggle("active", i === index);
      segments[i]?.setAttribute("aria-pressed", String(i === index));
    });
  }

  const chooser = $<HTMLDialogElement>("#chooser")!;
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
      if (read.open) read.close();
      show(chooser);
      const list = chooser.querySelector<HTMLElement>(".alltypes")!;
      if (list.scrollHeight > list.clientHeight) {
        const row = segments[index];
        list.scrollTop += row.getBoundingClientRect().top - list.getBoundingClientRect().top - (list.clientHeight - row.offsetHeight) / 2;
      }
      segments[index]?.focus({ preventScroll: true });
    }),
  );
  // Choosing a reading opens it. Closing it leaves the wheel on that archetype.
  segments.forEach((b, i) =>
    on(b, "click", () => {
      chooser.close();
      setHero(i);
      reading();
    }),
  );
  on(spec, "keydown", (e) => {
    if (["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)) {
      e.preventDefault();
      setHero(({ ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: count - 1 } as Record<string, number>)[e.key], e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0);
    }
  });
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
        setHero(index + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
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
  // ---------- the wheel moves on by itself. One archetype every 5.5 seconds, with a slower crossfade than a turn by
  // hand. It holds while the pointer rests on it or the keyboard is in it, while a dialog is open, while the opening is
  // off screen and while the tab is hidden. A turn by hand starts the count again. The pause button stops it until it is
  // pressed again, and a visitor who asks for reduced motion finds it paused. WCAG 2.2.2.
  const DRIFT = 5500;
  const toggle = $<HTMLButtonElement>(".car-pause");
  const reduce = win.matchMedia("(prefers-reduced-motion: reduce)");
  let playing = !reduce.matches;
  let hovered = false;
  let onScreen = true;
  let tick = 0;
  const held = () =>
    !playing || hovered || !onScreen || doc.hidden || !!spec.querySelector(":focus-visible:not(.car-pause)") || chooser.open || read.open || menu.open;
  function drift() {
    if (!held()) setHero(index + 1, 1, true);
    later();
  }
  function later() {
    win.clearTimeout(tick);
    if (!held()) tick = win.setTimeout(drift, DRIFT);
  }
  // The stop holds everything that moves by itself in the wheel: the change of archetype and the turn of the bodies.
  function label() {
    if (!toggle) return;
    toggle.textContent = playing ? "Pause the motion" : "Play the motion";
    toggle.dataset.state = playing ? "playing" : "paused";
    stage.classList.toggle("still", !playing);
  }
  if (toggle) {
    toggle.hidden = false;
    label();
    on(toggle, "click", () => {
      playing = !playing;
      label();
      if (playing) setHero(index + 1, 1, true);
      later();
    });
  }
  on(reduce, "change", () => {
    playing = !reduce.matches;
    label();
    later();
  });
  on(spec, "pointerenter", (e) => {
    if ((e as PointerEvent).pointerType !== "mouse") return;
    hovered = true;
    win.clearTimeout(tick);
  });
  on(spec, "pointerleave", () => {
    hovered = false;
    later();
  });
  on(spec, "focusin", () => win.setTimeout(later, 0));
  on(spec, "focusout", () => win.setTimeout(later, 0));
  on(doc, "visibilitychange", later);
  [chooser, read, menu].forEach((d) => on(d, "close", later));
  if ("IntersectionObserver" in win) {
    const seen = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      later();
    });
    seen.observe(spec);
    cleanups.push(() => seen.disconnect());
  }
  cleanups.push(() => win.clearTimeout(tick));
  later();

  // The other fourteen textures wait until the page is idle.
  const idle = win.requestIdleCallback ?? ((f: () => void) => win.setTimeout(f, 1200));
  idle(() => !signal.aborted && auras.forEach((_, i) => loadAura(i)));

  // ---------- enlarge a preview. The same crop the page shows, larger, and
  // nothing else. The picture is copied as it stands, both layouts, so the
  // browser picks a sharper rendition of the same file and the view stays the
  // one that was open. Zoom in steps the picture up and lets it move.
  const zoom = $<HTMLDialogElement>("#zoom")!;
  const area = $(".preview-area")!;
  const size = $("#zoomSize")!;
  const setSize = (big: boolean) => {
    area.classList.toggle("closer", big);
    size.textContent = big ? "Zoom out" : "Zoom in";
    size.setAttribute("aria-pressed", String(big));
    if (!big) area.scrollTop = area.scrollLeft = 0;
  };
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
      setSize(false);
      area.replaceChildren(copy);
      $("#zTitle")!.textContent = panel.dataset.view ?? "Inside Ology";
      show(zoom);
      area.scrollTop = area.scrollLeft = 0;
    }),
  );
  on(size, "click", () => setSize(!area.classList.contains("closer")));
  on(area, "click", () => setSize(!area.classList.contains("closer")));
  on(area, "keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setSize(!area.classList.contains("closer"));
    }
  });
  on(zoom, "close", () => area.replaceChildren());

  // ---------- the three investor examples
  const person = $<HTMLDialogElement>("#person")!;
  const people = all("[data-person-panel]");
  let active = 0;
  function profile(k: number) {
    active = (k + people.length) % people.length;
    people.forEach((el, i) => setOff(el, i !== active));
    const p = people[active];
    person.setAttribute("aria-label", `Investor reading, ${p.dataset.name}`);
    person.style.setProperty("--tone", p.dataset.color!);
    $("#count")!.textContent = `${active + 1} / ${people.length}`;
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

  // ---------- an address that opens a view. The guide's See the Journal link lands here.
  function fromHash() {
    if (win.location.hash === "#journal") {
      const tab = $("#tab4")!;
      chooseTab(tab);
      $("#inside")!.scrollIntoView({ behavior: "instant" });
      tab.focus({ preventScroll: true });
    }
  }
  fromHash();
  on(win, "hashchange", fromHash);

  return () => cleanups.forEach((f) => f());
}
