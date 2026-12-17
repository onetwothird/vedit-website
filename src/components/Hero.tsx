import type { CSSProperties } from "react";
import { REPO } from "../data";
import { Btn, Pill, Wrap, cx } from "./ui";

/* One shared sequence drives every lane, so when a pause collapses the captions, b-roll and music close up with it. */
type Block = { kind: "speech"; w: number; bars: number; words: string[]; broll?: string } | { kind: "gap"; px: number; delay: number };
const SEQ: Block[] = [
  { kind: "speech", w: 19, bars: 24, words: ["Nobody", "tells you"] },
  { kind: "gap", px: 46, delay: 0 },
  { kind: "speech", w: 23, bars: 30, words: ["this when", "you start."], broll: "b-roll · first-gig.mp4" },
  { kind: "gap", px: 34, delay: 0.25 },
  { kind: "speech", w: 17, bars: 22, words: ["The first year", "is brutal."] },
  { kind: "gap", px: 52, delay: 0.5 },
  { kind: "speech", w: 21, bars: 26, words: ["I lost ₱500", "and almost quit."] },
];
const h = (seed: number) => 22 + ((Math.sin(seed * 12.9898) * 43758.5453) % 1 + 1) % 1 * 70;

const laneRow = "flex h-[2.9rem] items-center overflow-hidden";
const blk = "flex h-[2.3rem] flex-none items-center overflow-hidden rounded-md";

function Lane({ kind }: { kind: "text" | "broll" | "cap" | "video" | "music" }) {
  return (
    <div className={laneRow}>
      {SEQ.map((b, i) => {
        if (b.kind === "gap") {
          const vars = { ["--w" as string]: `${b.px}px`, ["--d" as string]: `${b.delay}s` } as CSSProperties;
          return (
            <div
              key={i}
              style={vars}
              className={cx(
                blk, "w-(--w) border border-dashed [animation-delay:var(--d,0s)]",
                kind === "video"
                  ? "animate-[collapse_8s_var(--ease)_infinite] border-cut bg-[repeating-linear-gradient(135deg,rgba(229,69,61,.38)_0_4px,rgba(229,69,61,.12)_4px_8px)]"
                  : "animate-[collapse-quiet_8s_var(--ease)_infinite] border-transparent bg-transparent",
              )}
            />
          );
        }
        const width = { width: `${b.w}%` };
        if (kind === "video") {
          return (
            <div key={i} className={cx(blk, "gap-[2px] bg-[#1f1f24] px-[3px]")} style={width}>
              {Array.from({ length: b.bars }, (_, k) => <i key={k} className="max-w-[3px] min-w-[2px] flex-1 rounded-[1px] bg-[#c9c9d0] opacity-85" style={{ height: `${h(i * 40 + k)}%` }} />)}
            </div>
          );
        }
        if (kind === "cap") {
          return (
            <div key={i} className={cx(blk, "gap-1")} style={width}>
              {b.words.map((w, k) => (
                <span key={k} className={cx("flex-none rounded-md px-[.55rem] py-[.35rem] font-sans text-[10.5px] leading-[normal] font-semibold tracking-[.03em] whitespace-nowrap uppercase", k === 0 && i === 2 ? "bg-yellow text-[#111]" : "bg-[#2a2a31]")}>{w}</span>
              ))}
            </div>
          );
        }
        return (
          <div key={i} className={cx(blk, "gap-1")} style={width}>
            {kind === "broll" && b.broll && <div className="flex h-full w-full items-center overflow-hidden rounded-md border border-[#44444d] bg-[linear-gradient(90deg,#2c2c33,#3a3a42)] px-[.6rem] font-mono text-[10.5px] leading-[normal] whitespace-nowrap text-night-mute">{b.broll}</div>}
            {kind === "music" && <div className="h-0.5 w-full rounded-[2px] bg-[#4a4a53]" />}
          </div>
        );
      })}
    </div>
  );
}

/** Entrance order for the first screen: each part starts a beat after the previous one. */
const at = (i: number): { style: CSSProperties } => ({ style: { ["--i" as string]: i } as CSSProperties });
const nameCell = "flex h-[2.9rem] items-center font-mono text-[11px] leading-[normal] text-night-mute";

export function Hero() {
  return (
    <section
      className="night relative overflow-hidden bg-night pt-20 text-night-ink before:pointer-events-none before:absolute before:inset-0 before:bg-[radial-gradient(circle,rgba(255,255,255,.13)_1px,transparent_1.4px)] before:bg-[length:14px_14px] before:[mask-image:radial-gradient(ellipse_70%_70%_at_80%_0%,#000,transparent_75%)] before:content-['']"
      id="intro"
      aria-labelledby="h-hero"
    >
      <Wrap className="relative">
        <div {...at(0)} className="rise mb-[1.8rem] flex flex-wrap gap-[.6rem]">
          <Pill tone="night">Open source</Pill><Pill tone="night">MIT</Pill><Pill tone="night">v0.3.0</Pill>
        </div>
        <h1
          id="h-hero"
          {...at(1)}
          className="rise hero-drift font-display text-[clamp(2.8rem,8vw,6.8rem)] leading-[.96] font-extrabold tracking-[-.035em] [font-stretch:92%] [word-spacing:.05em] max-[360px]:text-[2.5rem] min-[1700px]:text-[7.6rem]"
        >Raw footage in.<br />Finished video out.</h1>
        <div className="hero-drift mt-[2.2rem] grid items-end gap-8 lg:grid-cols-[1.1fr_1fr]">
          <p {...at(2)} className="rise max-w-[34rem] text-[1.25rem] leading-[1.45] text-night-mute"><b className="font-medium text-night-ink">Vedit</b> cuts the pauses and “um”s, finds the clips worth posting, adds word-by-word captions and exports for Reels, TikTok, Shorts and YouTube. It runs on your own computer.</p>
          <div {...at(3)} className="rise flex flex-wrap gap-[.7rem] lg:justify-end">
            <Btn tone="night" href="#install">Install Vedit</Btn>
            <Btn tone="night" ghost href={REPO} target="_blank" rel="noopener noreferrer">View on GitHub ↗</Btn>
          </div>
        </div>

        <div {...at(4)} className="rise hero-drift-down relative mt-16 overflow-hidden rounded-t-[18px] border border-b-0 border-night-line bg-night2" role="img" aria-label="Animated timeline: red pauses collapse and the clips close up behind them">
          <div className="flex items-center justify-between gap-4 border-b border-night-line px-4 py-[.7rem] font-mono text-[11px] leading-[normal] tracking-[.06em] text-night-mute uppercase">
            <span>podcast-ep12.mp4 · timeline</span>
            <span className="text-night-ink">pauses cut · saved <b className="font-medium text-cut">2.4s</b></span>
          </div>
          <div className="px-4 pt-4 pb-[1.6rem]">
            <div className="grid grid-cols-[3.4rem_1fr] min-[720px]:grid-cols-[5.2rem_1fr]">
              <div className="flex flex-col">
                <span className="h-[1.6rem]" />
                {["Text", "B-roll", "Captions", "Video", "Music"].map((n) => <span key={n} className={nameCell}>{n}</span>)}
              </div>
              <div className="relative min-w-0">
                <div className="flex h-[1.6rem] items-center justify-between font-mono text-[10px] leading-[normal] text-[#8b8b94]">{["0:00", "0:03", "0:06", "0:09", "0:12"].map((t) => <span key={t}>{t}</span>)}</div>
                <Lane kind="text" /><Lane kind="broll" /><Lane kind="cap" /><Lane kind="video" /><Lane kind="music" />
                <div className="absolute inset-y-0 left-0 z-[2] w-[1.5px] animate-[sweep_8s_linear_infinite] bg-cut shadow-[0_0_12px_var(--color-cut)] before:absolute before:-top-0.5 before:-left-1 before:border-[5px] before:border-transparent before:border-t-[7px] before:border-t-cut before:content-['']" />
              </div>
            </div>
          </div>
          <div className="flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-night-line px-4 py-[.8rem] font-mono text-[12px] leading-[normal] text-night-mute">
            <span>Pauses collapse. Fillers go. Nothing is cut mid-word.</span>
            <span className="max-[720px]:hidden">the real editor’s timeline, in miniature</span>
          </div>
        </div>
      </Wrap>
    </section>
  );
}
