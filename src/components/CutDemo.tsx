import { useEffect, useState } from "react";
import { CUT_STEPS, TRANSCRIPT } from "../data";
import { useActiveStep } from "../hooks/useActiveStep";
import { Scrolly, Step, stepText, stepTitle } from "./Steps";
import { Head, Band, cx, waveform } from "./ui";

const PIECES = TRANSCRIPT.flatMap((l, li) => l.words.map((w, wi) => ({ ...w, key: `${li}-${wi}` })));
const TOTAL = PIECES.reduce((s, p) => s + p.dur, 0);
const AUTO = PIECES.filter((p) => p.auto).map((p) => p.key);
const sec = (n: number) => `${n.toFixed(1)}s`;

/** The transcript and its timeline. Each step sets where they start; clicks then edit them freely. */
function Transcript({ stage }: { stage: number }) {
  const [cut, setCut] = useState<Set<string>>(new Set());
  useEffect(() => { setCut(new Set(stage >= 2 ? AUTO : [])); }, [stage]);
  const toggle = (k: string) => setCut((s) => { const n = new Set(s); if (!n.delete(k)) n.add(k); return n; });
  const saved = PIECES.reduce((s, p) => s + (cut.has(p.key) ? p.dur : 0), 0);
  const words = PIECES.filter((p) => p.text && cut.has(p.key)).length;
  const pauses = cut.size - words;
  const count = (n: number, one: string) => `${n} ${one}${n === 1 ? "" : "s"}`;

  return (
    <div className="overflow-hidden rounded-card bg-chip">
      <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-3 text-[14px]">
        <span className="font-medium">podcast.mp4</span>
        <span className="text-muted">{CUT_STEPS[stage].note}</span>
      </div>
      <div className="grid gap-3 px-5 py-5 text-[clamp(1.05rem,1.9vw,1.4rem)] leading-[1.75] max-lg:py-3">
        {TRANSCRIPT.map((l, li) => (
          <div key={li}>
            <span className="block text-[13px] leading-[1.6] text-muted">{l.speaker}</span>
            {l.words.map((w, wi) => {
              const k = `${li}-${wi}`, on = cut.has(k);
              return w.text && (
                <button
                  key={k} type="button" aria-pressed={on} aria-label={on ? `${w.text}, cut. Bring it back` : `${w.text}. Cut it`} onClick={() => toggle(k)}
                  className={cx(
                    "word rounded-chip px-[.18em] hover:bg-panel",
                    on ? "cursor-(--cur-undo) text-muted" : "cursor-(--cur-cut)",
                    stage === 1 && w.auto && !on && "text-cut",
                  )}
                >{w.text}</button>
              );
            })}
          </div>
        ))}
      </div>
      <div className="mx-5 mb-4 h-12 rounded-control bg-panel p-1.5 max-lg:h-9" aria-hidden="true">
        <div className="flex h-full gap-px">
          {PIECES.map((p, i) => (
            <div
              key={p.key} className="piece" style={{ width: `${(p.dur / TOTAL) * 100}%` }}
              data-pause={p.text ? undefined : ""} data-gone={cut.has(p.key) ? "" : undefined} data-found={stage === 1 && p.auto && !cut.has(p.key) ? "" : undefined}
            >
              {waveform(Math.max(2, Math.round(p.dur * 14)), i + 2).map((v, n) => <i key={n} style={{ height: `${25 + v * 75}%` }} />)}
            </div>
          ))}
        </div>
      </div>
      <div className="flex min-h-14 flex-wrap items-center justify-between gap-3 border-t border-line px-5 py-2.5 text-[14px] text-body">
        <span aria-live="polite">{cut.size ? <>{count(words, "word")} and {count(pauses, "pause")} cut. <span className="text-ink">{sec(TOTAL)} is now {sec(TOTAL - saved)}.</span></> : <>Nothing cut yet. {sec(TOTAL)} long.</>}</span>
        {cut.size > 0 && <button type="button" onClick={() => setCut(new Set())} className="cursor-pointer rounded-control border border-line2 px-3 py-1.5 text-[13.5px] font-medium text-ink hover:border-ink max-lg:min-h-11">Restore all</button>}
      </div>
    </div>
  );
}

export function CutDemo() {
  const { active, ref } = useActiveStep(CUT_STEPS.length);
  return (
    <Band id="cut" aria-labelledby="h-cut">
        <Head id="h-cut" lead="Most of it is finding what to throw away. Vedit does that part for you.">Why does editing take so long?</Head>
        <Scrolly pinned={<Transcript stage={active} />}>
          {CUT_STEPS.map((c, i) => (
            <Step key={c.note} ref={ref(i)} data-step={i} on={i === active}>
              <h3 className={stepTitle}>{c.title}</h3>
              <p className={stepText}>{c.text}</p>
            </Step>
          ))}
        </Scrolly>
    </Band>
  );
}
