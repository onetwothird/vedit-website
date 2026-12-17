import { useState } from "react";
import { CHANGELOG, CHECKS, PROMISES, RUN_WAYS, SHOTS } from "../data";
import { Arrow, Btn, Card, Lead, LinkArrow, Pill, Section, SectionHead, Title, Wrap, cx, reveal } from "./ui";

const split = "grid items-center gap-10 [&>*]:min-w-0";
const splitCols = "min-[1000px]:grid-cols-[.8fr_1.2fr]";
const splitColsRev = "min-[1000px]:grid-cols-[1.2fr_.8fr]";
const shot = "overflow-hidden rounded-[22px] border border-g200 bg-[#0c0c0f] [box-shadow:var(--shadow)]";
const roundBtn = "size-[2.6rem] max-lg:size-11 cursor-pointer rounded-full border border-g300 bg-bg text-[16px] enabled:hover:border-ink disabled:cursor-default disabled:opacity-35";

/* Studio carousel */
export function Studio() {
  const [i, setI] = useState(0);
  const s = SHOTS[i];
  return (
    <Section id="studio" aria-labelledby="h-studio">
      <Wrap>
        <div className={cx(split, splitCols)}>
          <div {...reveal(120)}>
            <Title id="h-studio">Edit in <em>Vedit Studio</em></Title>
            <Lead className="mt-[1.2rem] mb-[1.6rem]">The same engine, with a screen. A Windows installer, dark and light themes, and a guided tour on every screen.</Lead>
            <Btn href="#install">Get Vedit Studio</Btn>
          </div>
          <div {...reveal(120)} role="region" aria-roledescription="carousel" aria-label="Screens from Vedit Studio">
            <div className={shot}><img className="h-auto w-full" src={s.src} alt={`Vedit Studio: ${s.caption.split(".")[0]}`} width={1440} height={900} /></div>
            <p className="mx-auto mt-[.8rem] max-w-[36rem] text-center text-[14px] text-g500" aria-live="polite">{s.caption}</p>
            <div className="mt-[1.2rem] flex items-center justify-center gap-4">
              <button className={roundBtn} type="button" aria-label="Previous screen" disabled={i === 0} onClick={() => setI(i - 1)}>←</button>
              <div className="flex gap-[.45rem]">
                {SHOTS.map((x, n) => (
                  <button
                    key={x.key} type="button" aria-label={`Show screen ${n + 1}: ${x.tab}`} aria-current={n === i} onClick={() => setI(n)}
                    className="relative size-[.55rem] cursor-pointer rounded-full bg-g300 transition-[width,background-color] duration-300 ease-expo before:absolute before:-inset-x-[.2rem] before:-inset-y-[.9rem] before:content-[''] aria-[current=true]:w-[1.6rem] aria-[current=true]:bg-ink"
                  />
                ))}
              </div>
              <button className={roundBtn} type="button" aria-label="Next screen" disabled={i === SHOTS.length - 1} onClick={() => setI(i + 1)}>→</button>
            </div>
          </div>
        </div>
      </Wrap>
    </Section>
  );
}

/* What it handles */
export function Handles() {
  return (
    <Section tint aria-labelledby="h-handles">
      <Wrap>
        <div className={cx(split, splitColsRev)}>
          <div {...reveal(120)} className={shot}><img className="h-auto w-full" src="images/pick.webp" alt="Vedit Studio listing clips ranked best first with scores" width={1440} height={900} loading="lazy" /></div>
          <div {...reveal(120)}>
            <Title id="h-handles">Edits it handles <em>for you</em></Title>
            <Lead className="mt-[1.2rem]">The slow, repetitive parts of an edit, done before you open the timeline:</Lead>
            <ul className="mt-8 grid gap-[.9rem]">
              {CHECKS.map((c) => (
                <li key={c} {...reveal(70)} className="flex items-start gap-[.9rem] text-[1.1rem]">
                  <span className="mt-[.1rem] grid size-[1.7rem] flex-none place-items-center rounded-full bg-ink text-[13px] text-ink-inv" aria-hidden="true">✓</span>{c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Wrap>
    </Section>
  );
}

/* Ways to run it */
export function Ways() {
  return (
    <Section aria-labelledby="h-ways">
      <Wrap>
        <div className={cx(split, splitCols)}>
          <div {...reveal(120)}>
            <Title id="h-ways">Run it <em>your way</em></Title>
            <Lead className="mt-[1.2rem] mb-[1.6rem]">Desktop app, one command, a Claude Code skill or a browser build. They share one engine, so an edit made in one opens in another.</Lead>
            <LinkArrow href="#install">See how to install <Arrow /></LinkArrow>
          </div>
          <div {...reveal(120)} className="mt-8 grid gap-4 sm:grid-cols-2">
            {RUN_WAYS.map((w) => (
              <Card {...reveal(90)} pad="p-[1.3rem]" key={w.title}>
                <Pill className="mb-[.8rem]">{w.tag}</Pill>
                <h3 className="mb-[.4rem] text-[1.2rem]">{w.title}</h3>
                <p className="text-[15.5px] leading-normal text-g500">{w.text}</p>
              </Card>
            ))}
          </div>
        </div>
      </Wrap>
    </Section>
  );
}

/* Three feature cards */
const featureCard = "flex flex-col gap-4";
const vis = "mt-auto rounded-[14px] border border-g200 bg-g50 p-4 text-[15px] leading-[2]";
const struck = "text-g400 line-through decoration-cut";
const capLine = "rounded-lg px-[.6rem] py-[.35rem]";

export function Trio() {
  return (
    <Section tint aria-labelledby="h-trio">
      <Wrap>
        <SectionHead>Edits designed for <em>real videos</em></SectionHead>
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          <Card still {...reveal(90)} pad="p-[1.8rem]" className={featureCard}>
            <h3 className="mb-[.7rem] text-[1.4rem]">Cuts land on word boundaries</h3>
            <p className="text-[15.5px] leading-normal text-g500">Dead air, “um”s and flubbed takes go, and the last take stays. A word is never cut in half.</p>
            <div className={vis} aria-hidden="true">
              Nobody <span className={struck}>um</span> tells you this when you start. The first year is <span className={struck}>uh,</span> like, brutal.
            </div>
          </Card>
          <Card still {...reveal(90)} pad="p-[1.8rem]" className={featureCard}>
            <h3 className="mb-[.7rem] text-[1.4rem]">Captions that match the export</h3>
            <p className="text-[15.5px] leading-normal text-g500">Word-by-word styles in ten bundled fonts, so the preview looks exactly like the render.</p>
            <div className={cx(vis, "grid justify-items-center gap-2 font-sans text-[17px] leading-[normal] font-extrabold tracking-[.02em] uppercase")} aria-hidden="true">
              <span className={cx(capLine, "bg-[#111] text-white")}>Nobody <b className="font-extrabold text-yellow">tells</b> you</span>
              <span className={cx(capLine, "bg-yellow text-[#111]")}>this when you start</span>
              <span className={cx(capLine, "border border-dashed border-g300 text-ink")}>first year is brutal</span>
            </div>
          </Card>
          <Card still {...reveal(90)} pad="p-[1.8rem]" className={featureCard}>
            <h3 className="mb-[.7rem] text-[1.4rem]">One edit, every platform</h3>
            <p className="text-[15.5px] leading-normal text-g500">Any shape from 1:3 to 3:1, 480p to 4K. Crop, blur or pad, and the preview matches the export.</p>
            <div className={cx(vis, "flex items-end justify-center gap-[.7rem]")} aria-hidden="true">
              {([[84, 47, "16:9"], [47, 84, "9:16"], [60, 60, "1:1"], [54, 67, "4:5"]] as const).map(([w, h, t]) => (
                <i key={t} className="grid place-items-center rounded-md border-[1.5px] border-ink bg-bg font-mono text-[11px] leading-[normal] not-italic" style={{ width: w, height: h }}>{t}</i>
              ))}
            </div>
          </Card>
        </div>
      </Wrap>
    </Section>
  );
}

/* Output, shown as a card */
export function Output() {
  return (
    <Section center id="output" aria-labelledby="h-out">
      <Wrap>
        <Title id="h-out">Want to see what you get?<br /><em>Open the folder.</em></Title>
        <div
          {...reveal(120, true)}
          className="relative mx-auto mt-10 mb-6 max-w-[40rem] overflow-hidden rounded-[22px] bg-dark p-[2.2rem] text-left text-dark-ink [box-shadow:var(--shadow)] after:pointer-events-none after:absolute after:inset-0 after:bg-[radial-gradient(circle,rgba(255,255,255,.22)_1px,transparent_1.4px)] after:bg-[length:9px_9px] after:[mask-image:radial-gradient(ellipse_at_100%_0,#000,transparent_65%)] after:content-['']"
        >
          <div className="relative z-[1] mb-[1.6rem] flex items-center gap-[.55rem] text-[17px] font-semibold tracking-[-.02em]"><img className="size-[27px]" src="favicon.svg" alt="" width={26} height={26} />Vedit</div>
          <div className="font-mono text-[12px] leading-[normal] tracking-[.08em] uppercase opacity-60">Output</div>
          <div className="mt-[.2rem] mb-[.6rem] font-display text-[2.3rem] leading-[1.1] font-extrabold tracking-[-.04em]">raw_youtube.mp4</div>
          <p className="text-[15px] opacity-80">rendered from <code>raw.mp4</code> with <code>--preset youtube</code>. The original is never modified.</p>
          <div className="relative z-[1] mt-6 grid gap-[.4rem] font-mono text-[13px] leading-normal">
            {([["Subtitles", "raw_youtube.srt"], ["Working files", "raw.edit/"], ["Chapters", "from the timeline"], ["Loudness", "−14 LUFS"]]).map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 border-t border-white/12 pt-2"><span className="opacity-60">{k}</span><span>{v}</span></div>
            ))}
          </div>
        </div>
        <LinkArrow href="#install">Run your first edit <Arrow /></LinkArrow>
      </Wrap>
    </Section>
  );
}

/* Promise */
export function PromiseCard() {
  return (
    <Section tint aria-labelledby="h-promise">
      <Wrap>
        <span className="mb-4 inline-block font-medium">✓ The <b>Vedit</b> promise</span>
        <div {...reveal(120, true)} className="relative grid overflow-hidden rounded-[28px] bg-dark text-dark-ink lg:grid-cols-2">
          <div className="min-h-[18rem] bg-black"><img className="size-full object-cover object-[50%_30%] opacity-90" src="images/framing.webp" alt="Vedit Studio framing a clip for a vertical platform" width={1440} height={900} loading="lazy" /></div>
          <div className="grid grid-cols-[minmax(0,1fr)] content-center gap-[1.6rem] p-10">
            <h2 id="h-promise" className="text-[clamp(1.7rem,3vw,2.3rem)] leading-[1.1] tracking-[-.04em]">We believe your footage stays yours. So we keep it simple.</h2>
            <div className="grid gap-4">
              {PROMISES.map((p, i) => (
                <div key={p} className="flex items-start gap-4">
                  <b className="grid size-[1.9rem] flex-none place-items-center rounded-full border border-white/35 font-mono text-[13px] leading-[normal] font-medium">{i + 1}</b>
                  <p>{p}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Wrap>
    </Section>
  );
}

/* Changelog marquee */
export function Changelog() {
  const half = Math.ceil(CHANGELOG.length / 2);
  const rows = [CHANGELOG.slice(0, half), CHANGELOG.slice(half)];
  return (
    <Section aria-labelledby="h-log">
      <Wrap className="text-center">
        <Title id="h-log">What’s new <em>in 0.3.0</em></Title>
        <Lead className="mt-[1.2rem]">Straight from the changelog. Hover to pause.</Lead>
      </Wrap>
      <div {...reveal()} className="mt-10 grid gap-4 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]" aria-label="Changelog highlights">
        {rows.map((r, ri) => (
          <div className={cx("flex w-max gap-4 hover:[animation-play-state:paused]", ri ? "animate-[slide_90s_linear_infinite_reverse]" : "animate-[slide_70s_linear_infinite]")} key={ri}>
            {[...r, ...r].map((t, i) => (
              <div className="w-[20rem] flex-none rounded-[18px] border border-g200 bg-card px-[1.3rem] py-[1.2rem] text-[15px] leading-[1.45]" key={i} aria-hidden={i >= r.length}>
                {t}<small className="mt-[.8rem] block font-mono text-[11px] leading-[normal] text-g400">v0.3.0</small>
              </div>
            ))}
          </div>
        ))}
      </div>
    </Section>
  );
}
