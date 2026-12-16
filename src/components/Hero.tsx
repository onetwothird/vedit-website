import type { CSSProperties } from "react";
import { REPO } from "../data";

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

function Lane({ kind }: { kind: "text" | "broll" | "cap" | "video" | "music" }) {
  return (
    <div className="lane-row">
      {SEQ.map((b, i) => {
        if (b.kind === "gap") {
          const s = { ["--w" as string]: `${b.px}px`, ["--d" as string]: `${b.delay}s` } as CSSProperties;
          return <div key={i} className={`blk gap${kind === "video" ? "" : " quiet"}`} style={s} />;
        }
        const width = { width: `${b.w}%` };
        if (kind === "video") return <div key={i} className="blk v" style={width}>{Array.from({ length: b.bars }, (_, k) => <i key={k} style={{ height: `${h(i * 40 + k)}%` }} />)}</div>;
        if (kind === "cap") return <div key={i} className="blk c" style={width}>{b.words.map((w, k) => <span key={k} className={`cap${k === 0 && i === 2 ? " hi" : ""}`}>{w}</span>)}</div>;
        if (kind === "broll") return <div key={i} className="blk c" style={width}>{b.broll ? <div className="broll">{b.broll}</div> : null}</div>;
        if (kind === "music") return <div key={i} className="blk c" style={width}><div className="music" /></div>;
        return <div key={i} className="blk c" style={width} />;
      })}
    </div>
  );
}

export function Hero() {
  const r = (i: number): { className: string; style: CSSProperties } => ({ className: "rise", style: { ["--i" as string]: i } as CSSProperties });
  return (
    <section className="night hero" id="intro" aria-labelledby="h-hero">
      <div className="wrap">
        <div className="meta rise" style={{ ["--i" as string]: 0 } as CSSProperties}>
          <span className="pill">Open source</span><span className="pill">MIT</span><span className="pill">v0.3.0</span>
        </div>
        <h1 id="h-hero" {...r(1)}>Raw footage in.<br />Finished video out.</h1>
        <div className="hero-sub">
          <p {...r(2)}><b>Vedit</b> cuts the pauses and “um”s, finds the clips worth posting, adds word-by-word captions and exports for Reels, TikTok, Shorts and YouTube. It runs on your own computer.</p>
          <div className="cta rise" style={{ ["--i" as string]: 3 } as CSSProperties}>
            <a className="btn" href="#install">Install Vedit</a>
            <a className="btn ghost" href={REPO} target="_blank" rel="noopener noreferrer">View on GitHub ↗</a>
          </div>
        </div>

        <div className="tl rise" style={{ ["--i" as string]: 4 } as CSSProperties} role="img" aria-label="Animated timeline: red pauses collapse and the clips close up behind them">
          <div className="tl-head"><span>podcast-ep12.mp4 · timeline</span><span className="saved">pauses cut · saved <b>2.4s</b></span></div>
          <div className="tl-body">
            <div className="tl-grid">
              <div className="names"><span className="rl" /><span>Text</span><span>B-roll</span><span>Captions</span><span>Video</span><span>Music</span></div>
              <div className="lanes">
                <div className="ticks">{["0:00", "0:03", "0:06", "0:09", "0:12"].map((t) => <span key={t}>{t}</span>)}</div>
                <Lane kind="text" /><Lane kind="broll" /><Lane kind="cap" /><Lane kind="video" /><Lane kind="music" />
                <div className="playhead" />
              </div>
            </div>
          </div>
          <div className="tl-foot"><span>Pauses collapse. Fillers go. Nothing is cut mid-word.</span><span className="hide-sm">the real editor’s timeline, in miniature</span></div>
        </div>
      </div>
    </section>
  );
}
