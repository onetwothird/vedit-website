import { useId, useRef, useState } from "react";
import { EFFECTS, FRAMES, LOOKS, TOOLS, TOOLS_COMING, type Look } from "../data";
import { Clip, crop, usePlayback } from "./Footage";
import { Band, cx, Head, Seg } from "./ui";

const TALL = 9 / 16;
const WHOLE = { left: 0, width: "100%", top: `${50 - (50 * TALL * 9) / 16}%`, height: `${(100 * TALL * 9) / 16}%` }; // a wide picture across a tall frame
const NO_FILTER = "None";

/** A filter as the app previews it and the export draws it. */
function LookFilter({ id, look }: { id: string; look: Look }) {
  const channel = (i: number) => ({ type: "gamma" as const, amplitude: look.gain[i], exponent: look.power[i], offset: look.lift[i] });
  return (
    <svg className="absolute size-0" aria-hidden="true">
      <filter id={id} colorInterpolationFilters="sRGB">
        <feColorMatrix type="matrix" values={[...look.m.map((r) => [...r, 0, 0].join(" ")), "0 0 0 1 0"].join(" ")} />
        <feComponentTransfer><feFuncR {...channel(0)} /><feFuncG {...channel(1)} /><feFuncB {...channel(2)} /></feComponentTransfer>
      </filter>
    </svg>
  );
}

const ONLY = ["1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0", "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0", "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"];
/** Red shifted one way and blue the other. */
function SplitFilter({ id }: { id: string }) {
  return (
    <svg className="absolute size-0" aria-hidden="true">
      <filter id={id} colorInterpolationFilters="sRGB">
        <feColorMatrix in="SourceGraphic" type="matrix" values={ONLY[0]} /><feOffset dx={-4} result="r" />
        <feColorMatrix in="SourceGraphic" type="matrix" values={ONLY[1]} result="g" />
        <feColorMatrix in="SourceGraphic" type="matrix" values={ONLY[2]} /><feOffset dx={4} result="b" />
        <feBlend in="r" in2="g" mode="screen" result="rg" /><feBlend in="rg" in2="b" mode="screen" />
      </filter>
    </svg>
  );
}

/** Game footage in a vertical frame: keep the whole screen or crop it, then give it a filter and an effect. */
export function Tools() {
  const [frame, setFrame] = useState<(typeof FRAMES)[number]>("Whole game");
  const [filter, setFilter] = useState("Punchy");
  const [effect, setEffect] = useState<(typeof EFFECTS)[number]>("None");
  const root = useRef<HTMLDivElement>(null);
  const playing = usePlayback(root);
  const id = `look${useId().replace(/[^a-z0-9]/gi, "")}`;
  const look = LOOKS.find((l) => l.name === filter);
  const whole = frame === "Whole game";
  return (
    <Band tone="soft" id="tools" aria-labelledby="h-tools">
      <Head
        id="h-tools"
        lead={<>A wide recording fits a vertical video with nothing cut off, so the map and the score stay in view. Then make it yours.{TOOLS_COMING && <> <strong className="font-semibold text-ink">Coming in the next version of Vedit.</strong></>}</>}
      >Gameplay, whole and still yours to edit</Head>
      <div className="grid gap-8 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
        <div ref={root} className="mx-auto w-[min(100%,20rem)]">
          {look && <LookFilter id={id} look={look} />}
          <SplitFilter id={`${id}s`} />
          <div className="relative aspect-9/16 overflow-hidden rounded-card bg-night" style={look && { filter: `url(#${id})` }}>
            <div
              className={cx("absolute inset-0", playing && effect === "Zoom punch" && "fx-zoom-punch", playing && effect === "Shake" && "fx-shake")}
              style={effect === "Color split" ? { filter: `url(#${id}s)` } : undefined}
            >
              <Clip name="game" className="absolute max-w-none scale-110 object-cover opacity-90 blur-[14px]" style={crop(TALL, 0.5, 0.5, 1)} />
              <Clip name="game" className="absolute max-w-none object-cover" style={whole ? WHOLE : crop(TALL, 0.5, 0.5, 1)} />
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-7 self-center [&_legend+div]:bg-panel [&_input:checked+span]:bg-ink [&_input:checked+span]:text-ink-inv">
          <Seg label="Frame" value={frame} options={FRAMES} onChange={(v) => setFrame(v)} />
          <Seg label="Filter" value={filter} options={[NO_FILTER, ...LOOKS.map((l) => l.name)]} onChange={setFilter} />
          <Seg label="Effect" value={effect} options={EFFECTS} onChange={(v) => setEffect(v)} />
          <dl className="mt-2">
            {TOOLS.map(([what, how]) => (
              <div key={what} className="flex flex-wrap items-baseline justify-between gap-x-6 border-t border-line2 py-3">
                <dt className="font-semibold">{what}</dt>
                <dd className="text-[15.5px] text-body">{how}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Band>
  );
}
