import { useEffect, useRef, useState } from "react";

/**
 * Scrollytelling: which step is being read.
 * The reading line is the middle of the viewport on wide screens. On narrow screens the demo card is pinned
 * above the text, so the line sits in the middle of the space under that card. The card's height changes
 * from step to step, so the line is measured live on every scroll instead of once.
 */
export function useActiveStep(count: number) {
  const [active, setActive] = useState(0);
  const els = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const nodes = els.current.slice(0, count).filter((el): el is HTMLElement => !!el);
    if (!nodes.length) return;
    const col = nodes[0].closest("[data-scrolly]")?.querySelector<HTMLElement>("[data-pinned]") ?? null;
    let raf = 0;

    const update = () => {
      raf = 0;
      const vh = innerHeight;
      let pinned = 0;
      if (col && innerWidth < 960 && getComputedStyle(col).position === "sticky") {
        pinned = (parseFloat(getComputedStyle(col).top) || 0) + col.offsetHeight;
      }
      // desktop steps are pinned like the card: a step is current once it has locked into place
      const first = getComputedStyle(nodes[0]);
      const line = first.position === "sticky" ? (parseFloat(first.top) || 0) + 2
        : pinned ? Math.min(vh - 40, pinned + (vh - pinned) / 2) : vh / 2;
      let next = 0;
      for (let i = 0; i < nodes.length; i++) {
        if (nodes[i].getBoundingClientRect().top <= line) next = Number(nodes[i].dataset.step);
      }
      // once the story's end has scrolled into view the last step stays on, so you can keep scrolling down
      const story = nodes[0].closest("[data-scrolly]");
      if (story && story.getBoundingClientRect().bottom <= vh + 4) next = Number(nodes[nodes.length - 1].dataset.step);
      setActive((cur) => (cur === next ? cur : next));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };

    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => { if (raf) cancelAnimationFrame(raf); removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); };
  }, [count]);

  const ref = (n: number) => (el: HTMLElement | null) => { els.current[n] = el; };
  return { active, ref, setActive };
}
