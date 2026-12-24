import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { HERO_BEST, HERO_SECONDS, HERO_WORDS, INSTALLER, REPO } from "../data";
import { Caption, Clip, crop, usePlayback } from "./Footage";
import { Btn, GetVedit, Wrap, cx, ext, waveform } from "./ui";

const KEPT = HERO_WORDS.filter((w) => !w.cut);
const LINE = KEPT.map((w) => w.text);
const N = 132;
const BARS = waveform(N, 3);
const pct = (seconds: number) => `${(seconds / HERO_SECONDS) * 100}%`;
/** Each cut runs from its word to the next one. */
const CUTS = HERO_WORDS.flatMap((w, i) => (w.cut ? [[w.at, HERO_WORDS[i + 1]?.at ?? HERO_SECONDS]] : []));

/** A shape cut from the recording, with the speaker (cx, cy) kept in view. */
function Shape({ box, focus, word, className }: { box: number; focus: [number, number, number]; word: number; className?: string }) {
  return (
    <div className={cx("@container-size relative overflow-hidden rounded-control bg-night", className)} style={{ aspectRatio: box }}>
      <Clip name="webinar" preload="auto" className="absolute max-w-none object-cover" style={crop(box, ...focus)} />
      <div className="absolute inset-x-[4%] bottom-[13%] text-center"><Caption words={LINE} word={word} /></div>
    </div>
  );
}

/** Moves a video to `t`. One still looking for an earlier spot finishes that first, then goes to the latest: asking
    again on every move of the mouse would freeze the picture. */
function seek(v: HTMLVideoElement, t: number) {
  v.dataset.to = String(t);
  if (v.seeking || !v.readyState) return;
  v.currentTime = t;
  v.onseeked = () => { const to = Number(v.dataset.to); if (Math.abs(v.currentTime - to) > 0.05) v.currentTime = to; };
}

/** One recording, the shapes made from it, and the timeline between them. The playhead follows the video, and the
    captions follow the playhead. A mouse over the timeline takes the playhead and moves the video with it. */
function Edit() {
  const root = useRef<HTMLDivElement>(null);
  const head = useRef<HTMLSpanElement>(null);
  const playing = usePlayback(root);
  const track = useRef<HTMLDivElement>(null);
  const [word, setWord] = useState(1);
  const [held, setHeld] = useState(false);

  const show = (t: number) => {
    if (head.current) head.current.style.left = pct(t);
    setWord(Math.max(0, KEPT.filter((w) => w.at <= t).length - 1));
  };

  function scrub(e: PointerEvent) {
    const box = track.current?.getBoundingClientRect();
    if (!box || e.pointerType !== "mouse") return;
    const t = Math.min(0.999, Math.max(0, (e.clientX - box.left) / box.width)) * HERO_SECONDS;
    if (!held) setHeld(true);
    show(t);
    root.current?.querySelectorAll("video").forEach((v) => { v.pause(); seek(v, t); });
  }
  function release() {
    if (!held) return;
    setHeld(false);
    root.current?.querySelectorAll("video").forEach((v) => { v.onseeked = null; if (playing) v.play().catch(() => undefined); });
  }

  useEffect(() => {
    const videos = root.current?.querySelectorAll("video");
    if (!playing || held || !videos?.length) return;
    const [main, ...rest] = videos;
    let frame = 0;
    const tick = () => {
      const t = main.currentTime % HERO_SECONDS;
      show(t);
      rest.forEach((v) => { if (v.readyState > 1 && Math.abs(v.currentTime - main.currentTime) > 0.25) v.currentTime = main.currentTime; });
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, held]);

  return (
    <div ref={root} className="edit" role="img" aria-label="An edit in progress. A wide recording of a speaker on stage, next to the vertical, square and wide clips made from it, each with word-by-word captions. Under them is the timeline: the “um”s are marked to be cut and the best moment is lit in yellow.">
      <div className="grid gap-3 sm:grid-cols-[1.7778fr_.5625fr_.62fr] lg:gap-4">
        <div className="relative overflow-hidden rounded-control bg-night max-sm:aspect-video"><Clip name="webinar" preload="auto" className="absolute inset-0 size-full object-cover" /></div>
        <Shape box={9 / 16} focus={[0.45, 0.4, 1.12]} word={word} className="max-sm:hidden" />
        <div className="flex gap-3 sm:flex-col sm:justify-between lg:gap-4">
          <Shape box={9 / 16} focus={[0.45, 0.4, 1.12]} word={word} className="w-[45.8%] shrink-0 self-start sm:hidden" />
          <div className="flex flex-1 flex-col justify-between gap-3 sm:contents">
            <Shape box={1} focus={[0.45, 0.34, 1.5]} word={word} />
            <Shape box={16 / 9} focus={[0.5, 0.4, 1.15]} word={word} />
          </div>
        </div>
      </div>
      <div className="scrub relative mt-3 rounded-control bg-chip px-3 lg:mt-4" onPointerMove={scrub} onPointerLeave={release}>
        <div ref={track} className="relative pt-3 pb-3">
          <div className="relative h-7 text-[15px] max-lg:hidden">
            {HERO_WORDS.map((w) => <span key={w.at} className={cx("absolute", w.cut && "text-cut line-through decoration-2")} style={{ left: pct(w.at) }}>{w.text}</span>)}
          </div>
          <div className="relative h-14">
            {CUTS.map(([from, to]) => <span key={from} className="hatch absolute inset-y-0 rounded-chip" style={{ left: pct(from), width: pct(to - from) }} />)}
            <div className="bars h-full">
              {BARS.map((v, i) => {
                const t = ((i + 0.5) / N) * HERO_SECONDS;
                const on = t >= HERO_BEST[0] && t <= HERO_BEST[1];
                return <i key={i} className={on ? "on" : undefined} style={{ height: `${on ? 46 + v * 54 : 14 + v * 60}%`, "--n": i } as CSSProperties} />;
              })}
            </div>
          </div>
          <span ref={head} className="absolute inset-y-0 w-[2px] -translate-x-1/2 bg-ink before:absolute before:-top-px before:left-1/2 before:size-2.5 before:-translate-x-1/2 before:rounded-[3px] before:bg-ink" style={{ left: pct(2.1) }} />
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="pt-9 pb-14 lg:pt-12 lg:pb-20" aria-labelledby="h-hero">
      <Wrap>
        <div className="mb-8 grid gap-x-12 gap-y-6 lg:mb-9 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <h1 id="h-hero" className="rise title text-[clamp(2.5rem,6.2vw,4.75rem)] leading-[.98]">Raw footage in. <br />Finished video out.</h1>
            <p className="rise mt-5 max-w-[60ch] text-[18px] leading-[1.55] text-body" style={{ "--i": 1 } as CSSProperties}>Vedit cuts the pauses and “um”s, finds the moments worth posting, adds word-by-word captions and exports for Reels, TikTok, Shorts and YouTube.</p>
          </div>
          <div className="rise" style={{ "--i": 2 } as CSSProperties}>
            <div className="flex flex-wrap gap-3"><GetVedit /><Btn ghost href={REPO} {...ext}>View on GitHub</Btn></div>
            <p className="mt-3 text-[14px] text-muted">Free and open source. Windows installer, {INSTALLER.size}.</p>
          </div>
        </div>
        <Edit />
      </Wrap>
    </section>
  );
}
