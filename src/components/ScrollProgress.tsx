"use client";

import { useEffect, useRef } from "react";

/**
 * A hairline at the very top that fills as the page scrolls.
 *
 * The bar is written to directly through a ref instead of React state: this
 * fires on every scroll frame, and re-rendering a component sixty times a
 * second to change one number is the kind of thing that makes a page feel
 * worse, not better. `scroll` is passive and the work is deferred to rAF, so
 * it never blocks the scroll itself.
 */
export function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;

    const draw = () => {
      frame = 0;
      const el = bar.current;
      if (!el) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      // A page shorter than the viewport has nothing to report - show nothing
      // rather than a bar stuck at either end.
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      el.style.transform = `scaleX(${ratio})`;
      el.style.opacity = ratio > 0.01 ? "1" : "0";
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(draw);
    };

    draw();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[60] h-[2px] pointer-events-none"
    >
      <div
        ref={bar}
        // The resting state is inline, not a `scale-x-0` utility: Tailwind v4
        // compiles that to the standalone `scale` property, which applies on
        // top of - not instead of - the `transform` this component writes on
        // every frame, leaving the bar permanently at zero width.
        style={{ transform: "scaleX(0)", opacity: 0 }}
        className="h-full w-full origin-left bg-gradient-to-r from-sky-400/70 via-blue-500/80 to-indigo-400/70 transition-opacity duration-300 dark:from-sky-300/60 dark:via-blue-400/70 dark:to-indigo-300/60"
      />
    </div>
  );
}
