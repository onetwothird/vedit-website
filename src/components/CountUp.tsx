import { useEffect, useRef, useState } from "react";

/** Counts a leading number up once it scrolls into view: "257 s" -> 0 ... 257 s. */
export function CountUp({ value }: { value: string }) {
  const m = value.match(/^(\d+)(.*)$/);
  const target = m ? parseInt(m[1], 10) : 0;
  const suffix = m ? m[2] : value;
  const ref = useRef<HTMLElement>(null);
  const [n, setN] = useState(target);

  useEffect(() => {
    if (!m || matchMedia("(prefers-reduced-motion: reduce)").matches || !ref.current) return;
    setN(0);
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => {
        const k = Math.min(1, (t - t0) / 1100);
        setN(Math.round(target * (1 - Math.pow(1 - k, 3))));
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    io.observe(ref.current);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return <b ref={ref} aria-label={value} className="mb-[.7rem] block font-display text-[clamp(2.4rem,4vw,3.4rem)] leading-none font-extrabold tracking-[-.05em] tabular-nums">{m ? n : value}{m ? suffix : ""}</b>;
}
