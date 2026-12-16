import { useState, type ReactNode } from "react";
import { CLAUDE_PROMPTS, COMMAND_INFO, COMMANDS, FAQ, FOOT_CATEGORIES, FREE_LIST, PIPE_STAGES, PRESET_INFO, PRESETS, REPO } from "../data";
import { useActiveStep } from "../hooks/useActiveStep";
import type { ThemeChoice } from "../hooks/useTheme";
import { Arrow, CodeBlock, SectionHead } from "./ui";

/* Get Vedit: price card + install tabs */
type Tab = "win" | "easy" | "manual" | "cli" | "claude";
const TABS: { id: Tab; label: string }[] = [
  { id: "win", label: "Windows, no code" }, { id: "easy", label: "easy.py" }, { id: "manual", label: "Manual" }, { id: "cli", label: "Command line" }, { id: "claude", label: "Claude Code" },
];

function InstallPane({ tab }: { tab: Tab }): ReactNode {
  switch (tab) {
    case "win": return (<>
      <ol>
        <li><b>Download.</b> On the GitHub page click <b>Code</b>, then <b>Download ZIP</b>, and extract it.</li>
        <li><b>Install.</b> Double-click <code>1_INSTALL.bat</code>. It installs Python, FFmpeg and the rest. Run it twice if it asks.</li>
        <li><b>Make a video.</b> Drag a video onto <code>2_MAKE_VIDEO.bat</code>. Pick where you’ll post it and your language.</li>
        <li><b>Done.</b> A folder opens with <code>myvideo_reels.mp4</code> next to your original.</li>
      </ol>
      <p className="muted" style={{ fontSize: 15 }}>If Windows says “Windows protected your PC”, click <b>More info</b>, then <b>Run anyway</b>. <a href={`${REPO}/blob/main/START_HERE.md`} target="_blank" rel="noopener noreferrer">Full guide ↗</a></p>
    </>);
    case "easy": return (<>
      <p className="muted" style={{ marginBottom: "1rem" }}>After installing (see Manual), run <code>easy.py</code>. It asks you to drag a video in, where you’ll post it and which language you speak, then makes the video. It works on Windows, macOS and Linux, and from the Run button in VS Code.</p>
      <CodeBlock code={"python easy.py       # Windows\npython3 easy.py      # macOS / Linux"} />
    </>);
    case "manual": return (<>
      <p className="muted" style={{ marginBottom: "1rem" }}>Needs Python 3.10 or newer and FFmpeg with <code>libass</code>.</p>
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
      <p className="muted" style={{ fontSize: 15 }}>Open a new terminal after installing FFmpeg so <code>PATH</code> refreshes. The first run downloads the speech model once (484 MB to 3 GB, depending on the model).</p>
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
      <p className="muted" style={{ marginBottom: "1rem" }}>Register Vedit as a <a href="https://docs.claude.com/en/docs/claude-code" target="_blank" rel="noopener noreferrer">Claude Code</a> skill once:</p>
      <CodeBlock code={`# macOS / Linux
mkdir -p ~/.claude/skills && ln -s "$(pwd)" ~/.claude/skills/vedit

# Windows (PowerShell, no admin needed)
New-Item -ItemType Directory -Force "$HOME\\.claude\\skills" | Out-Null
New-Item -ItemType Junction -Path "$HOME\\.claude\\skills\\vedit" -Target (Get-Location)`} />
      <p className="muted" style={{ marginBottom: ".6rem" }}>Then open Claude Code in your video folder and ask:</p>
      <ul style={{ paddingLeft: "1.1rem", display: "grid", gap: ".5rem", margin: 0 }}>{CLAUDE_PROMPTS.map((p) => <li key={p} className="muted">“{p}”</li>)}</ul>
    </>);
  }
}

export function Get() {
  const [tab, setTab] = useState<Tab>("win");
  return (
    <section className="s tint center" id="install" aria-labelledby="h-get">
      <div className="wrap">
        <SectionHead>Choose your <em>way in</em></SectionHead>
        <div className="price">
          <span className="pill fill">Available now</span>
          <h3 style={{ fontSize: "1.6rem", marginTop: "1rem" }}>Free and open source</h3>
          <div className="big"><b>$0</b><span className="muted">forever, MIT licensed</span></div>
          <p className="muted">No watermark, no account, no paid tiers.</p>
          <ul>{FREE_LIST.map((f) => <li key={f}><span aria-hidden="true">✓</span>{f}</li>)}</ul>
          <a className="btn" href="#install-steps">Choose how to install</a>
        </div>
        <div id="install-steps" style={{ paddingTop: "3rem" }}>
          <div className="tabs" role="tablist" aria-label="Install method">
            {TABS.map((t) => <button key={t.id} className="tab" role="tab" type="button" aria-selected={tab === t.id} onClick={() => setTab(t.id)}>{t.label}</button>)}
          </div>
          <div className="install" role="tabpanel"><InstallPane tab={tab} /></div>
        </div>
      </div>
    </section>
  );
}

/* Presets: a pinned card explains each preset as you scroll */
function ratio(shape: string): [number, number] {
  if (shape === "source") return [16, 9];
  const [w, h] = shape.split(":").map(Number);
  return [w, h];
}

function CaptionSample({ style }: { style: string }) {
  if (style === "none") return <span className="cap-sample none">no captions</span>;
  if (style === "box") return <span className="cap-sample box">THIS WHEN YOU START</span>;
  if (style === "pop") return <span className="cap-sample pop">NOBODY <b>TELLS</b> YOU</span>;
  return <span className="cap-sample clean">Nobody tells you this when you start.</span>;
}

export function Presets() {
  const { active, ref } = useActiveStep(PRESET_INFO.length);
  const p = PRESET_INFO[active];
  const [rw, rh] = ratio(p.shape);
  const box = rw >= rh ? { width: 120, height: Math.round((120 * rh) / rw) } : { height: 120, width: Math.round((120 * rw) / rh) };
  return (
    <section className="s" id="reference" aria-labelledby="h-presets">
      <div className="wrap">
        <SectionHead lead={<>Eight presets, one for each place you post. Scroll to see what each one changes. Run <code>vedit auto --list-presets</code> to see them in your terminal.</>}>
          A preset for <em>every platform</em>
        </SectionHead>
        <div className="scrolly">
          <div className="sticky-col">
            <div className="pcard" aria-live="polite">
              <div className="ptop"><span className="pill fill">preset</span><code>--preset {p.name}</code></div>
              <h3 className="pname">{p.name}</h3>
              <p className="muted">{p.use}</p>
              <div className="pgrid">
                <div>
                  <span className="plab">Shape</span>
                  <div className="pshape"><i style={box}>{p.shape === "source" ? "yours" : p.shape}</i></div>
                </div>
                <div>
                  <span className="plab">Longest pause kept</span>
                  <div className="pbar"><i style={{ width: `${Math.min(100, p.pause * 100)}%` }} /><em>{p.pause} s</em></div>
                  <small className="muted">{p.pauseNote || "pauses longer than this are cut"}</small>
                </div>
                <div>
                  <span className="plab">Captions</span>
                  <CaptionSample style={p.captions} />
                </div>
                <div>
                  <span className="plab">Loudness</span>
                  <div className="plufs">{p.loud}<small> LUFS</small></div>
                </div>
              </div>
            </div>
            <div className="progress" aria-hidden="true">{PRESET_INFO.map((x, i) => <i key={x.name} className={i === active ? "on" : undefined} />)}</div>
          </div>
          <div className="ssteps compact">
            {PRESET_INFO.map((x, i) => (
              <article key={x.name} ref={ref(i)} data-step={i} className={`sstep${i === active ? " on" : ""}`}>
                <h3 className="mono-h">{x.name}</h3>
                <p className="big">{x.use}</p>
                <p>{x.text}</p>
              </article>
            ))}
          </div>
        </div>
        <details className="more">
          <summary>Show the full preset table</summary>
          <div className="tbl-wrap">
            <table className="tbl">
              <thead><tr><th>Preset</th><th>Use for</th><th>Shape</th><th>Max pause</th><th>Captions</th><th>Loudness</th></tr></thead>
              <tbody>{PRESETS.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i}>{c}</td>)}</tr>)}</tbody>
            </table>
          </div>
        </details>
      </div>
    </section>
  );
}

/* Commands: the pipeline lights up the stage each command belongs to */
export function Commands() {
  const { active, ref } = useActiveStep(COMMAND_INFO.length);
  const cur = COMMAND_INFO[active];
  return (
    <section className="s tint" id="commands" aria-labelledby="h-commands">
      <div className="wrap">
        <SectionHead lead="Every command is one stage of the same pipeline. Scroll to see where each one fits.">
          The command line, <em>explained</em>
        </SectionHead>
        <div className="scrolly">
          <div className="sticky-col">
            <div className="pipe" aria-live="polite">
              <div className="pipe-head"><span className="label-sm">now showing</span><code>{cur.cmd}</code></div>
              <ol>
                {PIPE_STAGES.map((st, i) => (
                  <li key={st.name} className={cur.stages.includes(i) ? "lit" : undefined}>
                    <span className="node" aria-hidden="true" />
                    <div><b>{st.name}</b><p>{st.text}</p></div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <div className="ssteps compact">
            {COMMAND_INFO.map((c, i) => (
              <article key={c.cmd} ref={ref(i)} data-step={i} className={`sstep${i === active ? " on" : ""}`}>
                <code className="cmd">{c.cmd}</code>
                <p className="big">{c.text}</p>
              </article>
            ))}
          </div>
        </div>
        <details className="more">
          <summary>Show the full command table</summary>
          <div className="tbl-wrap">
            <table className="tbl">
              <thead><tr><th>Command</th><th>What it does</th></tr></thead>
              <tbody>{COMMANDS.map(([c, d]) => <tr key={c}><td>{c}</td><td>{d}</td></tr>)}</tbody>
            </table>
          </div>
        </details>
      </div>
    </section>
  );
}

/* FAQ */
export function Faq() {
  return (
    <section className="s tint faq" id="faq" aria-labelledby="h-faq">
      <div className="wrap">
        <div className="faq-head">
          <h2 className="t" id="h-faq">FAQ</h2>
          <a className="link-arrow" href={`${REPO}/issues`} target="_blank" rel="noopener noreferrer">Ask a question <Arrow /></a>
        </div>
        {FAQ.map((f) => (
          <details key={f.q}><summary>{f.q}<i aria-hidden="true">+</i></summary><p>{f.a}</p></details>
        ))}
      </div>
    </section>
  );
}

/* Final CTA */
export function FinalCta() {
  return (
    <section className="s" aria-labelledby="h-final">
      <div className="wrap final">
        <div className="big">
          <span className="pill" style={{ justifySelf: "start" }}>Your first video</span>
          <h2 id="h-final">Make your first video in a few minutes</h2>
          <CodeBlock code="vedit auto raw.mp4 --preset youtube" />
          <div className="ticks-row"><span>✓ No experience needed</span><span>✓ Your original is never changed</span></div>
        </div>
        <div className="side">
          <h3>Get Vedit</h3>
          <p className="muted">Free, open source and MIT licensed.</p>
          <a className="btn" href="#install">Install Vedit</a>
          <a className="btn ghost" href={REPO} target="_blank" rel="noopener noreferrer">Star on GitHub ↗</a>
          <p className="fine">Roadmap, changelog and security policy live in the repository.</p>
        </div>
      </div>
    </section>
  );
}

/* Footer */
export function Footer({ theme, setTheme }: { theme: ThemeChoice; setTheme: (t: ThemeChoice) => void }) {
  const dark = theme === "dark" || (theme === "system" && matchMedia("(prefers-color-scheme: dark)").matches);
  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <a className="brand" href="#top"><img src="favicon.svg" alt="" width={27} height={27} />Vedit</a>
            <p className="tagline">An open-source AI video editor for creators.</p>
          </div>
          <div>
            <h4>Ways to start</h4>
            <ul>{FOOT_CATEGORIES.map((c) => <li key={c}><a href="#make">{c}</a></li>)}</ul>
          </div>
          <div>
            <h4>Vedit</h4>
            <ul>
              <li><a href="#how">How it works</a></li>
              <li><a href="#studio">Studio</a></li>
              <li><a href="#install">Install</a></li>
              <li><a href="#faq">FAQ</a></li>
              <li><a href={`${REPO}/blob/main/CHANGELOG.md`} target="_blank" rel="noopener noreferrer">Changelog ↗</a></li>
            </ul>
          </div>
          <div>
            <h4>Project</h4>
            <ul>
              <li><a href={REPO} target="_blank" rel="noopener noreferrer">GitHub ↗</a></li>
              <li><a href={`${REPO}/issues`} target="_blank" rel="noopener noreferrer">Report an issue ↗</a></li>
              <li><a href={`${REPO}/blob/main/CONTRIBUTING.md`} target="_blank" rel="noopener noreferrer">Contributing ↗</a></li>
              <li><a href={`${REPO}/blob/main/docs/USAGE.md`} target="_blank" rel="noopener noreferrer">Usage guide ↗</a></li>
              <li><a href={`${REPO}/blob/main/SECURITY.md`} target="_blank" rel="noopener noreferrer">Security ↗</a></li>
            </ul>
          </div>
        </div>
        <div className="foot-bar">
          <div className="l">
            <a href={`${REPO}/blob/main/LICENSE`} target="_blank" rel="noopener noreferrer">MIT License</a>
            <span>© 2026 Angelito P. Decatoria III</span>
          </div>
          <button className="theme-btn" type="button" onClick={() => setTheme(dark ? "light" : "dark")} aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}>{dark ? "Light mode" : "Dark mode"}</button>
        </div>
      </div>
    </footer>
  );
}
