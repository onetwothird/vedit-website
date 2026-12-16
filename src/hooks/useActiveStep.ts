import { useEffect, useRef, useState } from "react";

/** Scrollytelling: which step is crossing the middle of the viewport. */
export function useActiveStep(count: number) {
  const [active, setActive] = useState(0);
  const els = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.step));
      }),
      { rootMargin: "-42% 0px -42% 0px" },
    );
    els.current.slice(0, count).forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [count]);

  const ref = (n: number) => (el: HTMLElement | null) => { els.current[n] = el; };
  return { active, ref, setActive };
}
