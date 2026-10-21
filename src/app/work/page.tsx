/* eslint-disable react-hooks/refs -- wrapperElRef.current is only ever read inside
   goTo/updateFromScroll, which only run from scroll/click/keydown handlers, never
   during render; the static check can't verify that but the pattern is correct. */
/* eslint-disable react-hooks/set-state-in-effect -- restoring the active index from
   sessionStorage must happen client-only (no window/sessionStorage at SSR time), so
   a lazy useState initializer would mismatch on hydration; this one-time mount effect
   is the correct place for it. */
"use client";

import {
  cloneElement,
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactElement,
  type ReactNode,
} from "react";
import Link from "next/link";
import Nav, { NAV_CLEARANCE } from "@/components/Nav";
import Footer from "@/components/Footer";
import ImageSlot from "@/components/ImageSlot";
import ProjectCard from "@/components/ProjectCard";
import { CONCEPTS } from "@/lib/concepts";
import styles from "./work.module.css";

type CombinedItem = {
  key: string;
  title: string;
  category: string;
  year: string;
  href: string;
  imgSrc?: string;
  isLab?: boolean;
};

type RawProject = {
  key: string;
  title: string;
  description: string;
  category: string;
  tagList: string[];
  year: string;
  href: string;
  imgSrc: string;
  featured: boolean;
  group: "main" | "concept";
};

const COMBINED: CombinedItem[] = [
  {
    key: "security-engineer-portfolio",
    title: "Security Engineer Portfolio",
    category: "Collab",
    year: "2026",
    href: "/case-study/security-engineer-portfolio",
    imgSrc: "/images/projects/security-engineer-portfolio/desktop.webp",
  },
  {
    key: "dice-portfolio",
    title: "Dice Portfolio",
    category: "Collab",
    year: "2026",
    href: "/case-study/dice-portfolio",
    imgSrc: "/images/projects/dice-portfolio/desktop.png",
  },
  {
    key: "skillzbloom",
    title: "SkillzBloom",
    category: "Team Project",
    year: "2025",
    href: "/case-study/skillzbloom",
    imgSrc: "/images/projects/skillzbloom/desktop.png",
  },
  {
    key: "handshakers",
    title: "Handshakers",
    category: "Independent",
    year: "—",
    href: "/case-study/handshakers",
    imgSrc: "/images/projects/handshakers/desktop.png",
  },
  {
    key: "chronovault",
    title: "ChronoVault",
    category: "Collab",
    year: "2026",
    href: "/case-study/chronovault",
    imgSrc: "/images/projects/chronovault/chronovault.png",
  },
  {
    key: "thrifty",
    title: "Thrifty",
    category: "Collab",
    year: "2026",
    href: "/case-study/thrifty",
    imgSrc: "/images/projects/thrifty/desktop.png",
  },
  {
    key: "pomodoro-desktop",
    title: "Pomodoro Desktop",
    category: "Collab · In progress",
    year: "2026",
    href: "/case-study/pomodoro-desktop",
    imgSrc: "/images/projects/pomodoro-desktop/timer.webp",
  },
  {
    key: "lab",
    title: "The Lab",
    category: "Experiments",
    year: "Ongoing",
    href: "/lab",
    isLab: true,
  },
];

const RAW_PROJECTS: RawProject[] = [
  {
    key: "security-engineer-portfolio-g",
    title: "Security Engineer Portfolio",
    description: "A ground-up redesign of a cloud security engineer's portfolio: a hologram portrait, a 32-lab case-study archive, and a calm dark UI that lets the work lead.",
    category: "COLLAB",
    tagList: ["Next.js", "Tailwind", "Framer Motion"],
    year: "2026",
    href: "/case-study/security-engineer-portfolio",
    imgSrc: "/images/projects/security-engineer-portfolio/desktop.webp",
    featured: true,
    group: "main",
  },
  {
    key: "dice-portfolio-g",
    title: "Dice Portfolio",
    description: "Worked with a brand and product designer to turn his design into a real, working website — then added extra touches beyond what was originally asked for.",
    category: "COLLAB",
    tagList: ["React", "Tailwind"],
    year: "2026",
    href: "/case-study/dice-portfolio",
    imgSrc: "/images/projects/dice-portfolio/desktop.png",
    featured: false,
    group: "main",
  },
  {
    key: "skillzbloom-g",
    title: "SkillzBloom",
    description: "Helped build a platform that helps students track their learning. I built the entire Skills section plus a reusable design system used across the app.",
    category: "TEAM PROJECT",
    tagList: ["TypeScript", "Tailwind"],
    year: "2025",
    href: "/case-study/skillzbloom",
    imgSrc: "/images/projects/skillzbloom/desktop.png",
    featured: false,
    group: "main",
  },
  {
    key: "handshakers-g",
    title: "Handshakers",
    description: "A time-tracking workspace for teams sharing one account. Everyone logs their own hours, and it works out exactly what each person is owed.",
    category: "INDEPENDENT",
    tagList: [],
    year: "—",
    href: "/case-study/handshakers",
    imgSrc: "/images/projects/handshakers/desktop.png",
    featured: false,
    group: "main",
  },
  {
    key: "pomodoro-desktop-g",
    title: "Pomodoro Desktop",
    description: "A focus timer and daily planner in one desktop-sized app. I'm building a collaborator's design: plan your day, start a session from a task, and watch the day's progress. Still in progress.",
    category: "COLLAB · IN PROGRESS",
    tagList: ["React", "TypeScript", "Tailwind"],
    year: "2026",
    href: "/case-study/pomodoro-desktop",
    imgSrc: "/images/projects/pomodoro-desktop/timer.webp",
    featured: false,
    group: "main",
  },
  // ChronoVault and Thrifty are real collaborations (both have a
  // collaborator and a shipped build), not exploratory concepts — they
  // belong in Featured & Collabs like everything else real right now.
  {
    key: "chronovault-g",
    title: "ChronoVault",
    description: "A digital time-capsule idea that lets people lock away files or messages until a future date. I built the interface from a collaborator's design, bringing the whole idea to life on screen.",
    category: "COLLAB",
    tagList: ["React", "Framer Motion"],
    year: "2026",
    href: "/case-study/chronovault",
    imgSrc: "/images/projects/chronovault/chronovault.png",
    featured: false,
    group: "main",
  },
  {
    key: "thrifty-g",
    title: "Thrifty",
    description: "An online clothing store frontend — I built out a collaborator's design into a real, working shopping experience.",
    category: "COLLAB",
    tagList: ["React", "Next.js"],
    year: "2026",
    href: "/case-study/thrifty",
    imgSrc: "/images/projects/thrifty/desktop.png",
    featured: false,
    group: "main",
  },
  ...Object.values(CONCEPTS).map(
    (cp): RawProject => ({
      key: `${cp.slug}-g`,
      title: cp.title,
      description: cp.description,
      category: cp.status ? `CONCEPT · ${cp.status.toUpperCase()}` : "CONCEPT",
      tagList: cp.tagList,
      year: cp.year,
      href: `/concept/${cp.slug}`,
      imgSrc: cp.gallery?.desktop[0]?.src ?? "",
      featured: false,
      group: "concept",
    }),
  ),
];

const countByCategory = (category: string) =>
  RAW_PROJECTS.filter((p) => p.category.startsWith(category)).length;

const WORK_STATS = [
  { value: RAW_PROJECTS.length, label: "Projects" },
  { value: countByCategory("COLLAB"), label: "Collaborations" },
  { value: countByCategory("TEAM PROJECT"), label: "Team project" },
  { value: countByCategory("INDEPENDENT"), label: "Independent build" },
];

function keyActivate(fn: () => void) {
  return (e: KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      fn();
    }
  };
}

const stackClassFor = (i: number) =>
  i === 0 ? styles.stack0 : i === 1 ? styles.stack1 : styles.stack2;

type WallCard = {
  key: string;
  node: ReactNode;
  title: string;
  subtitle: string;
};

const WALL_CARD_WIDTH = 320;
const WALL_GAP = 28;
const WALL_MAX_ANGLE = 46;
const WALL_SPEED = 30; // px/sec
const WALL_RESUME_DELAY = 500; // ms after the user stops interacting

/**
 * Curved-wall carousel: cards auto-scroll in an infinite loop (two copies of
 * the list back to back, with scrollLeft wrapped once it passes one full
 * copy) and bend in 3D based on distance from the row's horizontal center,
 * as if mounted on the inside of a cylinder. Bend math runs on every animation
 * frame via direct DOM writes (not React state) so it stays cheap; only the
 * "which card is centered" index is lifted into state, and only when it
 * actually changes.
 */
function CurvedWallRow({ cards }: { cards: WallCard[] }) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const cardElsRef = useRef<(HTMLDivElement | null)[]>([]);
  const pausedRef = useRef(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);
  const count = cards.length;

  useEffect(() => {
    const track = trackRef.current;
    if (!track || count === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let last = performance.now();
    let singleSetWidth = 0;
    let resumeTimer: ReturnType<typeof setTimeout> | undefined;

    const measure = () => {
      const firstEl = cardElsRef.current[0];
      const lastOfFirstCopy = cardElsRef.current[count - 1];
      if (firstEl && lastOfFirstCopy) {
        singleSetWidth =
          lastOfFirstCopy.offsetLeft + lastOfFirstCopy.offsetWidth + WALL_GAP - firstEl.offsetLeft;
      }
    };
    measure();

    const applyTransforms = () => {
      const rect = track.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const half = rect.width / 2 || 1;
      let closestIdx = 0;
      let closestDist = Infinity;

      cardElsRef.current.forEach((el, i) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const dist = r.left + r.width / 2 - centerX;
        const normalized = Math.max(-1, Math.min(1, dist / half));
        el.style.transform = `rotateY(${normalized * WALL_MAX_ANGLE}deg)`;
        el.style.transformOrigin = normalized < 0 ? "right center" : "left center";
        const fringe = Math.max(0, (Math.abs(normalized) - 0.72) / 0.28);
        el.style.setProperty("--fringe", String(fringe));
        el.style.setProperty("--fringe-dir", normalized < 0 ? "1" : "-1");

        const absDist = Math.abs(dist);
        if (absDist < closestDist) {
          closestDist = absDist;
          closestIdx = i % count;
        }
      });

      if (closestIdx !== activeIndexRef.current) {
        activeIndexRef.current = closestIdx;
        setActiveIndex(closestIdx);
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(now - last, 100) / 1000;
      last = now;
      if (!pausedRef.current) {
        track.scrollLeft += WALL_SPEED * dt;
        if (singleSetWidth > 0 && track.scrollLeft >= singleSetWidth) {
          track.scrollLeft -= singleSetWidth;
        }
      }
      applyTransforms();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const onResize = () => measure();
    window.addEventListener("resize", onResize);

    const pause = () => {
      clearTimeout(resumeTimer);
      pausedRef.current = true;
    };
    const scheduleResume = () => {
      clearTimeout(resumeTimer);
      resumeTimer = setTimeout(() => {
        pausedRef.current = false;
      }, WALL_RESUME_DELAY);
    };
    track.addEventListener("pointerenter", pause);
    track.addEventListener("pointerleave", scheduleResume);
    track.addEventListener("touchstart", pause, { passive: true });
    track.addEventListener("touchend", scheduleResume);
    track.addEventListener("focusin", pause);
    track.addEventListener("focusout", scheduleResume);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(resumeTimer);
      window.removeEventListener("resize", onResize);
      track.removeEventListener("pointerenter", pause);
      track.removeEventListener("pointerleave", scheduleResume);
      track.removeEventListener("touchstart", pause);
      track.removeEventListener("touchend", scheduleResume);
      track.removeEventListener("focusin", pause);
      track.removeEventListener("focusout", scheduleResume);
    };
  }, [count]);

  const active = cards[activeIndex];
  const doubled = [...cards, ...cards];

  return (
    <div>
      <div className="mb-5 text-center">
        <div className="text-[17px] font-semibold">{active?.title}</div>
        <div className="mt-0.5 font-mono text-[11px] text-ink/45">{active?.subtitle}</div>
      </div>
      <div
        ref={trackRef}
        className={`flex overflow-x-auto ${styles.noScrollbar}`}
        style={{ gap: WALL_GAP, perspective: 1100 }}
      >
        {doubled.map((card, i) => {
          const isDuplicate = i >= count;
          const node = isDuplicate
            ? cloneElement(card.node as ReactElement<{ tabIndex?: number }>, { tabIndex: -1 })
            : card.node;
          return (
            <div
              key={`${card.key}-${i}`}
              ref={(el) => {
                cardElsRef.current[i] = el;
              }}
              aria-hidden={isDuplicate || undefined}
              className={`relative flex-none ${styles.wallCard}`}
              style={{ width: WALL_CARD_WIDTH }}
            >
              {node}
              <span aria-hidden className={styles.fringe} />
            </div>
          );
        })}
      </div>
      <div className="mt-4 flex justify-center">
        <span className="rounded-full border border-accent/25 px-3 py-1 font-mono text-[11px] text-accent/80">
          {String(activeIndex + 1).padStart(2, "0")}/{String(count).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}

export default function Work() {
  const [active, setActive] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [isNarrow, setIsNarrow] = useState(false);
  const [viewportH, setViewportH] = useState(900);
  const [hovered, setHovered] = useState<string | null>(null);
  const [showTop, setShowTop] = useState(false);

  const wrapperElRef = useRef<HTMLDivElement | null>(null);
  const tickingRef = useRef(false);
  const restorePendingRef = useRef(false);
  // True while a goTo()-triggered smooth scroll is still animating. The
  // scroll listener uses this to stay quiet during that window — otherwise
  // it recomputes `active` from whatever mid-flight position the animated
  // scroll happens to be at on each frame, repeatedly overriding the value
  // goTo() already set and snapping the cards through several intermediate
  // states instead of playing one transition. That fight was the jitter.
  const programmaticScrollRef = useRef(false);
  const programmaticScrollTimeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const featuredRowRef = useRef<HTMLDivElement | null>(null);
  const conceptsRowRef = useRef<HTMLDivElement | null>(null);

  // Mobile-carousel affordance: an edge fade (hidden once there's nothing
  // left to scroll toward on that side) plus a dot per card that tracks
  // which one's centered — so a first-time visitor can tell the row swipes
  // without having to touch it first.
  const [featuredDot, setFeaturedDot] = useState(0);
  const [conceptsDot, setConceptsDot] = useState(0);
  const [featuredEdges, setFeaturedEdges] = useState({ start: true, end: false });
  const [conceptsEdges, setConceptsEdges] = useState({ start: true, end: false });

  // On desktop the stage pins just below the floating top bar (16px inset +
  // 60px bar + 8px air) instead of at 0, and gives up height on short
  // viewports so the pinned stage still fits on screen whole.
  const pinTop = isMobile ? 0 : NAV_CLEARANCE;
  const stageH = isMobile
    ? 600
    : Math.max(560, Math.min(isNarrow ? 660 : 760, viewportH - pinTop));

  useEffect(() => {
    if (!isMobile) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    type EdgeState = { start: boolean; end: boolean };
    type TrackedRow = {
      el: HTMLDivElement;
      setDot: (i: number) => void;
      setEdges: (e: EdgeState) => void;
      lastDot: number;
      lastEdges: EdgeState;
    };
    const rows: TrackedRow[] = [];
    if (featuredRowRef.current) {
      rows.push({
        el: featuredRowRef.current,
        setDot: setFeaturedDot,
        setEdges: setFeaturedEdges,
        lastDot: 0,
        lastEdges: { start: true, end: false },
      });
    }
    if (conceptsRowRef.current) {
      rows.push({
        el: conceptsRowRef.current,
        setDot: setConceptsDot,
        setEdges: setConceptsEdges,
        lastDot: 0,
        lastEdges: { start: true, end: false },
      });
    }
    if (rows.length === 0) return;

    // Continuously scale/fade each card by its own distance from the row's
    // horizontal center — direct DOM writes each frame, no React state, so
    // it tracks scroll position exactly (not just at two fixed trigger
    // points) and stays cheap. The closest-card index and edge-of-scroll
    // state ride along in the same pass (cards are already being measured
    // here), but only reach React when they actually change.
    const EDGE_SLACK = 8;
    let raf = 0;
    const applyRow = (row: TrackedRow) => {
      const { el } = row;
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const half = rect.width / 2 || 1;
      let closest = 0;
      let closestDist = Infinity;
      Array.from(el.children).forEach((child, i) => {
        const c = child as HTMLElement;
        const r = c.getBoundingClientRect();
        const dist = Math.abs(r.left + r.width / 2 - centerX);
        const normalized = Math.min(1, dist / half);
        c.style.transform = `scale(${1 - normalized * 0.12})`;
        c.style.opacity = String(1 - normalized * 0.45);
        if (dist < closestDist) {
          closestDist = dist;
          closest = i;
        }
      });
      if (closest !== row.lastDot) {
        row.lastDot = closest;
        row.setDot(closest);
      }
      const atStart = el.scrollLeft <= EDGE_SLACK;
      const atEnd = el.scrollLeft >= el.scrollWidth - el.clientWidth - EDGE_SLACK;
      if (atStart !== row.lastEdges.start || atEnd !== row.lastEdges.end) {
        row.lastEdges = { start: atStart, end: atEnd };
        row.setEdges(row.lastEdges);
      }
    };
    const tick = () => {
      rows.forEach(applyRow);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    // One-time nudge per row, once it's in view, so the horizontal
    // momentum-scroll feel is discoverable before the user touches it.
    const nudged = new Set<HTMLDivElement>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const row = entry.target as HTMLDivElement;
          if (!entry.isIntersecting || nudged.has(row)) return;
          nudged.add(row);
          const start = row.scrollLeft;
          row.scrollTo({ left: start + 44, behavior: "smooth" });
          setTimeout(() => row.scrollTo({ left: start, behavior: "smooth" }), 550);
        });
      },
      { threshold: 0.4 }
    );
    rows.forEach((row) => io.observe(row.el));

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [isMobile]);

  const updateFromScroll = useCallback(() => {
    if (programmaticScrollRef.current) return;
    const wrapperEl = wrapperElRef.current;
    if (!wrapperEl) return;
    const total = wrapperEl.offsetHeight - stageH;
    if (total <= 0) return;
    const rect = wrapperEl.getBoundingClientRect();
    let progress = (pinTop - rect.top) / total;
    progress = Math.max(0, Math.min(1, progress));
    const idx = Math.round(progress * (COMBINED.length - 1));
    const top = window.scrollY > 600;
    setActive((prev) => (prev !== idx ? idx : prev));
    setShowTop((prev) => (prev !== top ? top : prev));
    if (idx !== active) sessionStorage.setItem("work-active-index", String(idx));
  }, [active, stageH, pinTop]);

  const goTo = useCallback(
    (i: number, instant?: boolean) => {
      const target = Math.max(0, Math.min(COMBINED.length - 1, i));
      sessionStorage.setItem("work-active-index", String(target));
      if (!instant) restorePendingRef.current = false;
      const wrapperEl = wrapperElRef.current;
      if (!wrapperEl) {
        setActive(target);
        return;
      }
      const total = wrapperEl.offsetHeight - stageH;
      const wrapperTop = wrapperEl.getBoundingClientRect().top + window.scrollY;
      const targetScroll = wrapperTop - pinTop + (target / (COMBINED.length - 1)) * total;

      if (!instant) {
        // Silence the scroll listener for the duration of the animated
        // scroll (~600ms covers native smooth-scroll on any browser we
        // target) so it can't fight the setActive below. `scrollend` ends
        // it the moment the browser actually finishes, when supported.
        programmaticScrollRef.current = true;
        clearTimeout(programmaticScrollTimeoutRef.current);
        programmaticScrollTimeoutRef.current = setTimeout(() => {
          programmaticScrollRef.current = false;
        }, 600);
      }
      window.scrollTo({ top: targetScroll, behavior: instant ? "auto" : "smooth" });
      setActive(target);
    },
    [stageH, pinTop]
  );

  useEffect(() => {
    const checkSize = () => {
      const w = window.innerWidth;
      setIsMobile(w < 700);
      setIsNarrow(w < 950);
      setViewportH(window.innerHeight);
    };
    checkSize();
    window.addEventListener("resize", checkSize);

    const onScroll = () => {
      if (tickingRef.current) return;
      tickingRef.current = true;
      requestAnimationFrame(() => {
        updateFromScroll();
        tickingRef.current = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const cancelRestore = () => {
      restorePendingRef.current = false;
    };
    window.addEventListener("wheel", cancelRestore, { passive: true, once: true });
    window.addEventListener("touchstart", cancelRestore, { passive: true, once: true });

    // The moment the browser actually finishes goTo()'s animated scroll,
    // hand control back to the listener immediately rather than waiting out
    // the 600ms fallback — `scrollend` just isn't old-Safari-safe, hence
    // the timeout backstop in goTo() itself.
    const onScrollEnd = () => {
      programmaticScrollRef.current = false;
    };
    window.addEventListener("scrollend", onScrollEnd);

    // Manual input always wins: if the user grabs the wheel or the screen
    // mid-animation, drop the suppression right away instead of fighting
    // their gesture for whatever's left of the 600ms window.
    const releaseOnManualInput = () => {
      programmaticScrollRef.current = false;
    };
    window.addEventListener("wheel", releaseOnManualInput, { passive: true });
    window.addEventListener("touchstart", releaseOnManualInput, { passive: true });

    const attemptRestore = (idx: number, tries: number) => {
      if (!restorePendingRef.current || tries > 20) {
        restorePendingRef.current = false;
        return;
      }
      const wrapperEl = wrapperElRef.current;
      if (!wrapperEl || wrapperEl.offsetHeight < stageH + 10) {
        setTimeout(() => attemptRestore(idx, tries + 1), 100);
        return;
      }
      goTo(idx, true);
      restorePendingRef.current = false;
    };

    const saved = sessionStorage.getItem("work-active-index");
    const idx = saved !== null ? parseInt(saved, 10) : NaN;
    if (!isNaN(idx) && idx > 0) {
      setActive(idx);
      restorePendingRef.current = true;
      attemptRestore(idx, 0);
    } else {
      updateFromScroll();
    }

    return () => {
      window.removeEventListener("resize", checkSize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scrollend", onScrollEnd);
      window.removeEventListener("wheel", releaseOnManualInput);
      window.removeEventListener("touchstart", releaseOnManualInput);
      clearTimeout(programmaticScrollTimeoutRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // These render with objectFit="contain" (see projectCard/COMBINED render
  // below) rather than cover — the screenshots' important content (a
  // headline, an avatar) sits close enough to their own edges that no fixed
  // crop percentage was ever going to be safe for all of them. Contain
  // never cuts anything off, so CARD_ASPECT only controls how much
  // letterboxing shows, not whether content survives — free to size the
  // card for presence instead of shrinking it to minimize a crop.
  const CARD_ASPECT = 1.9;
  const cardW = isMobile ? 310 : isNarrow ? 320 : 480;
  const cardH = Math.round(cardW / CARD_ASPECT);
  // `gap` isn't a literal gap between cards — it's how far a neighboring
  // card is allowed to peek out past the active card's edge, as a fraction
  // of the neighbor's own (scaled-down) height. With real screenshots full
  // of faces and text, the old cardH/2+gap formula let ~80% of each
  // neighbor show through at 0.3 opacity — a genuine card, not a sliver —
  // which read as two photos double-exposed rather than a receding stack.
  // Abstract placeholder art hid that; real content didn't.
  const NEIGHBOR_SCALE = 0.78;
  const PEEK_FRACTION = 0.22;
  const scaledCardH = cardH * NEIGHBOR_SCALE;
  const step1 = (cardH - scaledCardH) / 2 + PEEK_FRACTION * scaledCardH;
  const step2 = step1 * 2.1;
  const perItem = isMobile ? 220 : 320;
  const wrapperHeight = stageH + perItem * (COMBINED.length - 1);

  const next = () => goTo(active + 1);
  const prev = () => goTo(active - 1);

  const mainProjects = RAW_PROJECTS.filter((p) => p.group === "main");
  const conceptProjects = RAW_PROJECTS.filter((p) => p.group === "concept");
  const activeItem = COMBINED[active];

  // Position dots for a mobile carousel row — shows count + which card is
  // centered, so the row reads as swipeable at a glance instead of relying
  // on someone noticing the one-time scroll nudge.
  const carouselDots = (count: number, activeIndex: number) => (
    <div className="mt-3 flex justify-center gap-1.5">
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className="h-1.5 rounded-full bg-accent transition-[width,opacity] duration-300"
          style={{ width: i === activeIndex ? 16 : 6, opacity: i === activeIndex ? 1 : 0.25 }}
        />
      ))}
    </div>
  );

  const projectCard = (p: RawProject, i: number) => (
    <ProjectCard
      key={p.key}
      project={p}
      hovered={hovered === p.key}
      onHoverStart={() => setHovered(p.key)}
      onHoverEnd={() => setHovered(null)}
      className={`w-[min(320px,80vw)] flex-none shrink-0 snap-center max-[700px]:w-[80vw] ${stackClassFor(i)}`}
    />
  );

  return (
    <div className="flex min-h-screen bg-[radial-gradient(1400px_900px_at_15%_-10%,#1c1522_0%,#120e17_55%)] font-grotesk text-ink">
      <Nav />

      <div id="main-content" className="min-w-0 flex-1">
        {/* HEADER */}
        {/* Clip on the full-width section so the glow isn't cut off in a
            hard edge where the 1200px content box ends. */}
        <section className="overflow-hidden">
          <div className="relative mx-auto max-w-300 px-8 pt-16 pb-10 max-[700px]:px-5 max-[700px]:pt-5 max-[700px]:pb-6">
            <div className="pointer-events-none absolute -top-25 right-[-5%] h-105 w-105 rounded-full bg-[radial-gradient(circle,rgba(140,210,60,0.12),transparent_70%)] blur-[50px]" />
            <div className="relative mb-4 text-[13px] tracking-widest text-ink/50 uppercase">
              Selected Work
            </div>
            <h1 className="relative m-0 mb-3 text-[clamp(28px,4.2vw,44px)] leading-[1.15] font-bold">
              Some of this is mine.{" "}
              <span className="text-accent">The rest, I built for people I worked with.</span>
            </h1>
            <p className="relative m-0 max-w-140 text-[15px] text-ink/55">
              Real projects for real people — each one built to fit who it&apos;s actually for, not
              copied from the last one.
            </p>

            {/* Counted from the project list rather than typed in, so the
                numbers can't drift as projects are added. */}
            <div className="relative mt-8 flex flex-wrap items-center gap-x-10 gap-y-4 border-t border-accent/12 pt-6 max-[700px]:mt-6 max-[700px]:gap-x-6 max-[700px]:pt-5">
              {WORK_STATS.map((stat) => (
                <div key={stat.label} className="flex items-baseline gap-2.5">
                  <span className="font-mono text-[22px] leading-none font-bold text-accent tabular-nums max-[700px]:text-lg">
                    {String(stat.value).padStart(2, "0")}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.12em] text-ink/45 uppercase">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECT CHAIN */}
        <div
          ref={wrapperElRef}
          className="relative mx-auto max-w-300 px-8 pb-24"
          style={{ height: wrapperHeight }}
        >
          <section
            className={`sticky overflow-hidden ${isMobile ? "flex flex-col" : ""}`}
            style={{ height: stageH, top: pinTop }}
          >
            {!isMobile && (
              <>
                <div className="absolute top-1/2 left-8 z-5 flex max-w-40 -translate-y-1/2 items-baseline gap-3.5">
                  <span className="font-mono text-xs text-accent">
                    {String(active + 1).padStart(2, "0")}
                  </span>
                  <span className="text-lg leading-[1.3] font-semibold">{activeItem.title}</span>
                </div>
                <div className="absolute right-8 bottom-6 z-5 text-right">
                  <div className="mb-0.5 text-[15px] font-semibold">{activeItem.category}</div>
                  <div className="font-mono text-[11px] text-ink/40">{activeItem.year}</div>
                </div>
              </>
            )}
            {!isMobile && (
              <div className="absolute top-0 right-8 z-5 flex flex-col gap-1.5 text-right">
                {COMBINED.map((c, i) => (
                  <span
                    key={c.key}
                    onClick={() => goTo(i)}
                    onKeyDown={keyActivate(() => goTo(i))}
                    tabIndex={0}
                    role="button"
                    aria-label={c.title}
                    className="cursor-pointer font-mono text-[11px] tracking-[0.02em] outline-none transition-colors duration-300 focus-visible:underline"
                    style={{
                      color: i === active ? "#C9F31D" : "rgba(242,239,233,0.35)",
                      fontWeight: i === active ? 700 : 400,
                    }}
                  >
                    {c.title}
                  </span>
                ))}
              </div>
            )}

            <div
              className={
                isMobile
                  ? "relative flex flex-1 items-center justify-center"
                  : "absolute inset-0 flex items-center justify-center"
              }
            >
              {COMBINED.map((card, i) => {
                const offset = i - active;
                const abs = Math.abs(offset);
                let transform: string;
                let opacity: number;
                let z: number;
                let pe: "auto" | "none";
                if (offset === 0) {
                  transform = "translateY(0) scale(1) rotate(0deg)";
                  opacity = 1;
                  z = 3;
                  pe = "auto";
                } else if (abs === 1) {
                  transform = `translateY(${offset * step1}px) scale(${NEIGHBOR_SCALE}) rotate(${offset * 4}deg)`;
                  opacity = 0.18;
                  z = 2;
                  pe = "auto";
                } else if (abs === 2) {
                  transform = `translateY(${offset * step2}px) scale(0.58) rotate(${offset * 6}deg)`;
                  opacity = 0;
                  z = 1;
                  pe = "none";
                } else {
                  transform = `translateY(${offset * step2 * 1.4}px) scale(0.45)`;
                  opacity = 0;
                  z = 0;
                  pe = "none";
                }
                const onClick =
                  offset === 0 ? () => (window.location.href = card.href) : () => goTo(i);
                return (
                  <div
                    key={card.key}
                    onClick={onClick}
                    onKeyDown={keyActivate(onClick)}
                    tabIndex={pe === "none" ? -1 : 0}
                    role="button"
                    aria-label={card.title}
                    className="absolute cursor-pointer overflow-hidden rounded-2xl outline-none"
                    style={{
                      width: cardW,
                      height: cardH,
                      transform,
                      opacity,
                      zIndex: z,
                      pointerEvents: pe,
                      transition:
                        "transform 0.55s cubic-bezier(0.22,1,0.36,1), opacity 0.45s ease",
                      boxShadow: "0 24px 50px -20px rgba(0,0,0,0.6)",
                    }}
                  >
                    {card.isLab ? (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-4 border border-accent/20 bg-band">
                        <div className="relative h-14 w-14">
                          <div className={`absolute inset-0 ${styles.orbitSpin}`}>
                            <span className="absolute top-0 left-1/2 h-2 w-2 -ml-1 rounded-full bg-accent shadow-[0_0_10px_3px_rgba(201,243,29,0.5)]" />
                          </div>
                          <span className="absolute top-1/2 left-1/2 h-2.5 w-2.5 -m-1.25 rounded-full bg-ink/50" />
                        </div>
                        <span className="font-mono text-[11px] tracking-[0.08em] text-ink/50">
                          VISIT THE LAB →
                        </span>
                      </div>
                    ) : (
                      <>
                        <ImageSlot
                          alt={card.title}
                          placeholder="Drop project image"
                          src={card.imgSrc}
                          objectFit="contain"
                          sizes="(max-width: 700px) 310px, (max-width: 950px) 320px, 480px"
                          shape="rect"
                          priority={offset === 0}
                          className="h-full w-full"
                        />
                        {offset === 0 && (
                          <span className="absolute top-3.5 left-3.5 flex items-center gap-1.5 rounded-full bg-[rgba(11,8,16,0.7)] px-3 py-1.5 font-mono text-[10px] tracking-wider text-ink backdrop-blur-sm">
                            ↗ VIEW
                          </span>
                        )}
                      </>
                    )}
                  </div>
                );
              })}
            </div>

            {!isMobile && (
              <div className="absolute bottom-6 left-8 z-5 flex gap-2">
                <span
                  onClick={prev}
                  onKeyDown={keyActivate(prev)}
                  tabIndex={0}
                  role="button"
                  aria-label="Previous project"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-accent/25 text-ink/60 outline-none transition-colors duration-200 hover:border-accent hover:text-accent focus-visible:border-accent focus-visible:text-accent"
                >
                  ↑
                </span>
                <span
                  onClick={next}
                  onKeyDown={keyActivate(next)}
                  tabIndex={0}
                  role="button"
                  aria-label="Next project"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-accent/25 text-ink/60 outline-none transition-colors duration-200 hover:border-accent hover:text-accent focus-visible:border-accent focus-visible:text-accent"
                >
                  ↓
                </span>
              </div>
            )}

            {isMobile && (
              <div className="flex shrink-0 flex-col gap-3 border-t border-accent/10 px-1 pt-4 pb-1.5">
                <div className="flex items-baseline justify-between gap-3">
                  <div className="flex min-w-0 items-baseline gap-2">
                    <span className="shrink-0 font-mono text-xs text-accent">
                      {String(active + 1).padStart(2, "0")}
                    </span>
                    <span className="truncate text-base font-semibold">{activeItem.title}</span>
                  </div>
                  <div className="shrink-0 text-right">
                    <div className="text-[12px] font-semibold">{activeItem.category}</div>
                    <div className="font-mono text-[10px] text-ink/40">{activeItem.year}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex shrink-0 items-center gap-1.5">
                    <span
                      onClick={prev}
                      onKeyDown={keyActivate(prev)}
                      tabIndex={0}
                      role="button"
                      aria-label="Previous project"
                      className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full border border-accent/25 text-ink/60 outline-none transition-colors duration-200 active:border-accent active:text-accent"
                    >
                      ↑
                    </span>
                    <span
                      onClick={next}
                      onKeyDown={keyActivate(next)}
                      tabIndex={0}
                      role="button"
                      aria-label="Next project"
                      className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full border border-accent/25 text-ink/60 outline-none transition-colors duration-200 active:border-accent active:text-accent"
                    >
                      ↓
                    </span>
                  </div>
                  <div className="flex flex-1 gap-1">
                    {COMBINED.map((c, i) => (
                      <span
                        key={c.key}
                        className="h-0.75 flex-1 rounded-full transition-colors duration-300"
                        style={{ background: i === active ? "#C9F31D" : "rgba(242,239,233,0.15)" }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}
          </section>
        </div>

        {/* FEATURED & COLLABS */}
        <section className="mx-auto max-w-300 px-8 pt-6 pb-8">
          <div className="mb-8 flex flex-wrap items-baseline justify-between gap-3">
            <div className="font-mono text-xs tracking-widest text-ink/40">
              <span className="text-accent">01</span> — FEATURED &amp; COLLABS
            </div>
            <Link
              href="/client-work"
              className="font-mono text-[11px] tracking-[0.08em] text-accent no-underline hover:underline"
            >
              VIEW ALL →
            </Link>
          </div>
          {isMobile ? (
            <>
              <div className="relative -mx-8">
                <div
                  ref={featuredRowRef}
                  className={`flex items-start gap-4 overflow-x-auto pb-2 ${styles.noScrollbar}`}
                  style={{
                    scrollSnapType: "x mandatory",
                    paddingInline: "14vw",
                    scrollPaddingInline: "14vw",
                  }}
                >
                  {mainProjects.map((p, i) => projectCard(p, i))}
                </div>
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-bg to-transparent transition-opacity duration-300"
                  style={{ opacity: featuredEdges.start ? 0 : 1 }}
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-bg to-transparent transition-opacity duration-300"
                  style={{ opacity: featuredEdges.end ? 0 : 1 }}
                />
              </div>
              {carouselDots(mainProjects.length, featuredDot)}
            </>
          ) : (
            <CurvedWallRow
              cards={mainProjects.map((p, i) => ({
                key: p.key,
                node: projectCard(p, i),
                title: p.title,
                subtitle: p.category,
              }))}
            />
          )}
        </section>

        {/* CONCEPTS */}
        <section className="mx-auto max-w-300 px-8 pt-2 pb-8">
          <div className="mb-8 flex flex-wrap items-baseline justify-between gap-3">
            <div className="font-mono text-xs tracking-widest text-ink/40">
              <span className="text-accent">02</span> — CONCEPTS
            </div>
          </div>
          {isMobile ? (
            <>
              <div className="relative -mx-8">
                <div
                  ref={conceptsRowRef}
                  className={`flex items-start gap-4 overflow-x-auto pb-2 ${styles.noScrollbar}`}
                  style={{
                    scrollSnapType: "x mandatory",
                    paddingInline: "14vw",
                    scrollPaddingInline: "14vw",
                  }}
                >
                  {conceptProjects.map((p, i) => projectCard(p, i))}
                  <div
                    className={`min-h-50 w-[min(320px,80vw)] flex-none shrink-0 snap-center rounded-xl border border-dashed border-accent/25 p-5 text-center max-[700px]:min-h-35 max-[700px]:w-[72vw] max-[700px]:p-3.5 ${styles.stack1}`}
                  >
                    <div className="flex h-full flex-col items-center justify-center gap-2.5">
                      <span className="font-mono text-[26px] text-accent/60">+</span>
                      <span className="font-mono text-[11px] tracking-[0.06em] text-ink/40">
                        More concepts
                        <br />
                        brewing
                      </span>
                    </div>
                  </div>
                  <div
                    className={`min-h-50 w-[min(320px,80vw)] flex-none shrink-0 snap-center rounded-xl border border-dashed border-accent/15 p-5 text-center max-[700px]:min-h-35 max-[700px]:w-[72vw] max-[700px]:p-3.5 ${styles.stack2}`}
                  >
                    <div className="flex h-full flex-col items-center justify-center gap-2.5">
                      <span className="font-mono text-[26px] text-accent/40">?</span>
                      <span className="font-mono text-[11px] tracking-[0.06em] text-ink/30">
                        Still sketching
                        <br />
                        the next one
                      </span>
                    </div>
                  </div>
                </div>
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-bg to-transparent transition-opacity duration-300"
                  style={{ opacity: conceptsEdges.start ? 0 : 1 }}
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-bg to-transparent transition-opacity duration-300"
                  style={{ opacity: conceptsEdges.end ? 0 : 1 }}
                />
              </div>
              {carouselDots(conceptProjects.length + 2, conceptsDot)}
            </>
          ) : (
            <CurvedWallRow
              cards={[
                ...conceptProjects.map((p, i) => ({
                  key: p.key,
                  node: projectCard(p, i),
                  title: p.title,
                  subtitle: p.category,
                })),
                {
                  key: "concepts-more",
                  title: "More concepts",
                  subtitle: "Brewing",
                  node: (
                    <div className="min-h-50 w-[320px] rounded-xl border border-dashed border-accent/25 p-5 text-center">
                      <div className="flex h-full flex-col items-center justify-center gap-2.5">
                        <span className="font-mono text-[26px] text-accent/60">+</span>
                        <span className="font-mono text-[11px] tracking-[0.06em] text-ink/40">
                          More concepts
                          <br />
                          brewing
                        </span>
                      </div>
                    </div>
                  ),
                },
                {
                  key: "concepts-sketching",
                  title: "Still sketching",
                  subtitle: "The next one",
                  node: (
                    <div className="min-h-50 w-[320px] rounded-xl border border-dashed border-accent/15 p-5 text-center">
                      <div className="flex h-full flex-col items-center justify-center gap-2.5">
                        <span className="font-mono text-[26px] text-accent/40">?</span>
                        <span className="font-mono text-[11px] tracking-[0.06em] text-ink/30">
                          Still sketching
                          <br />
                          the next one
                        </span>
                      </div>
                    </div>
                  ),
                },
              ]}
            />
          )}
        </section>

        {/* LAB TEASER */}
        <section className="mx-auto max-w-300 px-8 pt-2 pb-24">
          <div className="mb-8 flex flex-wrap items-baseline justify-between gap-3">
            <div className="font-mono text-xs tracking-widest text-ink/40">
              <span className="text-accent">03</span> — LAB
            </div>
            <Link
              href="/lab"
              className="font-mono text-[11px] tracking-[0.08em] text-accent no-underline hover:underline"
            >
              VIEW ALL →
            </Link>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-8 rounded-2xl border border-accent/15 p-8 max-[700px]:flex-col-reverse max-[700px]:items-stretch max-[700px]:gap-5 max-[700px]:p-0">
            <div className="max-w-120 max-[700px]:max-w-none max-[700px]:px-5 max-[700px]:pb-5">
              <h3 className="m-0 mb-2.5 text-[22px] font-bold max-[700px]:text-[18px]">
                Not everything here is a project for a client.
              </h3>
              <p className="m-0 mb-4 text-sm leading-relaxed text-ink/55 max-[700px]:text-[13px]">
                Small interaction studies and interface experiments — some finished, some just
                proof a hunch works.
              </p>
              <Link
                href="/lab"
                className="inline-flex items-center gap-2 text-[13px] text-accent no-underline hover:underline"
              >
                Visit the Lab →
              </Link>
            </div>
            <div className="flex gap-4 max-[700px]:justify-center max-[700px]:gap-3 max-[700px]:rounded-t-2xl max-[700px]:border-b max-[700px]:border-accent/15 max-[700px]:bg-band max-[700px]:p-5">
              <div className="flex h-22.5 w-22.5 shrink-0 items-center justify-center rounded-xl border border-accent/20 bg-band max-[700px]:bg-bg">
                <div className="relative h-11 w-11">
                  <div className={`absolute inset-0 ${styles.orbitSpin}`}>
                    <span className="absolute top-0 left-1/2 h-1.5 w-1.5 -ml-0.75 rounded-full bg-accent shadow-[0_0_8px_2px_rgba(201,243,29,0.5)]" />
                  </div>
                  <span className="absolute top-1/2 left-1/2 h-2 w-2 -m-1 rounded-full bg-ink/50" />
                </div>
              </div>
              <div className="flex h-22.5 w-22.5 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-accent/20 bg-band max-[700px]:bg-bg">
                <div
                  className="h-15 w-15 bg-[radial-gradient(rgba(201,243,29,0.35)_1px,transparent_1.5px)]"
                  style={{ backgroundSize: "12px 12px" }}
                />
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </div>

      <span
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed right-7 bottom-7 z-60 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-accent text-base text-bg shadow-[0_8px_20px_-6px_rgba(0,0,0,0.5)] transition-opacity duration-250 [@media(hover:hover)]:hover:animate-[arrowPulse_0.6s_cubic-bezier(0.16,1,0.3,1)_1]"
        style={{ opacity: showTop ? 1 : 0, pointerEvents: showTop ? "auto" : "none" }}
      >
        ↑
      </span>
    </div>
  );
}
