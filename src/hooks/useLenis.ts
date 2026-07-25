import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Height of the fixed nav, so anchored sections don't land underneath it. */
const NAV_OFFSET = -92;

let lenis: Lenis | null = null;

/**
 * Nudge the final resting position until the target actually sits under the
 * nav. Uses an absolute pixel target rather than the element, so there's no
 * ambiguity about how the offset is applied.
 */
function settle(el: HTMLElement, tries = 4) {
  const delta = el.getBoundingClientRect().top + NAV_OFFSET;
  if (Math.abs(delta) > 4) {
    lenis?.scrollTo(window.scrollY + delta, { immediate: true });
  }
  if (tries > 1) window.setTimeout(() => settle(el, tries - 1), 180);
}

/**
 * Scroll to an element by hash ("#pipeline"). Returns false if no such
 * element exists, so callers can fall back to normal link behaviour rather
 * than silently swallowing the click.
 */
export function scrollToHash(hash: string, immediate = false) {
  if (!hash || hash === "#") return false;
  const el = document.querySelector(hash);
  if (!el) return false;

  if (lenis) {
    lenis.scrollTo(el as HTMLElement, {
      offset: NAV_OFFSET,
      immediate,
      // A section that has never been on screen is still sitting at its reveal
      // start position (framer-motion holds it at translateY(40px)), and it
      // animates to 0 *while* we're flying towards it — so the point Lenis
      // aimed at moves, and it arrives ~100px low. Settle it afterwards with a
      // plain numeric scroll, retried a few times until the reveal has
      // finished and the measurement stops changing.
      onComplete: () => settle(el as HTMLElement),
    });
  } else {
    const y = (el as HTMLElement).getBoundingClientRect().top + window.scrollY + NAV_OFFSET;
    window.scrollTo({ top: y, behavior: immediate ? "auto" : "smooth" });
  }
  return true;
}

/**
 * Buttery smooth scrolling via Lenis, wired into GSAP's ticker so that
 * ScrollTrigger animations stay perfectly in sync with the smoothed scroll
 * position. This is the "smoothness" layer the whole page rides on.
 *
 * Also owns in-page anchor navigation: Lenis takes over the scroll position,
 * so a native hash jump would fight it and land the section under the fixed
 * nav. Every `href="#…"` click is routed through `scrollToHash` instead.
 */
export function useLenis() {
  useEffect(() => {
    lenis = new Lenis({
      duration: 1.15,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.6,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const raf = (time: number) => lenis?.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const onClick = (e: MouseEvent) => {
      // let modified clicks (new tab, download, etc.) behave normally
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      const anchor = (e.target as HTMLElement | null)?.closest?.("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href || !href.startsWith("#")) return;

      if (scrollToHash(href)) {
        e.preventDefault();
        history.replaceState(null, "", href);
      }
    };

    document.addEventListener("click", onClick);

    // deep link: arriving at /#pipeline should land on the section
    const initial = window.location.hash;
    if (initial) {
      requestAnimationFrame(() => scrollToHash(initial, true));
    }

    return () => {
      document.removeEventListener("click", onClick);
      gsap.ticker.remove(raf);
      lenis?.destroy();
      lenis = null;
    };
  }, []);
}
