import { useEffect, useMemo, useState } from "react";
import { BUILT_ON, CAPTION_STYLES, CATEGORIES, FORMATS, HOW_STEPS, OUTPUT_FILES, PERSONAS, PLATFORMS, SPEED, TRANSCRIPT } from "../data";
import { useActiveStep } from "../hooks/useActiveStep";
import { CountUp } from "./CountUp";
import { SectionHead } from "./ui";

/* Built-on marquee */
export function BuiltOn() {
  const row = [...BUILT_ON, ...BUILT_ON];
  return (
    <section className="logos" aria-labelledby="h-built">
      <div className="wrap">
        <h2 className="t" id="h-built">Built on tools <em>you can trust</em></h2>
        <div className="logo-marquee" aria-label={`Built on ${BUILT_ON.join(", ")}`}>
          <div className="logo-track" aria-hidden="true">{row.map((n, i) => <span key={i}>{n}</span>)}</div>
        </div>
        <p>open source and proven pieces, wired together for creators</p>
      </div>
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

function CutDemo({ stage }: { stage: number }) {
  const auto = useMemo(() => new Set(TRANSCRIPT.flatMap((l, li) => l.words.flatMap((w, wi) => (w.auto ? [`${li}-${wi}`] : [])))), []);
  const [cut, setCut] = useState<Set<string>>(new Set());
  // each scroll step sets the starting state; clicks then edit it freely
  useEffect(() => { setCut(stage >= 2 ? new Set(auto) : new Set()); }, [stage, auto]);
  const toggle = (k: string) => setCut((s) => { const n = new Set(s); if (n.has(k)) n.delete(k); else n.add(k); return n; });
  let total = 0, saved = 0;
  TRANSCRIPT.forEach((l, li) => l.words.forEach((w, wi) => { total += w.dur; if (cut.has(`${li}-${wi}`)) saved += w.dur; }));
  return (
    <div className={`demo stage-${stage}`}>
      <div className="dbar"><span><span className="dot" />{CUT_STEPS[stage].note}</span><span>podcast-ep12.mp4</span></div>
      <div className="body">
        {TRANSCRIPT.map((l, li) => (
          <div key={li}>
            <span className="spk">{l.speaker}</span>
            {l.words.map((w, wi) => {
              const k = `${li}-${wi}`, on = cut.has(k), found = stage === 1 && w.auto;
              return <button key={k} type="button" className={`w${on ? " cut" : ""}${found ? " found" : ""}`} aria-pressed={on} onClick={() => toggle(k)}>{w.text}</button>;
            })}
          </div>
        ))}
      </div>
      <div className="runtime" aria-hidden="true">
        {TRANSCRIPT.flatMap((l, li) => l.words.map((w, wi) => {
          const k = `${li}-${wi}`, on = cut.has(k);
          return <i key={k} className={on ? "gone" : w.auto && stage === 1 ? "flag" : undefined} style={{ flexGrow: on ? 0 : w.dur, flexBasis: 0 }} />;
        }))}
      </div>
      <div className="dfoot">
        <span aria-live="polite">{cut.size} {cut.size === 1 ? "word" : "words"} cut · {(total - saved).toFixed(1)}s of {total.toFixed(1)}s left · saved <b>{saved.toFixed(1)}s</b></span>
        <button type="button" onClick={() => setCut(new Set())}>Restore all</button>
      </div>
    </div>
  );
}

export function Why() {
  const { active, ref } = useActiveStep(CUT_STEPS.length);
  return (
    <section className="s" id="cut" aria-labelledby="h-why">
      <div className="wrap">
        <h2 className="t" id="h-why">Why does editing take <em>so long?</em></h2>
        <p className="lead" style={{ marginTop: "1.2rem" }}>Vedit does the repetitive part for you. Scroll to watch it work on a real transcript, then try it yourself.</p>
        <div className="scrolly">
          <div className="sticky-col">
            <CutDemo stage={active} />
            <div className="progress" aria-hidden="true">{CUT_STEPS.map((c, i) => <i key={c.note} className={i <= active ? "on" : undefined} />)}</div>
          </div>
          <div className="ssteps compact">
            {CUT_STEPS.map((c, i) => (
              <article key={c.note} ref={ref(i)} data-step={i} className={`sstep${i === active ? " on" : ""}`}>
                <h3>{c.title}</h3>
                <p className="big">{c.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* Personas */
export function Personas() {
  return (
    <section className="s tint" aria-labelledby="h-per">
      <div className="wrap">
        <SectionHead>Made for the way <em>you create</em></SectionHead>
        <div className="personas">
          {PERSONAS.map((p) => (
            <article className="card" key={p.title}>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <span className="tag">{p.tags}</span>
              <span className="tag">{p.uses}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Speed */
export function Speed() {
  return (
    <section className="s" aria-labelledby="h-speed">
      <div className="wrap">
        <SectionHead lead="Measured on real footage, from the project’s own changelog and guide.">
          Hours of footage, <em>minutes of waiting</em>
        </SectionHead>
        <div className="speed">
          {SPEED.map((s, i) => (
            <div className={`card${i === 1 ? " hot" : ""}`} key={s.value}>
              <CountUp value={s.value} />
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Start from what you're making */
export function Make() {
  return (
    <section className="s tint" id="make" aria-labelledby="h-make">
      <div className="wrap">
        <SectionHead lead="Pick one of nine starting points. Each has a short tour and sample works. Not sure? Choose a video and Vedit suggests the category.">
          Start from <em>what you’re making</em>
        </SectionHead>
        <div className="trio">
          {CATEGORIES.map((c) => (
            <article className="card" key={c.title}>
              <h3 style={{ display: "flex", gap: ".5rem", alignItems: "center", flexWrap: "wrap" }}>{c.title}{c.isNew && <span className="pill fill">New</span>}</h3>
              <p>{c.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* The project, laid out */
export function Project() {
  return (
    <section className="s" aria-labelledby="h-proj">
      <div className="wrap">
        <SectionHead>Your project, <em>laid out</em></SectionHead>
        <div className="panel">
          <article className="card">
            <h3>raw.mp4</h3>
            <div className="chips" style={{ marginTop: ".9rem" }}>{PLATFORMS.map((p, i) => <span className={`chip${i === 0 ? " on" : ""}`} key={p}>{p}</span>)}</div>
            <div className="meta"><div><strong>8</strong>presets, from youtube to clean</div><div><strong>3</strong>languages built in: English, Filipino, Taglish</div></div>
            <h4>Caption styles</h4>
            <div className="chips">{CAPTION_STYLES.map((c) => <span className="chip" key={c}>{c}</span>)}</div>
          </article>
          <article className="card">
            <h4>Output folder</h4>
            <div className="files">{OUTPUT_FILES.map(([f, d]) => <div key={f}><span>{f}</span><span>{d}</span></div>)}</div>
          </article>
          <article className="card">
            <h4>One edit, four shapes</h4>
            <div className="chips">{FORMATS.map((f) => <span className="chip" key={f}>{f}</span>)}</div>
            <p style={{ marginTop: "1.1rem", fontSize: 14 }}>Render the same edit as 16:9, 9:16, 1:1 and 4:5, with face-aware crops.</p>
            <h4 style={{ marginTop: "1.4rem" }}>Edit list</h4>
            <p style={{ fontSize: 14 }}>Everything lives in <code>edl.json</code>: reviewable, repeatable and easy to keep in git.</p>
          </article>
        </div>
      </div>
    </section>
  );
}

/* How it works: the real Studio screens change as you scroll through the steps */
export function How() {
  const { active, ref } = useActiveStep(HOW_STEPS.length);
  return (
    <section className="s tint" id="how" aria-labelledby="h-how">
      <div className="wrap">
        <SectionHead lead="Scroll through the four steps. The same flow runs in the app and on the command line, and your original file is never changed.">
          How an edit <em>works</em>
        </SectionHead>
        <div className="scrolly">
          <div className="sticky-col">
            <div className="screen" aria-hidden="true">
              <div className="chrome"><i /><i /><i /><span>Vedit Studio · step {active + 1} of {HOW_STEPS.length}</span></div>
              <div className="shots">
                {HOW_STEPS.map((st, i) => <img key={st.title} src={st.shot} alt="" width={1440} height={900} className={i === active ? "on" : undefined} loading={i === 0 ? "eager" : "lazy"} />)}
              </div>
            </div>
            <div className="progress" aria-hidden="true">{HOW_STEPS.map((st, i) => <i key={st.title} className={i <= active ? "on" : undefined} />)}</div>
          </div>
          <div className="ssteps">
            {HOW_STEPS.map((st, i) => (
              <article key={st.title} ref={ref(i)} data-step={i} className={`sstep${i === active ? " on" : ""}`}>
                <span className="n">{i + 1}</span>
                <h3>{st.title}</h3>
                <p className="big">{st.text}</p>
                <p>{st.detail}</p>
                <span className="sr-only">Screen: {st.shot}</span>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
