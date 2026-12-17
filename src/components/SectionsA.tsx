import { useEffect, useMemo, useState } from "react";
import { BUILT_ON, CAPTION_STYLES, CATEGORIES, FORMATS, HOW_STEPS, OUTPUT_FILES, PERSONAS, PLATFORMS, SPEED, TRANSCRIPT } from "../data";
import { useActiveStep } from "../hooks/useActiveStep";
import { CountUp } from "./CountUp";
import { Progress, Scrolly, Step, StepBig, StepNumber, StepText, StepTitle } from "./Scrolly";
import { Card, Chip, Lead, Pill, Section, SectionHead, Title, Wrap, cx, reveal } from "./ui";

/* Built-on marquee */
export function BuiltOn() {
  const row = [...BUILT_ON, ...BUILT_ON];
  return (
    <section className="pt-18 pb-14 text-center" aria-labelledby="h-built">
      <Wrap>
        <Title id="h-built" className="mb-8">Built on tools <em>you can trust</em></Title>
        <div {...reveal(80)} className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]" aria-label={`Built on ${BUILT_ON.join(", ")}`}>
          <div className="flex w-max animate-[slide_36s_linear_infinite] gap-14" aria-hidden="true">
            {row.map((n, i) => <span key={i} className="font-sans text-[1.5rem] leading-[normal] font-semibold tracking-[-.03em] whitespace-nowrap text-g400">{n}</span>)}
          </div>
        </div>
        <p {...reveal(80)} className="mt-6 text-[15px] text-g500">open source and proven pieces, wired together for creators</p>
      </Wrap>
    </section>
  );
}

/* The cut: a pinned, clickable transcript. Scrolling the text beside it changes what Vedit is doing to it. */
const CUT_STEPS = [
  { title: "You record. It all comes in.", text: "A raw take is full of dead air, “um”s and false starts. Editing by hand means scrubbing through every second to find them.", note: "Raw take" },
  { title: "Vedit reads every word.", text: "It builds a word-level transcript with timings, then marks the fillers and the pauses. Nothing is cut yet; this is only what it found.", note: "Found" },
  { title: "Then it cuts them.", text: "The marked words and pauses are removed and the gaps close up. Watch the runtime bar shrink. Everything is still a file you can open.", note: "Cut" },
  { title: "You have the last word.", text: "Try it on the left: click any word to cut it, or click a struck-out word to bring it back. This is the same control you get in Vedit Studio.", note: "Your turn" },
];

const demoBtn = "cursor-(--cur-cut) data-[cut]:cursor-(--cur-undo) rounded px-[.12em] transition-colors duration-150 hover:bg-g200 data-[cut]:text-g400 data-[cut]:line-through data-[cut]:decoration-cut data-[found]:bg-[color-mix(in_srgb,var(--color-cut)_18%,transparent)] data-[found]:[box-shadow:inset_0_-2px_0_var(--color-cut)]";

function CutDemo({ stage }: { stage: number }) {
  const auto = useMemo(() => new Set(TRANSCRIPT.flatMap((l, li) => l.words.flatMap((w, wi) => (w.auto ? [`${li}-${wi}`] : [])))), []);
  const [cut, setCut] = useState<Set<string>>(new Set());
  // each scroll step sets the starting state; clicks then edit it freely
  useEffect(() => { setCut(stage >= 2 ? new Set(auto) : new Set()); }, [stage, auto]);
  const toggle = (k: string) => setCut((s) => { const n = new Set(s); if (n.has(k)) n.delete(k); else n.add(k); return n; });
  let total = 0, saved = 0;
  TRANSCRIPT.forEach((l, li) => l.words.forEach((w, wi) => { total += w.dur; if (cut.has(`${li}-${wi}`)) saved += w.dur; }));
  return (
    <div className="overflow-hidden rounded-[18px] border border-g200 bg-card [box-shadow:var(--shadow)]">
      <div className="flex items-center justify-between border-b border-g200 px-4 py-[.6rem] font-mono text-[11px] leading-[normal] tracking-[.06em] text-g400 uppercase">
        <span><span className="mr-[.4rem] inline-block size-1.5 animate-[pulse_1.8s_infinite] rounded-full bg-ink" />{CUT_STEPS[stage].note}</span>
        <span>podcast-ep12.mp4</span>
      </div>
      <div className="px-[1.1rem] py-4 text-[1.1rem] leading-[2.1] max-lg:px-[.9rem] max-lg:py-[.7rem] max-lg:text-base max-lg:leading-[1.9]">
        {TRANSCRIPT.map((l, li) => (
          <div key={li}>
            <span className="mt-[.4rem] block font-mono text-[10px] leading-[1.4] tracking-[.08em] text-g400 uppercase">{l.speaker}</span>
            {l.words.map((w, wi) => {
              const k = `${li}-${wi}`, on = cut.has(k), found = stage === 1 && w.auto;
              return <button key={k} type="button" className={demoBtn} data-cut={on || undefined} data-found={found || undefined} aria-pressed={on} onClick={() => toggle(k)}>{w.text}</button>;
            })}
          </div>
        ))}
      </div>
      <div className="mx-0 mt-[.2rem] mb-4 flex h-[14px] gap-[2px] px-[1.1rem]" aria-hidden="true">
        {TRANSCRIPT.flatMap((l, li) => l.words.map((w, wi) => {
          const k = `${li}-${wi}`, on = cut.has(k);
          return <i key={k} className={cx("min-w-0 rounded-[2px] [transition:flex-grow_.6s_var(--ease),opacity_.3s]", on ? "opacity-0" : w.auto && stage === 1 ? "bg-cut" : "bg-ink opacity-85")} style={{ flexGrow: on ? 0 : w.dur, flexBasis: 0 }} />;
        }))}
      </div>
      <div className="flex items-center justify-between gap-3 border-t border-g200 px-4 py-[.7rem] font-mono text-[12px] leading-[normal] text-g500">
        <span aria-live="polite">{cut.size} {cut.size === 1 ? "word" : "words"} cut · {(total - saved).toFixed(1)}s of {total.toFixed(1)}s left · saved <b className="font-medium text-cut-text">{saved.toFixed(1)}s</b></span>
        <button type="button" className="cursor-pointer rounded-lg border border-g300 px-[.7rem] py-[.3rem] font-mono text-[12px] leading-[normal] hover:border-ink max-lg:min-h-[2.4rem]" onClick={() => setCut(new Set())}>Restore all</button>
      </div>
    </div>
  );
}

export function Why() {
  const { active, ref } = useActiveStep(CUT_STEPS.length);
  return (
    <Section id="cut" aria-labelledby="h-why">
      <Wrap>
        <Title id="h-why">Why does editing take <em>so long?</em></Title>
        <Lead className="mt-[1.2rem]">Vedit does the repetitive part for you. Scroll to watch it work on a real transcript, then try it yourself.</Lead>
        <Scrolly pinned={<><CutDemo stage={active} /><Progress count={CUT_STEPS.length} active={active} /></>}>
          {CUT_STEPS.map((c, i) => (
            <Step key={c.note} compact ref={ref(i)} data-step={i} on={i === active}>
              <StepTitle>{c.title}</StepTitle>
              <StepBig>{c.text}</StepBig>
            </Step>
          ))}
        </Scrolly>
      </Wrap>
    </Section>
  );
}

/* Personas */
export function Personas() {
  return (
    <Section tint aria-labelledby="h-per">
      <Wrap>
        <SectionHead>Made for the way <em>you create</em></SectionHead>
        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {PERSONAS.map((p) => (
            <Card {...reveal(90)} key={p.title}>
              <h3 className="mb-[.7rem] text-[1.4rem]">{p.title}</h3>
              <p className="text-[15.5px] leading-normal text-g500">{p.text}</p>
              <span className="mt-[1.1rem] block font-mono text-[12px] leading-[normal] text-ink">{p.tags}</span>
              <span className="mt-1 block font-mono text-[12px] leading-[normal] text-g400">{p.uses}</span>
            </Card>
          ))}
        </div>
      </Wrap>
    </Section>
  );
}

/* Speed */
export function Speed() {
  return (
    <Section aria-labelledby="h-speed">
      <Wrap>
        <SectionHead lead="Measured on real footage, from the project’s own changelog and guide.">
          Hours of footage, <em>minutes of waiting</em>
        </SectionHead>
        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {SPEED.map((s, i) => (
            <Card {...reveal(90)} key={s.value} pad="px-4 py-8" className={cx("text-center", i === 1 && "bg-ink text-ink-inv")}>
              <CountUp value={s.value} />
              <span className={cx("block text-[14px] leading-[1.4]", i === 1 ? "text-[color-mix(in_srgb,var(--ink-inv)_70%,transparent)]" : "text-g500")}>{s.label}</span>
            </Card>
          ))}
        </div>
      </Wrap>
    </Section>
  );
}

/* Start from what you're making */
export function Make() {
  return (
    <Section tint id="make" aria-labelledby="h-make">
      <Wrap>
        <SectionHead lead="Pick one of nine starting points. Each has a short tour and sample works. Not sure? Choose a video and Vedit suggests the category.">
          Start from <em>what you’re making</em>
        </SectionHead>
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {CATEGORIES.map((c) => (
            <Card still {...reveal(90)} pad="p-[1.8rem]" className="flex flex-col gap-4" key={c.title}>
              <h3 className="mb-[.7rem] flex flex-wrap items-center gap-2 text-[1.4rem]">{c.title}{c.isNew && <Pill fill>New</Pill>}</h3>
              <p className="text-[15.5px] leading-normal text-g500">{c.text}</p>
            </Card>
          ))}
        </div>
      </Wrap>
    </Section>
  );
}

/* The project, laid out */
const panelH4 = "mb-4 text-[1.15rem] tracking-[-.02em]";
export function Project() {
  return (
    <Section aria-labelledby="h-proj">
      <Wrap>
        <SectionHead>Your project, <em>laid out</em></SectionHead>
        <div className="mt-10 grid gap-4 lg:grid-cols-[1.2fr_1.2fr_1fr]">
          <Card still {...reveal(100)}>
            <h3 className="mb-[.7rem] text-[1.5rem]">raw.mp4</h3>
            <div className="mt-[.9rem] flex flex-wrap gap-2">{PLATFORMS.map((p, i) => <Chip on={i === 0} key={p}>{p}</Chip>)}</div>
            <div className="my-[1.1rem] grid gap-[.4rem] text-[14px] text-g500">
              <div><strong className="mr-[.4rem] text-[1.8rem] tracking-[-.04em] text-ink">8</strong>presets, from youtube to clean</div>
              <div><strong className="mr-[.4rem] text-[1.8rem] tracking-[-.04em] text-ink">3</strong>languages built in: English, Filipino, Taglish</div>
            </div>
            <h4 className={panelH4}>Caption styles</h4>
            <div className="flex flex-wrap gap-2">{CAPTION_STYLES.map((c) => <Chip key={c}>{c}</Chip>)}</div>
          </Card>
          <Card still {...reveal(100)}>
            <h4 className={panelH4}>Output folder</h4>
            <div className="font-mono text-[13px] leading-[1.9]">
              {OUTPUT_FILES.map(([f, d]) => <div key={f} className="flex justify-between gap-4 border-b border-dashed border-g200 py-[.1rem]"><span>{f}</span><span className="text-right text-g400">{d}</span></div>)}
            </div>
          </Card>
          <Card still {...reveal(100)}>
            <h4 className={panelH4}>One edit, four shapes</h4>
            <div className="flex flex-wrap gap-2">{FORMATS.map((f) => <Chip key={f}>{f}</Chip>)}</div>
            <p className="mt-[1.1rem] text-[14px] leading-normal text-g500">Render the same edit as 16:9, 9:16, 1:1 and 4:5, with face-aware crops.</p>
            <h4 className={cx(panelH4, "mt-[1.4rem]")}>Edit list</h4>
            <p className="text-[14px] leading-normal text-g500">Everything lives in <code>edl.json</code>: reviewable, repeatable and easy to keep in git.</p>
          </Card>
        </div>
      </Wrap>
    </Section>
  );
}

/* How it works: the real Studio screens change as you scroll through the steps */
export function How() {
  const { active, ref } = useActiveStep(HOW_STEPS.length);
  return (
    <Section tint id="how" aria-labelledby="h-how">
      <Wrap>
        <SectionHead lead="Scroll through the four steps. The same flow runs in the app and on the command line, and your original file is never changed.">
          How an edit <em>works</em>
        </SectionHead>
        <Scrolly
          pinned={<>
            <div className="overflow-hidden rounded-[18px] border border-g300 bg-[#0c0c0f] [box-shadow:0_34px_70px_-34px_rgba(0,0,0,.55)]" aria-hidden="true">
              <div className="flex items-center gap-1.5 border-b border-[#26262b] bg-[#151519] px-[.9rem] py-[.6rem]">
                <i className="size-[9px] rounded-full bg-[#3a3a42]" /><i className="size-[9px] rounded-full bg-[#3a3a42]" /><i className="size-[9px] rounded-full bg-[#3a3a42]" />
                <span className="ml-[.6rem] font-mono text-[11px] leading-[normal] text-night-mute max-lg:text-[10px]">Vedit Studio · step {active + 1} of {HOW_STEPS.length}</span>
              </div>
              <div className="relative aspect-[16/10]">
                {HOW_STEPS.map((st, i) => (
                  <img
                    key={st.title} src={st.shot} alt="" width={1440} height={900} loading={i === 0 ? "eager" : "lazy"}
                    className={cx("absolute inset-0 size-full object-cover [transition:opacity_.6s_var(--ease),scale_.9s_var(--ease)]", i === active ? "scale-100 opacity-100" : "scale-[1.03] opacity-0")}
                  />
                ))}
              </div>
            </div>
            <Progress count={HOW_STEPS.length} active={active} />
          </>}
        >
          {HOW_STEPS.map((st, i) => (
            <Step key={st.title} ref={ref(i)} data-step={i} on={i === active}>
              <StepNumber>{i + 1}</StepNumber>
              <StepTitle>{st.title}</StepTitle>
              <StepBig>{st.text}</StepBig>
              <StepText>{st.detail}</StepText>
              <span className="sr-only">Screen: {st.shot}</span>
            </Step>
          ))}
        </Scrolly>
      </Wrap>
    </Section>
  );
}
