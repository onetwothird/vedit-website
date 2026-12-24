import { useEffect, useState, type CSSProperties, type RefObject, type VideoHTMLAttributes } from "react";
import type { CaptionStyle } from "../data";

/* All footage is from Pexels, with its sound removed: see public/media/CREDITS.md. */
const WIDE = 16 / 9;

/** Where to place a wide video inside a box of aspect `box` so the point (cx, cy) sits as near the middle as the
    edges allow, magnified by `zoom`. Percentages of the box. */
export function crop(box: number, cx: number, cy: number, zoom: number) {
  const w = (box < WIDE ? (100 * WIDE) / box : 100) * zoom;
  const h = (box < WIDE ? 100 : (100 * box) / WIDE) * zoom;
  const clamp = (v: number, lo: number) => Math.min(0, Math.max(lo, v));
  return { width: `${w}%`, height: `${h}%`, left: `${clamp(50 - cx * w, 100 - w)}%`, top: `${clamp(50 - cy * h, 100 - h)}%` };
}

/** A silent, looping video from public/media. Its still image shows until it plays. */
export function Clip({ name, ...p }: { name: string } & VideoHTMLAttributes<HTMLVideoElement>) {
  return <video src={`media/${name}.mp4`} poster={`media/${name}.webp`} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} {...p} />;
}

/** Plays the videos inside `root` only while they are on screen, the tab is visible and motion is allowed.
    Returns whether they are playing. */
export function usePlayback(root: RefObject<HTMLElement | null>) {
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const sync = () => {
      const play = visible && !still.matches && document.visibilityState === "visible";
      setPlaying(play);
      el.querySelectorAll("video").forEach((v) => { if (play) v.play().catch(() => undefined); else v.pause(); });
    };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); });
    io.observe(el);
    still.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => { io.disconnect(); still.removeEventListener("change", sync); document.removeEventListener("visibilitychange", sync); };
  }, [root]);
  return playing;
}

const WORD_MS = 380;
const GROUP = 3;

/** A caption as the export draws it: up to three words at a time, with the word being said lit. Sized from the
    container it sits in (`@container-size`). It moves by itself while `playing`, unless `word` says where it is. */
export function Caption({ words, style = "Pop", playing = false, word }: { words: string[]; style?: CaptionStyle; playing?: boolean; word?: number }) {
  const [own, setAt] = useState(1);
  const at = word ?? own;
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setAt((n) => (n + 1) % words.length), WORD_MS);
    return () => clearInterval(id);
  }, [playing, words.length]);

  if (style === "Clean") return <span className="text-[length:5cqmin] leading-[1.25] font-semibold text-white [text-shadow:0_0_4px_#000,0_0_2px_#000]">{words.join(" ")}</span>;
  const first = Math.floor(at / GROUP) * GROUP;
  const shown = words.slice(first, first + GROUP).map((w, i) => {
    const on = first + i === at;
    const fill: CSSProperties = style === "Karaoke"
      ? { color: "transparent", WebkitTextStroke: 0, backgroundClip: "text", WebkitBackgroundClip: "text", backgroundImage: "linear-gradient(90deg, #ffd60a 50%, #fff 50%)", backgroundSize: "200% 100%", backgroundPosition: first + i <= at ? "0 0" : "100% 0", transition: on ? `background-position ${WORD_MS}ms linear` : "none" }
      : { color: on ? "#ffd60a" : "#fff", fontSize: on && style === "Pop" ? "1.08em" : undefined };
    return <span key={first + i} className="mx-[.13em] inline-block" style={fill}>{w}</span>;
  });
  return (
    <span
      className="inline-block font-caption text-[length:8.4cqmin] leading-[1.12] font-extrabold uppercase"
      style={style === "Box" ? { background: "#000000a8", padding: ".12em .2em", borderRadius: ".12em" }
        : style === "Karaoke" ? { filter: "drop-shadow(0 0 1px #000) drop-shadow(0 .04em .06em #000)" }
          : { WebkitTextStroke: ".16em #000", paintOrder: "stroke fill" }}
    >{shown}</span>
  );
}
