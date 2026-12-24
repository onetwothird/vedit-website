import { useState, type ReactNode } from "react";
import { COMMANDS, PRESETS, SPEED, STAGES, type PresetInfo } from "../data";
import { Head, Band, cx } from "./ui";

/** A list to choose from, with the answer beside it. Arrow keys move through it. */
function Picker({ label, items, at, onPick, mono, children }: { label: string; items: { key: string; note?: string }[]; at: number; onPick(i: number): void; mono?: boolean; children: ReactNode }) {
  return (
    <div className="grid gap-4 *:min-w-0 lg:grid-cols-[minmax(0,1fr)_1.45fr] lg:gap-6">
      <fieldset className="min-w-0 max-lg:-mx-1 max-lg:overflow-x-auto max-lg:px-1 max-lg:py-1">
        <legend className="sr-only">{label}</legend>
        <div className="flex gap-1 lg:flex-col">
          {items.map((it, i) => (
            <label key={it.key} className="relative cursor-pointer">
              <input type="radio" name={label} checked={i === at} onChange={() => onPick(i)} className="peer absolute inset-0 cursor-pointer opacity-0" />
              <span className="flex items-baseline justify-between gap-4 rounded-control border border-transparent px-3.5 py-2.5 whitespace-nowrap text-muted transition-colors duration-150 peer-checked:bg-chip peer-checked:text-ink peer-hover:text-ink peer-focus-visible:outline-2 peer-focus-visible:outline-ink max-lg:border-line in-[.on-dark]:text-night-body in-[.on-dark]:peer-checked:bg-night2 in-[.on-dark]:peer-checked:text-white in-[.on-dark]:peer-hover:text-white in-[.on-dark]:peer-focus-visible:outline-white in-[.on-dark]:max-lg:border-white/15">
                <span className={cx("font-medium", mono ? "font-mono text-[14px]" : "text-[16px]")}>{it.key}</span>
                {it.note && <span className="text-[14px] max-lg:hidden">{it.note}</span>}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="self-start rounded-card bg-chip p-6 lg:sticky lg:top-20 lg:p-8 in-[.on-dark]:bg-night2" aria-live="polite">{children}</div>
    </div>
  );
}

function CaptionSample({ kind }: { kind: PresetInfo["captions"] }) {
  if (kind === "none") return <span className="text-[16px] text-muted">None</span>;
  if (kind === "clean") return <span className="rounded-chip bg-night px-3 py-2 text-[14.5px] font-semibold text-white">Nobody tells you this</span>;
  return (
    <span className="rounded-chip bg-night px-3 py-2 font-caption text-[15px] font-extrabold text-white uppercase">
      <span className={cx(kind === "box" && "bg-white/20 px-1")}>Nobody <span className="text-keep">tells</span> you</span>
    </span>
  );
}

function Fact({ name, children }: { name: string; children: ReactNode }) {
  return <div><dt className="mb-3 text-[14px] text-muted">{name}</dt><dd className="flex h-[92px] items-center">{children}</dd></div>;
}

export function Presets() {
  const [at, setAt] = useState(0);
  const p = PRESETS[at];
  const [w, h] = p.shape === "source" ? [16, 9] : p.shape.split(":").map(Number);
  const k = 92 / Math.max(w, h);
  return (
    <Band id="presets" aria-labelledby="h-presets">
        <Head id="h-presets" lead="One word sets the shape, the pacing, the captions and the loudness for the place you post.">A preset for every platform</Head>
        <Picker label="Preset" items={PRESETS.map((x) => ({ key: x.name, note: x.use }))} at={at} onPick={setAt}>
          <h3 className="title text-[clamp(1.8rem,3.6vw,2.6rem)] leading-none">{p.name}</h3>
          <p className="mt-4 text-[16.5px] leading-[1.6] text-body"><span className="text-ink">{p.use}.</span> {p.text}</p>
          <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-7 border-t border-line pt-6">
            <Fact name="Shape">
              <span className="grid place-items-center rounded-chip border-[1.5px] border-ink text-[13.5px] transition-[width,height] duration-500 ease-expo" style={{ width: w * k, height: h * k }}>{p.shape === "source" ? "yours" : p.shape}</span>
            </Fact>
            <Fact name="Longest pause kept">
              <span className="w-full">
                <span className="block text-[1.7rem] leading-none font-semibold tracking-[-.02em]">{p.pause} s</span>
                <span className="mt-3 block h-1.5 overflow-hidden rounded-full bg-line2"><i className="block h-full rounded-full bg-ink transition-[width] duration-500 ease-expo" style={{ width: `${p.pause * 100}%` }} /></span>
              </span>
            </Fact>
            <Fact name="Captions"><CaptionSample kind={p.captions} /></Fact>
            <Fact name="Loudness"><span className="text-[1.7rem] leading-none font-semibold tracking-[-.02em]">{p.loud} <span className="text-[15px] font-medium tracking-normal text-muted">LUFS</span></span></Fact>
          </dl>
          <code className="mt-6 block overflow-x-auto rounded-control bg-panel px-4 py-3 text-[14px] whitespace-nowrap">vedit auto raw.mp4 --preset {p.name}</code>
        </Picker>
    </Band>
  );
}

export function Commands() {
  const [at, setAt] = useState(0);
  const c = COMMANDS[at];
  return (
    <Band tone="night" id="commands" aria-labelledby="h-commands">
        <Head id="h-commands" lead="For scripts, servers and people who like a terminal. Each command runs one part of the same job.">The command line, explained</Head>
        <Picker label="Command" mono items={COMMANDS.map((x) => ({ key: x.cmd }))} at={at} onPick={setAt}>
          <h3 className="font-mono text-[clamp(1.1rem,2.2vw,1.4rem)] leading-[1.3] font-medium break-words">{c.cmd}</h3>
          <p className="mt-3 min-h-[3.2em] text-[16.5px] leading-[1.6] text-night-body">{c.text}</p>
          <ol className="mt-6 border-t border-white/15 pt-3">
            {STAGES.map((s, i) => {
              const on = c.stages.includes(i);
              return (
                <li key={s.name} className={cx("grid grid-cols-[1.1rem_8rem_1fr] items-baseline gap-x-3 py-2 text-[15px] transition-colors duration-200 max-sm:grid-cols-[1.1rem_1fr]", on ? "text-white" : "text-night-body/70")}>
                  <i className={cx("size-2.5 rounded-[2px] transition-colors duration-200", on ? "bg-keep" : "bg-white/20")} aria-hidden="true" />
                  <span className="font-medium">{s.name}{on && <span className="sr-only"> (runs)</span>}</span>
                  <span className={cx("max-sm:col-start-2", on ? "text-night-body" : "text-night-body/70")}>{s.text}</span>
                </li>
              );
            })}
          </ol>
        </Picker>
    </Band>
  );
}

/** Bars drawn to scale, so the difference is seen, not read. */
export function Speed() {
  return (
    <Band tone="soft" aria-labelledby="h-speed">
        <Head id="h-speed" lead="The time to write down two minutes of Taglish, the slowest part of an edit. Measured on real footage.">Minutes of waiting, now seconds</Head>
        <dl className="grid gap-5">
          {SPEED.map((s) => (
            <div key={s.label} className="grid gap-x-6 gap-y-1.5 sm:grid-cols-[11rem_1fr] sm:items-center">
              <dt className="text-[15.5px] text-body">{s.label}</dt>
              <dd className="flex items-center gap-4">
                <i className={cx("h-14 rounded-chip", s.now ? "bg-keep" : "bg-line2")} style={{ width: `${(s.seconds / SPEED[0].seconds) * 82}%` }} aria-hidden="true" />
                <span className="text-[1.3rem] leading-none font-semibold tracking-[-.02em] whitespace-nowrap">{s.value}</span>
              </dd>
            </div>
          ))}
        </dl>
    </Band>
  );
}
