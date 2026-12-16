import { useLayoutEffect } from "react";

/** [selector, extra class, stagger step in ms] */
const TARGETS: [string, string, number][] = [
  ["main > section:not(.hero) h2.t, main > section:not(.hero) .lead, .faq-head", "", 0],
  [".logo-marquee, .logos p", "", 80],
  [".why > *", "", 120],
  [".personas .card", "", 90],
  [".speed .card", "", 90],
  [".trio .card", "", 90],
  [".panel .card", "", 100],
  [".split > *", "", 120],
  [".checks li", "", 70],
  [".ways .card", "", 90],
  [".cert, .promise, .final > *", "scale", 120],
  [".say", "", 0],
  [".price, .tabs, .install", "", 80],
  [".more", "", 0],
  [".faq details", "", 50],
  [".foot-grid > div", "", 80],
];

/** Scroll reveals, plus a scroll-linked fade and drift for the hero. Respects reduced motion. */
export function useScrollEffects() {
  useLayoutEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    // hero: scroll progress through the first screen, as a CSS variable
    let raf = 0;
    const hero = () => {
      raf = 0;
      const v = Math.min(1, Math.max(0, scrollY / (innerHeight * 0.85)));
      document.documentElement.style.setProperty("--hero", reduce ? "0" : v.toFixed(3));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(hero); };
    hero();
    addEventListener("scroll", onScroll, { passive: true });

    if (reduce || !("IntersectionObserver" in window)) return () => removeEventListener("scroll", onScroll);

    const io = new IntersectionObserver(
      // two-way: elements animate in as they enter and out again as they leave, so scrolling back up replays them
      (entries) => entries.forEach((e) => e.target.classList.toggle("in", e.isIntersecting)),
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    const els: Element[] = [];
    for (const [sel, extra, step] of TARGETS) {
      document.querySelectorAll(sel).forEach((el, i) => {
        if (el.closest(".hero")) return;
        el.classList.add("reveal");
        if (extra) el.classList.add(extra);
        (el as HTMLElement).style.setProperty("--d", `${Math.min(i, 8) * step}ms`);
        els.push(el);
      });
    }
    els.forEach((el) => io.observe(el));
    return () => { removeEventListener("scroll", onScroll); io.disconnect(); if (raf) cancelAnimationFrame(raf); };
  }, []);
}
