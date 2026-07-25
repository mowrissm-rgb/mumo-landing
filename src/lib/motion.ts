import { useEffect, useRef, useState } from "react";
import type { Variants } from "framer-motion";

/** Signature expo-out easing used across the whole page. */
export const EXPO = [0.16, 1, 0.3, 1] as const;

/** Signature word-by-word blur-in used on every heading in the reference. */
export const headingContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
};
export const headingWord: Variants = {
  hidden: { opacity: 0, y: 24, filter: "blur(12px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: EXPO },
  },
};

/** Generic section reveal. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EXPO } },
};

/** Staggered card grids (features, blog, footer columns). */
export const gridStagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

export const gridItem: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EXPO } },
};

/** Certificate / dashboard 3D entrance. */
export const tiltIn: Variants = {
  hidden: { opacity: 0, scale: 0.9, rotateX: 12, rotateZ: -6 },
  show: {
    opacity: 1,
    scale: 1,
    rotateX: 0,
    rotateZ: 0,
    transition: { duration: 1.1, ease: EXPO },
  },
};

/** Tier-card spotlight: pass isActive to dim + blur the others. */
export const spotlight = (isActive: boolean) => ({
  opacity: isActive ? 1 : 0.2,
  filter: isActive ? "blur(0px)" : "blur(4px)",
  scale: isActive ? 1 : 0.97,
  transition: { duration: 0.5, ease: EXPO },
});

/** Sequential paragraph focus (story + "Our Capital" sections). */
export const focusText = (isActive: boolean) => ({
  opacity: isActive ? 1 : 0.32,
  transition: { duration: 0.45, ease: "easeOut" },
});

/**
 * Count-up hook for the stat grid ($400K+, 15K+, 150+, 16h).
 * Eases out cubic over `ms`, driven by requestAnimationFrame, and only runs
 * once `inView` becomes true. Honors prefers-reduced-motion by snapping to the
 * target immediately.
 */
export function useCountUp(target: number, inView: boolean, ms = 1200) {
  const [val, setVal] = useState(0);
  const done = useRef(false);

  useEffect(() => {
    if (!inView || done.current) return;

    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setVal(target);
      done.current = true;
      return;
    }

    let raf = 0;
    let start = 0;
    const tick = (t: number) => {
      if (!start) start = t;
      const p = Math.min((t - start) / ms, 1);
      setVal(Math.round(target * (1 - Math.pow(1 - p, 3)))); // ease-out cubic
      if (p < 1) raf = requestAnimationFrame(tick);
      else done.current = true;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, ms]);

  return val;
}
