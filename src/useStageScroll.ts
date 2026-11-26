import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Scroll position drives the stage: one scroll step, click or key press = one section.
 * Nothing switches by itself (there is no autoplay).
 */
export function useStageScroll(count: number) {
  const last = count - 1;
  const [index, setIndex] = useState(0);
  const reduce = useRef(matchMedia("(prefers-reduced-motion: reduce)").matches).current;

  const go = useCallback((i: number, instant = false) => {
    const max = document.documentElement.scrollHeight - innerHeight;
    scrollTo({ top: (i / last) * max, behavior: reduce || instant ? "auto" : "smooth" });
  }, [last, reduce]);

  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - innerHeight || 1;
      setIndex(Math.round(Math.min(1, Math.max(0, scrollY / max)) * last));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(read); };
    read();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => { removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, [last]);

  return { index, go };
}
