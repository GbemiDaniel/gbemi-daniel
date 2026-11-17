import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  // GSAP times tweens by wall clock, not frame count. Its default lag
  // smoothing only kicks in above a 500ms stall, so a shorter main-thread
  // freeze (hydration, a route swap, GC) still lets a tween's clock run the
  // whole time it's blocked — the first frame painted after the freeze can
  // already show the tween finished, which reads as "no animation played."
  // Smoothing anything past 150ms (capping it to a 33ms step, like a single
  // dropped frame) keeps a stall from silently eating the whole animation.
  gsap.ticker.lagSmoothing(150, 33);
}

/**
 * A CSS-style cubic-bezier as a GSAP ease function. GSAP accepts a plain
 * function for `ease`, so this needs no CustomEase plugin and nothing that
 * has to be registered or can silently fail to resolve by name.
 */
function cubicBezier(x1: number, y1: number, x2: number, y2: number) {
  const cx = 3 * x1;
  const bx = 3 * (x2 - x1) - cx;
  const ax = 1 - cx - bx;
  const cy = 3 * y1;
  const by = 3 * (y2 - y1) - cy;
  const ay = 1 - cy - by;
  const sampleX = (t: number) => ((ax * t + bx) * t + cx) * t;
  const sampleY = (t: number) => ((ay * t + by) * t + cy) * t;
  const slopeX = (t: number) => (3 * ax * t + 2 * bx) * t + cx;
  return (x: number) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 6; i++) {
      const dx = sampleX(t) - x;
      if (Math.abs(dx) < 1e-5) return sampleY(t);
      const d = slopeX(t);
      if (Math.abs(d) < 1e-6) break;
      t -= dx / d;
    }
    let lo = 0;
    let hi = 1;
    t = x;
    while (lo < hi) {
      const dx = sampleX(t) - x;
      if (Math.abs(dx) < 1e-5) break;
      if (dx > 0) hi = t;
      else lo = t;
      t = (lo + hi) / 2;
    }
    return sampleY(t);
  };
}

/** Entering and leaving: cubic-bezier(0.23, 1, 0.32, 1), per CLAUDE.md section 4. */
export const HOUSE_EASE = cubicBezier(0.23, 1, 0.32, 1);

/** Things already on screen that move or morph: cubic-bezier(0.77, 0, 0.175, 1). */
export const MOVE_EASE = cubicBezier(0.77, 0, 0.175, 1);

/** The CSS-side curve for inline styles and Tailwind arbitrary values. */
export const HOUSE_EASE_CSS = "cubic-bezier(0.23, 1, 0.32, 1)";

export { gsap, ScrollTrigger };
