"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, HOUSE_EASE } from "@/lib/motion";

/**
 * Fades + rises children into view on scroll. Pass `stagger` to animate
 * each direct child in sequence instead of the wrapper as one block.
 *
 * Staggered children each get their own ScrollTrigger (via
 * ScrollTrigger.batch) rather than sharing one trigger tied to the wrapper.
 * A wrapper-level trigger fires once for every child at once, so in a
 * multi-row grid a second row (still below the fold) would animate — and
 * often finish animating — before it's actually been scrolled into view.
 * Batching still staggers children that cross the threshold together; it
 * just lets a child that arrives later wait for its own turn.
 *
 * Seen on every page, many times per visit, so it stays short and small:
 * 12px of travel over 0.4s, triggered at 92% of the viewport so the text has
 * landed well before it reaches reading position. Only opacity and transform
 * animate. Under prefers-reduced-motion the travel is dropped and the quick
 * opacity fade stays.
 */
export default function Reveal({
  children,
  className,
  y: travel = 12,
  duration: requestedDuration = 0.4,
  delay = 0,
  stagger,
}: {
  children: ReactNode;
  className?: string;
  y?: number;
  duration?: number;
  delay?: number;
  stagger?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const y = reduced ? 0 : travel;
    const duration = reduced ? Math.min(requestedDuration, 0.2) : requestedDuration;

    const ctx = gsap.context(() => {
      if (stagger) {
        const targets = Array.from(el.children);
        // ScrollTrigger.batch's onEnter only runs once a target crosses the
        // threshold — unlike a tween with an attached scrollTrigger, it
        // doesn't pre-render the "from" state on its own. Without this,
        // targets sit fully visible from first paint and only snap to
        // hidden right as onEnter fires, which for anything already inside
        // the "top 92%" band at load (most of a short page) happens on the
        // very next tick — reading as no animation at all rather than a
        // scroll-triggered fade.
        gsap.set(targets, { opacity: 0, y });
        ScrollTrigger.batch(targets, {
          start: "top 92%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, { opacity: 1, y: 0, duration, delay, stagger, ease: HOUSE_EASE }),
        });
      } else {
        gsap.fromTo(
          el,
          { opacity: 0, y },
          {
            opacity: 1,
            y: 0,
            duration,
            delay,
            ease: HOUSE_EASE,
            scrollTrigger: { trigger: el, start: "top 92%", once: true },
          }
        );
      }
    }, ref);

    return () => ctx.revert();
  }, [travel, requestedDuration, delay, stagger]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
