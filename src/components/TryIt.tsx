import { useRef, useState } from "react";
import { CHECKS, HERO_LINE, SHAPES, STYLES, type CaptionStyle } from "../data";
import { Caption, Clip, crop, usePlayback } from "./Footage";
import { Head, Band, Seg } from "./ui";

/** A small Vedit: choose a shape and a caption style, and see the same moment change. */
export function TryIt() {
  const [shape, setShape] = useState(SHAPES[0].name);
  const [style, setStyle] = useState<CaptionStyle>("Pop");
  const root = useRef<HTMLDivElement>(null);
  const playing = usePlayback(root);
  const s = SHAPES.find((x) => x.name === shape)!;
  return (
    <Band id="shapes" aria-labelledby="h-shapes">
        <Head id="h-shapes" lead="Vedit crops around the person talking and draws the same captions in the preview and the export. Change them here.">One edit, every platform</Head>
        <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr] lg:gap-12">
          <div ref={root} className="grid h-[clamp(22rem,54vw,34rem)] place-items-center rounded-card bg-chip p-4 lg:p-7">
            <div className="@container-size grid size-full place-items-center">
              <div
                className="@container-size relative overflow-hidden rounded-control bg-night transition-[width,height] duration-500 ease-expo"
                style={{ width: `min(100cqw, ${(100 * s.w) / s.h}cqh)`, height: `min(100cqh, ${(100 * s.h) / s.w}cqw)` }}
              >
                <Clip name="webinar" className="absolute max-w-none object-cover transition-all duration-500 ease-expo" style={crop(s.w / s.h, ...s.focus)} />
                <div className="absolute inset-x-[5%] bottom-[17%] text-center text-white" aria-hidden="true"><Caption words={HERO_LINE} style={style} playing={playing} /></div>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-7 self-center">
            <Seg label="Shape" value={shape} options={SHAPES.map((x) => x.name)} onChange={setShape} />
            <Seg<CaptionStyle> label="Captions" value={style} options={STYLES} onChange={(v) => setStyle(v)} />
            <p className="text-[15.5px] leading-[1.6] text-body" aria-live="polite">{shape} is for {s.use}. In the app you can also type your own shape, choose from ten caption fonts and change the size and colors.</p>
          </div>
        </div>
        <dl className="mt-10 grid gap-x-12 sm:grid-cols-2">
          {CHECKS.map(([what, how]) => (
            <div key={what} className="flex flex-wrap items-baseline justify-between gap-x-6 border-t border-line py-3.5">
              <dt className="font-semibold">{what}</dt>
              <dd className="text-[15.5px] text-body">{how}</dd>
            </div>
          ))}
        </dl>
    </Band>
  );
}
