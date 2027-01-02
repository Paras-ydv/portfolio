"use client";

import { useEffect } from "react";

/**
 * Fades and lifts each section in as it first enters the viewport.
 *
 * The hidden state lives in CSS under `html.reveal-ready` (see globals.css),
 * and that class is set by the inline script in the root layout - never here.
 * Setting it from this effect would mean the page paints visible, then hides,
 * then fades back in: a flash on every load. Doing it before the body is
 * parsed means the first paint is already the hidden state.
 *
 * Each element is unobserved the moment it lands, so this is a one-way trip -
 * scrolling back up does not replay it, which reads as fussy.
 */
export function ScrollReveal() {
  useEffect(() => {
    if (!document.documentElement.classList.contains("reveal-ready")) return;

    const targets = document.querySelectorAll<HTMLElement>("[data-reveal]");

    // No IntersectionObserver (or nothing to watch): show everything and stop,
    // rather than leaving the page blank.
    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-revealed"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        }
      },
      // A little before the edge, so a section is already settled by the time
      // it is properly on screen rather than animating under the reader's eye.
      { rootMargin: "0px 0px -12% 0px", threshold: 0.04 },
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return null;
}
