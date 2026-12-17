import { useLayoutEffect } from "react";

/**
 * Scroll motion for the whole page. Respects reduced motion.
 *  - hero: exposes scroll progress through the first screen as the CSS variable --hero
 *  - reveal: any element marked with `data-reveal={staggerMs}` fades in as it enters the viewport and out as it
 *    leaves, so scrolling back up replays it. Siblings are staggered by their position among marked siblings.
 */
export function useScrollEffects() {
  useLayoutEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;

    let raf = 0;
    const hero = () => {
      raf = 0;
      const v = Math.min(1, Math.max(0, scrollY / (innerHeight * 0.85)));
      root.style.setProperty("--hero", reduce ? "0" : v.toFixed(3));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(hero); };
    hero();
    addEventListener("scroll", onScroll, { passive: true });
    const stopHero = () => { removeEventListener("scroll", onScroll); if (raf) cancelAnimationFrame(raf); };

    if (reduce || !("IntersectionObserver" in window)) return stopHero;

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle("in", e.isIntersecting)),
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    const seen = new Map<Element, number>();
    document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
      const parent = el.parentElement!;
      const i = seen.get(parent) ?? 0;
      seen.set(parent, i + 1);
      el.classList.add("reveal");
      el.style.setProperty("--d", `${Math.min(i, 8) * Number(el.dataset.reveal)}ms`);
      io.observe(el);
    });
    return () => { stopHero(); io.disconnect(); };
  }, []);
}
