"use client";

/**
 * One hook behind every entrance on the site (design-system.md §4).
 *
 * It flips `data-drawn` once, when the element first comes into view. All the
 * motion itself is CSS in globals.css, keyed off that attribute, so:
 *   - nothing animates per frame and no library owns a timeline;
 *   - the finished state is what renders without JS (§6);
 *   - reduced motion is handled once, in the stylesheet, not at every call site.
 *
 * It never flips back: a drawing that re-assembles every time it scrolls past
 * is a distraction, not a reveal.
 */

import { useEffect, useRef, useState } from "react";

export function useDrawn<T extends HTMLElement>(rootMargin = "-12% 0px -12% 0px") {
  const ref = useRef<T>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || drawn) return;

    // No IntersectionObserver (or anything unexpected): show the finished state
    // rather than leaving the drawing permanently blank. Deferred a frame so it
    // is a real update rather than a cascading render inside the effect.
    if (typeof IntersectionObserver === "undefined") {
      const id = requestAnimationFrame(() => setDrawn(true));
      return () => cancelAnimationFrame(id);
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setDrawn(true);
          io.disconnect();
        }
      },
      { rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [drawn, rootMargin]);

  return { ref, drawn };
}
