"use client";

import { useEffect, useState } from "react";

/** Class list shared with the Work page's own copy of this control. */
export const SCROLL_TOP_CLASS =
  "fixed right-7 bottom-7 z-60 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-accent text-body text-bg shadow-[0_8px_20px_-6px_rgba(0,0,0,0.5)] outline-none transition-[opacity,scale] duration-250 pulse-ring focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-bg";

export default function ScrollTopButton() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      aria-label="Back to top"
      tabIndex={showTop ? 0 : -1}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={SCROLL_TOP_CLASS}
      style={{ opacity: showTop ? 1 : 0, pointerEvents: showTop ? "auto" : "none" }}
    >
      <span aria-hidden>↑</span>
    </button>
  );
}
