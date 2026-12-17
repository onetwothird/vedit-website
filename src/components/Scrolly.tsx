import type { ComponentProps, ReactNode } from "react";
import { cx } from "./ui";

/**
 * Scrollytelling layout: a card pinned beside (desktop) or above (mobile) a column of steps.
 * Pair with useActiveStep, which says which step is being read.
 */
export function Scrolly({ pinned, children }: { pinned: ReactNode; children: ReactNode }) {
  return (
    <div data-scrolly className="mt-14 grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:items-start lg:gap-18 *:min-w-0">
      <div data-pinned className="sticky top-[3.55rem] z-2 self-start max-lg:bg-[color-mix(in_srgb,var(--sec-bg)_92%,transparent)] max-lg:pt-[.6rem] max-lg:pb-[.4rem] max-lg:backdrop-blur-[10px] lg:top-[4.8rem] lg:flex lg:h-[calc(100svh-4.8rem)] lg:flex-col lg:justify-center-safe short-phone:static short-phone:bg-transparent short-phone:backdrop-blur-none">
        {pinned}
      </div>
      <div>
        {children}
        {/* scroll room after the last step, so it stays beside the card for a moment before the section ends */}
        <div aria-hidden="true" className="h-[34vh] max-lg:hidden" />
      </div>
    </div>
  );
}

/** Progress ticks under the pinned card. */
export function Progress({ count, active, lit = "upTo" }: { count: number; active: number; lit?: "upTo" | "only" }) {
  return (
    <div className="mt-4 flex justify-center gap-[.4rem] max-lg:mt-2" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <i key={i} className={cx("h-1 max-w-14 flex-1 rounded-xs transition-colors duration-300", (lit === "only" ? i === active : i <= active) ? "bg-cut" : "bg-g300")} />
      ))}
    </div>
  );
}

/** One step of the story. It is only visible while `on`. */
export function Step({ on, compact, className, ...p }: ComponentProps<"article"> & { on: boolean; compact?: boolean }) {
  return (
    <article
      className={cx(
        "sstep group/step relative flex flex-col items-center justify-center gap-[.9rem] text-center",
        // phones: plain stacked steps. Desktop: every step is pinned in the same box as the card (same top, same height),
        // so its text is always centered beside the card. The negative margin makes each step take `scroll` of scroll distance.
        compact ? "min-h-[40vh] lg:min-h-0 lg:mb-[calc(40vh-(100svh-4.8rem))]" : "min-h-[56vh] max-lg:min-h-[48vh] lg:min-h-0 lg:mb-[calc(56vh-(100svh-4.8rem))]",
        "lg:sticky lg:top-[4.8rem] lg:h-[calc(100svh-4.8rem)] lg:not-[.on]:pointer-events-none lg:[&:nth-last-child(2)]:mb-0",
        on && "on",
        className,
      )}
      {...p}
    />
  );
}

export function StepTitle({ mono, className, ...p }: ComponentProps<"h3"> & { mono?: boolean }) {
  return (
    <h3
      data-wipe
      className={cx(mono ? "font-mono text-[clamp(1.6rem,2.6vw,2.1rem)] leading-[1.1] font-semibold tracking-[-.03em]" : "font-display text-[clamp(2rem,3.4vw,2.8rem)] leading-none font-extrabold tracking-[-.04em]", className)}
      {...p}
    />
  );
}

export function StepNumber(p: ComponentProps<"span">) {
  return <span data-pop className="grid size-[2.4rem] place-items-center rounded-full bg-ink font-mono text-[15px] leading-[normal] font-semibold text-ink-inv" {...p} />;
}

/** Large lead sentence of a step. */
export function StepBig(p: ComponentProps<"p">) {
  return <p className="mx-auto max-w-120 text-[1.3rem] leading-[1.35] tracking-[-.015em] text-ink max-lg:max-w-none" {...p} />;
}

export function StepText(p: ComponentProps<"p">) {
  return <p className="mx-auto max-w-120 leading-[1.55] text-g500 max-lg:max-w-none" {...p} />;
}
