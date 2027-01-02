"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

/**
 * A quiet way back up, once the page is long gone behind you.
 *
 * It stays mounted and only changes opacity, so there is no layout shift and
 * no pop-in. `aria-hidden` and `tabIndex={-1}` while it is invisible keep it
 * out of the tab order - an invisible button you can still tab to is a trap.
 */
export function BackToTop() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    let frame = 0;
    const sync = () => {
      frame = 0;
      setShown(window.scrollY > window.innerHeight * 0.9);
    };
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(sync);
    };

    sync();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const toTop = () => {
    // `html` already carries `scroll-behavior: smooth`, which is itself turned
    // off under prefers-reduced-motion, so "auto" here follows that choice.
    window.scrollTo({ top: 0 });
  };

  return (
    <button
      type="button"
      onClick={toTop}
      aria-label="Back to top"
      aria-hidden={!shown}
      tabIndex={shown ? 0 : -1}
      className={`fixed bottom-6 right-5 z-[60] grid h-9 w-9 place-items-center rounded-full border border-black/10 bg-white/70 text-zinc-600 shadow-[0_2px_10px_rgba(2,6,23,0.08)] backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-0.5 hover:text-zinc-900 dark:border-white/10 dark:bg-zinc-900/60 dark:text-zinc-400 dark:hover:text-zinc-100 ${
        shown ? "pointer-events-auto opacity-100" : "pointer-events-none translate-y-2 opacity-0"
      }`}
    >
      <ArrowUp className="h-4 w-4" strokeWidth={2} />
    </button>
  );
}
