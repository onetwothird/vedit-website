import { useId, useState, type ComponentProps, type ReactNode } from "react";
import { INSTALLER } from "../data";

/** Joins class names, skipping falsy values. */
export const cx = (...parts: Array<string | false | null | undefined>) => parts.filter(Boolean).join(" ");
export const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

/* ---------- layout ---------- */
export function Wrap({ className, ...p }: ComponentProps<"div">) {
  return <div className={cx("mx-auto w-[min(1200px,calc(100%-2.5rem))]", className)} {...p} />;
}

const TONES = { white: "", soft: "bg-chip", keep: "bg-keep", night: "on-dark bg-night text-white" };
/** A section of the page, edge to edge. `tone` is its color. */
export function Band({ tone = "white", className, children, ...p }: ComponentProps<"section"> & { tone?: keyof typeof TONES }) {
  return <section className={cx("py-14 lg:py-24", TONES[tone], className)} {...p}><Wrap>{children}</Wrap></section>;
}

/** A section's title and, under it, one sentence. */
export function Head({ id, children, lead, className }: { id: string; children: ReactNode; lead?: ReactNode; className?: string }) {
  return (
    <div className={cx("mb-8 max-w-[46rem] lg:mb-12", className)}>
      <h2 id={id} className="title text-[clamp(1.9rem,4.4vw,3rem)] leading-[1.08]">{children}</h2>
      {lead && <p className="mt-4 max-w-[60ch] text-[17px] leading-[1.6] text-body in-[.on-dark]:text-night-body">{lead}</p>}
    </div>
  );
}

/* ---------- controls ---------- */
/** `className` replaces the colors, for buttons on footage. */
export function Btn({ ghost, sm, className, ...p }: ComponentProps<"a"> & { ghost?: boolean; sm?: boolean }) {
  return (
    <a
      className={cx(
        "inline-flex items-center justify-center gap-2 rounded-control border font-semibold whitespace-nowrap no-underline transition-[background-color,border-color,scale] duration-150 active:scale-[.97]",
        sm ? "h-9 px-4 text-[13.5px] max-lg:h-11" : "h-12 px-6 text-[15.5px]",
        className ?? (ghost ? "border-transparent bg-chip text-ink hover:border-ink" : "border-ink bg-ink text-ink-inv hover:bg-night2"),
      )}
      {...p}
    />
  );
}

/** Windows visitors get the installer itself; everyone else is taken to the ways to install. */
const onWindows = typeof navigator !== "undefined" && /Windows/.test(navigator.userAgent);
export function GetVedit({ sm, light }: { sm?: boolean; light?: boolean }) {
  const className = light ? "border-white bg-white text-ink hover:bg-white/85" : undefined;
  return onWindows
    ? <Btn sm={sm} className={className} href={INSTALLER.url}>{sm ? "Download" : "Download for Windows"}</Btn>
    : <Btn sm={sm} className={className} href="#install">{sm ? "Install" : "Install Vedit"}</Btn>;
}

/** One choice out of a few: the app's segmented picker (real radio buttons, so arrow keys work). */
export function Seg<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: readonly T[]; onChange(v: T): void }) {
  const id = useId();
  return (
    <fieldset className="min-w-0">
      <legend className="mb-2 text-[14px] font-medium text-body">{label}</legend>
      <div className="inline-flex max-w-full flex-wrap gap-0.5 rounded-control bg-chip p-1">
        {options.map((o) => (
          <label key={o} className="relative cursor-pointer">
            <input type="radio" name={id} className="peer absolute inset-0 cursor-pointer opacity-0" checked={o === value} onChange={() => onChange(o)} />
            <span className="block rounded-chip px-4 py-2 text-[14px] leading-tight font-medium text-muted peer-checked:bg-panel peer-checked:text-ink peer-checked:shadow-[0_1px_2px_#18181a2e] peer-hover:text-ink peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink">{o}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** A code block with a copy button. `#` starts a muted comment. */
export function CodeBlock({ code }: { code: string }) {
  const [copied, setCopied] = useState("Copy");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied("Copied");
    } catch {
      setCopied("Press Ctrl+C");
    }
    setTimeout(() => setCopied("Copy"), 1600);
  };
  return (
    <div className="relative mb-4 rounded-control bg-panel">
      <button
        type="button" onClick={copy} aria-live="polite"
        className="absolute top-2 right-2 cursor-pointer rounded-chip border border-transparent bg-chip px-3 py-1 text-[13px] font-medium text-body hover:border-ink hover:text-ink max-lg:min-h-11"
      >{copied}</button>
      <pre className="overflow-x-auto py-4 pr-24 pl-4 text-[13.5px] leading-[1.75]"><code>{code.split("\n").map((line, i) => {
        const m = line.match(/^(.*?)(\s*#\s.*)$/);
        return <span key={i}>{m ? <>{m[1]}<span className="text-muted">{m[2]}</span></> : line}{"\n"}</span>;
      })}</code></pre>
    </div>
  );
}

/** The logo and name, as in the app's top bar. `root` is the way back to the site's top folder. */
export function Brand({ href = "#top", root = "" }: { href?: string; root?: string }) {
  return (
    <a className="flex items-center gap-2.5 no-underline max-lg:min-h-11" href={href} aria-label="Vedit home">
      <img src={`${root}favicon.svg`} alt="" width={24} height={24} />
      <span className="title text-[22px] leading-none normal-case">Vedit</span>
    </a>
  );
}

/** Repeatable bar heights (0 to 1), so a drawn waveform is the same on every render. */
export function waveform(n: number, seed: number): number[] {
  let s = seed;
  return Array.from({ length: n }, (_, i) => {
    s = (s * 9301 + 49297) % 233280;
    return Math.max(0.12, Math.min(1, (s / 233280) * 0.7 * (0.55 + 0.45 * Math.sin(i / 7 + seed)) + 0.18));
  });
}
