import { useRef, type ReactNode } from "react";
import { CATEGORIES, REEL_LINE, type Category } from "../data";
import { Caption, Clip, usePlayback } from "./Footage";
import { Band, Head, cx } from "./ui";

/** The little timeline on each kind of video, drawn as the app draws it: yellow bars are the moments Vedit picks. */
function Timeline({ seed, hot, wide }: { seed: number; hot: number[]; wide: boolean }) {
  const k = wide ? 2 : 1; // twice the bars on a tile twice as wide
  return (
    <div className="on-photo absolute inset-x-0 bottom-0 bg-linear-to-t from-black/65 to-transparent px-4 pt-14 pb-4">
      <div className="bars h-9">
        {Array.from({ length: 34 * k }, (_, i) => {
          const r = Math.abs(Math.sin(seed * 12.9898 + i * 78.233) * 43758.5453) % 1;
          const on = hot.some((h) => Math.abs(h * k - i) <= k);
          return <i key={i} className={on ? "on" : undefined} style={{ height: `${on ? 84 + r * 16 : 20 + r * 36}%` }} />;
        })}
      </div>
    </div>
  );
}

const cover = "absolute inset-0 size-full object-cover";

function Photos() {
  return (
    <>
      <img src="media/lagoon.webp" alt="" loading="lazy" className={cx(cover, "drift")} />
      <span className="absolute top-3 right-3 flex gap-2">
        {["jeepney", "postoffice"].map((n) => <img key={n} src={`media/${n}.webp`} alt="" loading="lazy" className="h-14 w-20 rounded-chip border-2 border-white object-cover" />)}
      </span>
      <span className="absolute inset-x-4 bottom-4 text-center text-[17px] leading-[1.3] font-semibold text-white [text-shadow:0_0_5px_#000,0_0_2px_#000]">Seven islands, one small boat.</span>
    </>
  );
}

const QUEUE: [string, string][] = [["clip", "Done"], ["webinar", "Done"], ["tutorial", "Exporting"], ["event", "Waiting"]];
function Queue() {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {QUEUE.map(([n, state]) => (
        <li key={n}>
          <img src={`media/${n}.webp`} alt="" loading="lazy" className={cx("aspect-video w-full rounded-control object-cover", state === "Waiting" && "opacity-50")} />
          <span className="mt-2 flex items-center gap-2 text-[14px] text-body"><i className={cx("size-2.5 rounded-full", state === "Done" ? "bg-ink" : state === "Exporting" ? "bg-keep ring-1 ring-line2" : "bg-line2")} />{state}</span>
        </li>
      ))}
    </ul>
  );
}

function Words({ c }: { c: Category }) {
  return (
    <div className="p-5">
      <h3 className="flex flex-wrap items-center gap-2.5 text-[18px] leading-[1.3] font-semibold tracking-[-.01em]">
        {c.title}{c.isNew && <span className="rounded-full bg-keep px-2 py-0.5 text-[12px] leading-[1.4] font-semibold">New</span>}
      </h3>
      <p className="mt-1.5 max-w-[56ch] text-[15.5px] leading-[1.55] text-body">{c.text}</p>
    </div>
  );
}

function Tile({ c }: { c: Category }) {
  const root = useRef<HTMLLIElement>(null);
  const playing = usePlayback(root);
  let media: ReactNode = <Photos />;
  if (c.video) media = <><Clip name={c.video} className={cover} style={{ objectPosition: c.at }} />{c.hot.length > 0 && <Timeline seed={c.seed} hot={c.hot} wide={c.size === "wide"} />}</>;
  return (
    <li ref={root} className={cx("flex flex-col overflow-hidden rounded-card bg-panel", c.size === "wide" && "lg:col-span-2", c.size === "tall" && "lg:row-span-2")}>
      <div className={cx("@container-size relative flex-1 overflow-hidden bg-night", c.size === "tall" ? "min-h-[26rem]" : "min-h-[14.5rem]")} aria-hidden="true">
        {media}
        {c.size === "tall" && <div className="absolute inset-x-4 bottom-[14%] text-center"><Caption words={REEL_LINE} playing={playing} /></div>}
      </div>
      <Words c={c} />
    </li>
  );
}

export function Make() {
  const batch = CATEGORIES[CATEGORIES.length - 1];
  return (
    <Band tone="soft" id="make" aria-labelledby="h-make">
        <Head id="h-make" lead="Pick one of nine starting points and Vedit sets itself up for it. Not sure? Choose a video and it suggests one.">What are you making?</Head>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
          {CATEGORIES.slice(0, -1).map((c) => <Tile key={c.title} c={c} />)}
          <li className="grid items-center gap-x-6 rounded-card bg-panel p-5 max-lg:p-0 sm:col-span-2 lg:col-span-3 lg:grid-cols-[1fr_1.9fr]">
            <div className="lg:-m-5"><Words c={batch} /></div>
            <div className="max-lg:px-5 max-lg:pb-5" aria-hidden="true"><Queue /></div>
          </li>
        </ul>
    </Band>
  );
}
