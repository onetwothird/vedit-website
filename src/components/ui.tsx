import { useState, type ComponentProps, type ReactNode } from "react";

/** Joins class names, skipping falsy values. */
export const cx = (...parts: Array<string | false | null | undefined>) => parts.filter(Boolean).join(" ");

/** Marks an element to fade and slide in when it scrolls into view. `step` staggers siblings (ms). */
export const reveal = (step = 0, scale = false) => ({ "data-reveal": step, ...(scale ? { "data-scale": "" } : {}) });

/* ---------- layout ---------- */

export function Wrap({ className, ...p }: ComponentProps<"div">) {
  return <div className={cx("mx-auto w-[min(1180px,calc(100%_-_2.5rem))] max-[520px]:w-[min(1180px,calc(100%_-_2rem))] min-[1700px]:w-[min(1320px,calc(100%_-_5rem))]", className)} {...p} />;
}

/** A page section. `tint` gives it the grey wash; `--sec-bg` lets pinned cards inside match it. */
export function Section({ tint, center, className, ...p }: ComponentProps<"section"> & { tint?: boolean; center?: boolean }) {
  return <section className={cx("py-24", tint ? "bg-g50 [--sec-bg:var(--g50)]" : "[--sec-bg:var(--bg)]", center && "text-center", className)} {...p} />;
}

/* ---------- type ---------- */

const highlight = "[&_em]:not-italic [&_em]:bg-[linear-gradient(transparent_62%,color-mix(in_srgb,var(--ink)_14%,transparent)_62%)]";

export function Title({ className, ...p }: ComponentProps<"h2">) {
  return <h2 {...reveal()} className={cx("text-[clamp(2.2rem,5vw,3.6rem)] leading-none tracking-[-.045em]", highlight, className)} {...p} />;
}

export function Lead({ className, ...p }: ComponentProps<"p">) {
  return <p {...reveal()} className={cx("max-w-[40rem] text-[1.2rem] leading-normal text-g500", className)} {...p} />;
}

export function SectionHead({ children, lead }: { children: ReactNode; lead?: ReactNode }) {
  return (
    <div className="text-center">
      <Title>{children}</Title>
      {lead && <Lead className="mx-auto mt-[1.2rem]">{lead}</Lead>}
    </div>
  );
}

/** Small mono label, used above values and inside cards. */
export const label = "font-mono text-[11px] leading-[normal] font-medium tracking-[.07em] text-g400 uppercase";

/** The logo and name, used in the top bar, the menu and the footer. */
export const brand = "flex items-center gap-[.55rem] text-[19px] font-semibold tracking-[-.02em] no-underline max-[520px]:text-[1.05rem] max-lg:min-h-11";

/* ---------- controls ---------- */

type Tone = "light" | "night";

export function Btn({ ghost, sm, tone = "light", className, ...p }: ComponentProps<"a"> & { ghost?: boolean; sm?: boolean; tone?: Tone }) {
  const color = tone === "night"
    ? ghost ? "border-[#3a3a42] bg-transparent text-night-ink hover:border-night-ink hover:opacity-100" : "border-night-ink bg-night-ink text-night"
    : ghost ? "border-g300 bg-transparent text-ink hover:border-ink hover:opacity-100" : "border-ink bg-ink text-ink-inv";
  const size = sm ? "h-[2.4rem] rounded-[10px] px-4 text-[14.5px] max-lg:min-h-11" : "h-13 rounded-[14px] px-[1.6rem] text-[17px] max-[520px]:px-[1.1rem]";
  return (
    <a
      className={cx("inline-flex cursor-pointer items-center justify-center gap-[.6rem] border font-medium no-underline transition-[translate,opacity] duration-250 ease-expo hover:-translate-y-0.5 hover:opacity-90", size, color, className)}
      {...p}
    />
  );
}

export function Arrow() {
  return <i aria-hidden="true" className="inline-grid size-[1.15rem] place-items-center rounded-full border-[1.5px] border-current text-[10px] leading-none not-italic transition-transform duration-250 ease-expo group-hover:translate-x-[3px]">→</i>;
}

export function LinkArrow({ className, ...p }: ComponentProps<"a">) {
  return <a className={cx("group inline-flex items-center gap-2 text-[15px] font-medium no-underline", className)} {...p} />;
}

export function Pill({ fill, tone = "light", className, ...p }: ComponentProps<"span"> & { fill?: boolean; tone?: Tone }) {
  const color = fill ? "border-ink bg-ink text-ink-inv" : tone === "night" ? "border-[#34343b] text-night-mute" : "border-g300 text-g500";
  return <span className={cx("inline-block rounded-full border px-2.5 py-[5px] font-mono text-[11px] leading-none font-medium tracking-[.06em] uppercase", color, className)} {...p} />;
}

export function Chip({ on, className, ...p }: ComponentProps<"span"> & { on?: boolean }) {
  return <span className={cx("rounded-full border px-[.8rem] py-[.35rem] font-mono text-[13px] leading-[normal]", on ? "border-ink bg-ink text-ink-inv" : "border-g300 bg-bg", className)} {...p} />;
}

/** A bordered card. `still` turns the lift-on-hover off; `pad` replaces the default padding. */
export function Card({ still, pad = "p-[1.6rem]", className, ...p }: ComponentProps<"article"> & { still?: boolean; pad?: string }) {
  return (
    <article
      className={cx("min-w-0 rounded-[20px] border border-g200 bg-card", pad, !still && "hover:-translate-y-[3px] hover:border-g300 hover:[box-shadow:var(--shadow-hover)]", className)}
      {...p}
    />
  );
}

/** A code block with a copy button. `#` starts a muted comment. */
export function CodeBlock({ code }: { code: string }) {
  const [copyLabel, setCopyLabel] = useState("Copy");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopyLabel("Copied");
    } catch {
      setCopyLabel("Press Ctrl+C");
    }
    setTimeout(() => setCopyLabel("Copy"), 1600);
  };
  const lines = code.split("\n").map((line, i) => {
    const m = line.match(/^(.*?)(\s*#\s.*)$/);
    return (
      <span key={i}>
        {m ? (<>{m[1]}<span className="text-g400">{m[2]}</span></>) : line}
        {"\n"}
      </span>
    );
  });
  return (
    <div className="relative mb-4 rounded-[14px] border border-g200 bg-g50 text-left">
      <button
        className="absolute top-[.55rem] right-[.55rem] cursor-pointer rounded-lg border border-g300 bg-bg px-[.6rem] py-[.3rem] font-mono text-[11px] leading-[normal] font-medium tracking-[.05em] text-g500 uppercase hover:border-ink hover:text-ink max-lg:min-h-11"
        type="button"
        onClick={copy}
      >{copyLabel}</button>
      <pre className="m-0 max-w-full overflow-x-auto py-4 pr-20 pl-[1.1rem] text-[13.5px] leading-[1.7]"><code>{lines}</code></pre>
    </div>
  );
}
