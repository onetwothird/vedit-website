import type { ComponentProps, ReactNode } from "react";
import { cx } from "./ui";

/**
 * A panel pinned beside (desktop) or above (phone) a column of steps. Scrolling the steps changes the panel.
 * Pair with useActiveStep, which says which step is being read.
 */
export function Scrolly({ pinned, children }: { pinned: ReactNode; children: ReactNode }) {
  return (
    <div data-scrolly className="grid gap-6 lg:-mt-[12vh] lg:grid-cols-[1.45fr_1fr] lg:items-start lg:gap-14 *:min-w-0">
      <div data-pinned className="sticky top-[3.75rem] z-2 self-start max-lg:bg-panel max-lg:py-3 lg:top-15 lg:flex lg:h-[calc(100svh-3.75rem)] lg:flex-col lg:justify-center-safe short-phone:static">{pinned}</div>
      <div>
        {children}
        {/* room after the last step, so it stays beside the panel for a moment */}
        <div aria-hidden="true" className="h-[28vh] max-lg:hidden" />
      </div>
    </div>
  );
}

/** One step. On desktop every step is pinned in the same box as the panel, so its text sits level with it. */
export function Step({ on, className, ...p }: ComponentProps<"article"> & { on: boolean }) {
  return (
    <article
      className={cx(
        "sstep flex min-h-[38vh] flex-col justify-center gap-3",
        "lg:sticky lg:top-15 lg:mb-[calc(46vh-(100svh-3.75rem))] lg:h-[calc(100svh-3.75rem)] lg:not-[.on]:pointer-events-none lg:[&:nth-last-child(2)]:mb-0",
        on && "on", className,
      )}
      {...p}
    />
  );
}

export const stepTitle = "text-[clamp(1.5rem,2.6vw,2rem)] leading-[1.15] font-semibold tracking-[-.02em]";
export const stepText = "max-w-[46ch] text-[16.5px] leading-[1.6] text-body";
