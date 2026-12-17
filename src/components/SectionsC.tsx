import { useState, type KeyboardEvent, type ReactNode } from "react";
import { CLAUDE_PROMPTS, COMMAND_INFO, COMMANDS, FAQ, FOOT_CATEGORIES, FREE_LIST, PIPE_STAGES, PRESET_INFO, PRESETS, REPO } from "../data";
import { useActiveStep } from "../hooks/useActiveStep";
import { Progress, Scrolly, Step, StepBig, StepText, StepTitle } from "./Scrolly";
import { Arrow, Btn, CodeBlock, LinkArrow, Pill, Section, SectionHead, Title, Wrap, brand, cx, label, reveal } from "./ui";

/* Get Vedit: price card + install tabs */
type Tab = "win" | "easy" | "manual" | "cli" | "claude";
const TABS: { id: Tab; label: string }[] = [
  { id: "win", label: "Windows, no code" }, { id: "easy", label: "easy.py" }, { id: "manual", label: "Manual" }, { id: "cli", label: "Command line" }, { id: "claude", label: "Claude Code" },
];

function InstallPane({ tab }: { tab: Tab }): ReactNode {
  switch (tab) {
    case "win": return (<>
      <ol className="mb-[1.2rem] grid list-decimal gap-[.5rem] pl-[1.2rem] text-g500 [&_b]:text-ink [&_code]:text-ink">
        <li><b>Download.</b> On the GitHub page click <b>Code</b>, then <b>Download ZIP</b>, and extract it.</li>
        <li><b>Install.</b> Double-click <code>1_INSTALL.bat</code>. It installs Python, FFmpeg and the rest. Run it twice if it asks.</li>
        <li><b>Make a video.</b> Drag a video onto <code>2_MAKE_VIDEO.bat</code>. Pick where you’ll post it and your language.</li>
        <li><b>Done.</b> A folder opens with <code>myvideo_reels.mp4</code> next to your original.</li>
      </ol>
      <p className="text-[15px] text-g500">If Windows says “Windows protected your PC”, click <b>More info</b>, then <b>Run anyway</b>. <a href={`${REPO}/blob/main/START_HERE.md`} target="_blank" rel="noopener noreferrer">Full guide ↗</a></p>
    </>);
    case "easy": return (<>
      <p className="mb-4 text-g500">After installing (see Manual), run <code>easy.py</code>. It asks you to drag a video in, where you’ll post it and which language you speak, then makes the video. It works on Windows, macOS and Linux, and from the Run button in VS Code.</p>
      <CodeBlock code={"python easy.py       # Windows\npython3 easy.py      # macOS / Linux"} />
    </>);
    case "manual": return (<>
      <p className="mb-4 text-g500">Needs Python 3.10 or newer and FFmpeg with <code>libass</code>.</p>
      <CodeBlock code={`# 1. FFmpeg
winget install Gyan.FFmpeg      # Windows
brew install ffmpeg             # macOS
sudo apt install ffmpeg         # Debian / Ubuntu

# 2. Vedit
git clone ${REPO}.git
cd vedit
pip install -e ".[all]"

# 3. Check the setup. You should see "ready" at the end.
vedit doctor`} />
      <p className="text-[15px] text-g500">Open a new terminal after installing FFmpeg so <code>PATH</code> refreshes. The first run downloads the speech model once (484 MB to 3 GB, depending on the model).</p>
    </>);
    case "cli": return (<>
      <CodeBlock code={"cd path/to/my-video\nvedit auto raw.mp4 --preset youtube"} />
      <CodeBlock code={`vedit auto raw.mp4 --preset shorts                      # vertical, fast, animated captions
vedit auto *.mp4 --preset tiktok                        # batch a folder
vedit auto raw.mp4 --preset youtube --formats 9:16,1:1  # one edit, three formats
vedit auto raw.mp4 --preset youtube --thumbs            # plus thumbnail candidates
vedit auto raw.mp4 --preset podcast --language tl       # force the language`} />
    </>);
    case "claude": return (<>
      <p className="mb-4 text-g500">Register Vedit as a <a href="https://docs.claude.com/en/docs/claude-code" target="_blank" rel="noopener noreferrer">Claude Code</a> skill once:</p>
      <CodeBlock code={`# macOS / Linux
mkdir -p ~/.claude/skills && ln -s "$(pwd)" ~/.claude/skills/vedit

# Windows (PowerShell, no admin needed)
New-Item -ItemType Directory -Force "$HOME\\.claude\\skills" | Out-Null
New-Item -ItemType Junction -Path "$HOME\\.claude\\skills\\vedit" -Target (Get-Location)`} />
      <p className="mb-[.6rem] text-g500">Then open Claude Code in your video folder and ask:</p>
      <ul className="m-0 grid list-disc gap-[.5rem] pl-[1.1rem]">{CLAUDE_PROMPTS.map((p) => <li key={p} className="text-g500">“{p}”</li>)}</ul>
    </>);
  }
}

const tab = "cursor-pointer rounded-full max-lg:min-h-11 border border-g300 px-4 py-[.55rem] font-mono text-[12px] leading-[normal] font-medium tracking-[.05em] text-g500 uppercase not-aria-selected:hover:border-ink not-aria-selected:hover:text-ink aria-selected:border-ink aria-selected:bg-ink aria-selected:text-ink-inv";

export function Get() {
  const [current, setCurrent] = useState<Tab>("win");
  /** Arrow keys, Home and End move between tabs, as in the ARIA tabs pattern. */
  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const i = TABS.findIndex((t) => t.id === current);
    const next = e.key === "ArrowRight" ? (i + 1) % TABS.length : e.key === "ArrowLeft" ? (i + TABS.length - 1) % TABS.length : e.key === "Home" ? 0 : e.key === "End" ? TABS.length - 1 : -1;
    if (next < 0) return;
    e.preventDefault();
    setCurrent(TABS[next].id);
    document.getElementById(`tab-${TABS[next].id}`)?.focus();
  };
  return (
    <Section tint center id="install" aria-labelledby="h-get">
      <Wrap>
        <SectionHead>Choose your <em>way in</em></SectionHead>
        <div {...reveal(80)} className="mx-auto mt-10 max-w-[34rem] rounded-[26px] border border-g300 bg-card p-[2.2rem] text-left [box-shadow:var(--shadow)]">
          <Pill fill>Available now</Pill>
          <h3 className="mt-4 text-[1.6rem]">Free and open source</h3>
          <div className="my-[.6rem] flex items-baseline gap-[.7rem]"><b className="font-display text-[4.4rem] leading-none font-extrabold tracking-[-.05em]">$0</b><span className="text-g500">forever, MIT licensed</span></div>
          <p className="text-g500">No watermark, no account, no paid tiers.</p>
          <ul className="my-6 grid gap-[.7rem]">{FREE_LIST.map((f) => <li key={f} className="flex gap-[.7rem] text-[16px]"><span className="font-semibold" aria-hidden="true">✓</span>{f}</li>)}</ul>
          <Btn className="w-full" href="#install-steps">Choose how to install</Btn>
        </div>
        <div id="install-steps" className="pt-12">
          <div {...reveal(80)} className="mt-8 mb-4 flex flex-wrap justify-center gap-[.4rem]" role="tablist" aria-label="Install method">
            {TABS.map((t) => (
              <button
                key={t.id} id={`tab-${t.id}`} className={tab} role="tab" type="button" aria-controls="install-panel"
                aria-selected={current === t.id} tabIndex={current === t.id ? 0 : -1}
                onClick={() => setCurrent(t.id)} onKeyDown={onTabKey}
              >{t.label}</button>
            ))}
          </div>
          <div {...reveal(80)} id="install-panel" className="mx-auto max-w-[44rem] text-left" role="tabpanel" aria-labelledby={`tab-${current}`}><InstallPane tab={current} /></div>
        </div>
      </Wrap>
    </Section>
  );
}

/* A collapsed table under a scroll section. */
function FullTable({ summary, head, rows }: { summary: string; head: string[]; rows: ReactNode[][] }) {
  return (
    <details {...reveal()} className="group mt-12 border-t border-g200 pt-[1.2rem]">
      <summary className="inline-flex cursor-pointer list-none items-center gap-[.6rem] font-mono text-[13px] leading-[normal] tracking-[.03em] text-g500 before:grid before:size-[1.4rem] before:place-items-center before:rounded-full before:border before:border-g300 before:content-['+'] hover:text-ink group-open:before:content-['–'] [&::-webkit-details-marker]:hidden">{summary}</summary>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full border-collapse text-[14.5px]">
          <thead><tr>{head.map((h) => <th key={h} className="border-b border-g300 py-[.6rem] pr-[.9rem] text-left font-mono text-[11px] leading-[normal] font-medium tracking-[.06em] whitespace-nowrap text-g400 uppercase">{h}</th>)}</tr></thead>
          <tbody>{rows.map((r, ri) => <tr key={ri}>{r.map((c, i) => <td key={i} className="border-b border-g200 py-3 pr-[.9rem] align-top text-g500 first:font-mono first:text-[13px] first:leading-[normal] first:whitespace-nowrap first:text-ink">{c}</td>)}</tr>)}</tbody>
        </table>
      </div>
    </details>
  );
}

/* Presets: a pinned card explains each preset as you scroll */
function ratio(shape: string): [number, number] {
  if (shape === "source") return [16, 9];
  const [w, h] = shape.split(":").map(Number);
  return [w, h];
}

const capBase = "inline-block rounded-lg px-[.7rem] py-[.45rem] font-sans";
function CaptionSample({ style }: { style: string }) {
  if (style === "none") return <span className={cx(capBase, "border border-dashed border-g300 font-mono text-[12px] font-medium text-g400")}>no captions</span>;
  if (style === "box") return <span className={cx(capBase, "bg-yellow text-[15px] leading-[1.2] font-extrabold tracking-[.02em] text-[#111]")}>THIS WHEN YOU START</span>;
  if (style === "pop") return <span className={cx(capBase, "bg-[#111] text-[15px] leading-[1.2] font-extrabold tracking-[.02em] text-white")}>NOBODY <b className="text-yellow">TELLS</b> YOU</span>;
  return <span className={cx(capBase, "bg-[#111] text-[14px] font-medium text-white")}>Nobody tells you this when you start.</span>;
}

const plab = cx(label, "mb-[.7rem] block max-lg:mb-[.45rem]");

export function Presets() {
  const { active, ref } = useActiveStep(PRESET_INFO.length);
  const p = PRESET_INFO[active];
  const [rw, rh] = ratio(p.shape);
  const box = rw >= rh ? { width: 120, height: Math.round((120 * rh) / rw) } : { height: 120, width: Math.round((120 * rw) / rh) };
  return (
    <Section id="reference" aria-labelledby="h-presets">
      <Wrap>
        <SectionHead lead={<>Eight presets, one for each place you post. Scroll to see what each one changes. Run <code>vedit auto --list-presets</code> to see them in your terminal.</>}>
          A preset for <em>every platform</em>
        </SectionHead>
        <Scrolly
          pinned={<>
            <div className="rounded-[22px] border border-g200 bg-card p-[1.6rem] [box-shadow:var(--shadow)] max-lg:rounded-[18px] max-lg:px-[1.1rem] max-lg:py-4" aria-live="polite">
              <div className="mb-[1.4rem] flex items-center justify-between gap-4 max-lg:mb-[.6rem]"><Pill fill>preset</Pill><code className="text-[13px] text-g500">--preset {p.name}</code></div>
              <h3 className="mb-[.3rem] font-display text-[clamp(2.4rem,4vw,3.4rem)] leading-none font-extrabold tracking-[-.045em] max-lg:text-[2rem]">{p.name}</h3>
              <p className="text-g500">{p.use}</p>
              <div className="mt-6 grid grid-cols-2 gap-x-[1.4rem] gap-y-6 border-t border-g200 pt-[1.4rem] max-lg:mt-[.9rem] max-lg:gap-x-4 max-lg:gap-y-[.9rem] max-lg:pt-[.9rem]">
                <div>
                  <span className={plab}>Shape</span>
                  <div className="flex h-[130px] items-center max-lg:h-[84px]">
                    <i className="grid origin-left place-items-center rounded-lg border-[1.5px] border-ink bg-g100 font-mono text-[12px] leading-[normal] not-italic transition-[width,height] duration-500 ease-expo max-lg:scale-[.68]" style={box}>{p.shape === "source" ? "yours" : p.shape}</i>
                  </div>
                </div>
                <div>
                  <span className={plab}>Longest pause kept</span>
                  <div className="relative mb-[.5rem] h-[2.2rem] overflow-hidden rounded-lg bg-g100">
                    <i className="absolute inset-y-0 left-0 border-r-2 border-cut bg-[repeating-linear-gradient(135deg,color-mix(in_srgb,var(--color-cut)_55%,transparent)_0_4px,color-mix(in_srgb,var(--color-cut)_20%,transparent)_4px_8px)] transition-[width] duration-600 ease-expo" style={{ width: `${Math.min(100, p.pause * 100)}%` }} />
                    <em className="absolute top-1/2 right-[.6rem] -translate-y-1/2 font-mono text-[12px] leading-[normal] font-medium not-italic">{p.pause} s</em>
                  </div>
                  <small className="block text-[12.5px] leading-[1.4] text-g500">{p.pauseNote || "pauses longer than this are cut"}</small>
                </div>
                <div>
                  <span className={plab}>Captions</span>
                  <CaptionSample style={p.captions} />
                </div>
                <div>
                  <span className={plab}>Loudness</span>
                  <div className="font-display text-[2.4rem] leading-none font-extrabold tracking-[-.04em] max-lg:text-[1.9rem]">{p.loud}<small className="font-mono text-[12px] leading-[normal] font-medium tracking-[.04em] text-g400"> LUFS</small></div>
                </div>
              </div>
            </div>
            <Progress count={PRESET_INFO.length} active={active} lit="only" />
          </>}
        >
          {PRESET_INFO.map((x, i) => (
            <Step key={x.name} compact ref={ref(i)} data-step={i} on={i === active}>
              <StepTitle mono>{x.name}</StepTitle>
              <StepBig>{x.use}</StepBig>
              <StepText>{x.text}</StepText>
            </Step>
          ))}
        </Scrolly>
        <FullTable summary="Show the full preset table" head={["Preset", "Use for", "Shape", "Max pause", "Captions", "Loudness"]} rows={PRESETS} />
      </Wrap>
    </Section>
  );
}

/* Commands: the pipeline lights up the stage each command belongs to */
export function Commands() {
  const { active, ref } = useActiveStep(COMMAND_INFO.length);
  const cur = COMMAND_INFO[active];
  return (
    <Section tint id="commands" aria-labelledby="h-commands">
      <Wrap>
        <SectionHead lead="Every command is one stage of the same pipeline. Scroll to see where each one fits.">
          The command line, <em>explained</em>
        </SectionHead>
        <Scrolly
          pinned={
            <div className="rounded-[22px] border border-g200 bg-card px-[1.6rem] pt-6 pb-[1.2rem] [box-shadow:var(--shadow)] max-lg:rounded-[18px] max-lg:px-[1.1rem] max-lg:py-4" aria-live="polite">
              <div className="mb-[.6rem] flex items-center justify-between gap-4 border-b border-g200 pb-4 max-lg:pb-[.6rem]">
                <span className={label}>now showing</span>
                <code className="min-w-0 truncate rounded-lg bg-cut-strong px-[.6rem] py-[.3rem] text-[13.5px] text-white">{cur.cmd}</code>
              </div>
              <ol className="relative m-0 list-none p-0">
                {PIPE_STAGES.map((st, i) => (
                  <li
                    key={st.name}
                    data-lit={cur.stages.includes(i) || undefined}
                    className="group/li relative grid grid-cols-[1.6rem_1fr] gap-[.9rem] py-3 opacity-[.38] transition-opacity duration-400 ease-expo before:absolute before:-bottom-3 before:left-[.78rem] before:top-8 before:w-px before:bg-g300 before:content-[''] last:before:hidden data-[lit]:opacity-100 max-lg:py-[.45rem]"
                  >
                    <span className="mt-[.1rem] size-[1.6rem] rounded-full border-2 border-g400 bg-bg transition-[background-color,border-color,box-shadow] duration-300 group-data-[lit]/li:border-cut group-data-[lit]/li:bg-cut group-data-[lit]/li:[box-shadow:0_0_0_5px_color-mix(in_srgb,var(--color-cut)_22%,transparent)]" aria-hidden="true" />
                    <div>
                      <b className="text-[1.05rem] tracking-[-.02em]">{st.name}</b>
                      <p className="mt-[.15rem] text-[13.5px] leading-[1.45] text-g500 max-lg:hidden">{st.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          }
        >
          {COMMAND_INFO.map((c, i) => (
            <Step key={c.cmd} compact ref={ref(i)} data-step={i} on={i === active}>
              <code className="self-start rounded-[10px] bg-ink px-[.85rem] py-2 font-mono text-[1.05rem] leading-[normal] font-medium text-ink-inv group-[.on]/step:bg-cut-strong group-[.on]/step:text-white">{c.cmd}</code>
              <StepBig>{c.text}</StepBig>
            </Step>
          ))}
        </Scrolly>
        <FullTable summary="Show the full command table" head={["Command", "What it does"]} rows={COMMANDS} />
      </Wrap>
    </Section>
  );
}

/* FAQ */
export function Faq() {
  return (
    <Section tint id="faq" aria-labelledby="h-faq">
      <Wrap>
        <div {...reveal()} className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <Title id="h-faq">FAQ</Title>
          <LinkArrow href={`${REPO}/issues`} target="_blank" rel="noopener noreferrer">Ask a question <Arrow /></LinkArrow>
        </div>
        {FAQ.map((f) => (
          <details key={f.q} {...reveal(50)} className="group border-t border-g200 py-[1.3rem] last:border-b">
            <summary className="flex cursor-pointer list-none justify-between gap-4 text-[1.25rem] font-medium tracking-[-.02em] [&::-webkit-details-marker]:hidden">
              {f.q}<i className="font-mono text-[1.4rem] leading-[normal] font-normal text-g400 not-italic transition-[rotate] duration-300 ease-expo group-open:rotate-45" aria-hidden="true">+</i>
            </summary>
            <p className="mt-[.9rem] max-w-[46rem] text-[1.05rem] leading-[1.55] text-g500">{f.a}</p>
          </details>
        ))}
      </Wrap>
    </Section>
  );
}

/* Final CTA */
export function FinalCta() {
  return (
    <Section aria-labelledby="h-final">
      <Wrap className="grid gap-[1.2rem] lg:grid-cols-[1.4fr_1fr] [&>*]:min-w-0">
        <div {...reveal(120, true)} className="grid grid-cols-[minmax(0,1fr)] content-start gap-[1.2rem] overflow-hidden rounded-[26px] bg-[linear-gradient(135deg,var(--wash),var(--g100))] p-10">
          <Pill className="justify-self-start">Your first video</Pill>
          <h2 id="h-final" className="text-[clamp(2rem,4vw,3rem)] tracking-[-.045em]">Make your first video in a few minutes</h2>
          <CodeBlock code="vedit auto raw.mp4 --preset youtube" />
          <div className="flex min-w-0 flex-wrap gap-6 text-[15px] text-g500"><span>✓ No experience needed</span><span>✓ Your original is never changed</span></div>
        </div>
        <div {...reveal(120, true)} className="grid grid-cols-[minmax(0,1fr)] content-center gap-4 rounded-[26px] border border-g300 p-[2.2rem]">
          <h3 className="text-[1.5rem]">Get Vedit</h3>
          <p className="text-g500">Free, open source and MIT licensed.</p>
          <Btn href="#install">Install Vedit</Btn>
          <Btn ghost href={REPO} target="_blank" rel="noopener noreferrer">Star on GitHub ↗</Btn>
          <p className="text-[14px] text-g500">Roadmap, changelog and security policy live in the repository.</p>
        </div>
      </Wrap>
    </Section>
  );
}

/* Footer */
const footLink = "block py-[.22rem] text-[15px] text-g500 no-underline hover:text-ink max-lg:py-[.65rem]";
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

function FootCol({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div {...reveal(80)}>
      <h4 className="mb-4 text-[14px] tracking-normal">{title}</h4>
      <ul>{children}</ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="pt-16 pb-10">
      <Wrap>
        <div className="grid grid-cols-2 gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr] [&>*]:min-w-0">
          <div {...reveal(80)}>
            <a className={brand} href="#top"><img className="size-[27px]" src="favicon.svg" alt="" width={27} height={27} />Vedit</a>
            <p className="mt-4 max-w-[18rem] text-[15px] text-g500">An open-source AI video editor for creators.</p>
          </div>
          <FootCol title="Ways to start">{FOOT_CATEGORIES.map((c) => <li key={c}><a className={footLink} href="#make">{c}</a></li>)}</FootCol>
          <FootCol title="Vedit">
            <li><a className={footLink} href="#how">How it works</a></li>
            <li><a className={footLink} href="#studio">Studio</a></li>
            <li><a className={footLink} href="#install">Install</a></li>
            <li><a className={footLink} href="#faq">FAQ</a></li>
            <li><a className={footLink} href={`${REPO}/blob/main/CHANGELOG.md`} {...ext}>Changelog ↗</a></li>
          </FootCol>
          <FootCol title="Project">
            <li><a className={footLink} href={REPO} {...ext}>GitHub ↗</a></li>
            <li><a className={footLink} href={`${REPO}/issues`} {...ext}>Report an issue ↗</a></li>
            <li><a className={footLink} href={`${REPO}/blob/main/CONTRIBUTING.md`} {...ext}>Contributing ↗</a></li>
            <li><a className={footLink} href={`${REPO}/blob/main/docs/USAGE.md`} {...ext}>Usage guide ↗</a></li>
            <li><a className={footLink} href={`${REPO}/blob/main/SECURITY.md`} {...ext}>Security ↗</a></li>
          </FootCol>
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-g200 pt-6 text-[14px] text-g500">
          <div className="flex flex-wrap gap-[1.4rem]">
            <a className="no-underline" href={`${REPO}/blob/main/LICENSE`} {...ext}>MIT License</a>
            <span>© 2026 Angelito P. Decatoria III</span>
          </div>
        </div>
      </Wrap>
    </footer>
  );
}
