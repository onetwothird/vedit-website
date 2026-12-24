import { useState, type KeyboardEvent, type ReactNode } from "react";
import { CLAUDE_PROMPTS, INSTALLER, REPO, VERSION } from "../data";
import { Btn, CodeBlock, Head, Band, cx, ext } from "./ui";

const TABS = [
  { id: "studio", label: "Desktop app" }, { id: "drag", label: "Drag and drop" }, { id: "cli", label: "Command line" }, { id: "claude", label: "Claude Code" },
] as const;
type Tab = (typeof TABS)[number]["id"];

const steps = "mb-6 grid list-decimal gap-3 pl-5 text-[16.5px] leading-[1.6] text-body marker:text-muted [&_b]:font-semibold [&_b]:text-ink [&_code]:text-[.92em] [&_code]:text-ink";
const para = "mb-4 text-[16px] leading-[1.6] text-body [&_code]:text-[.92em] [&_code]:text-ink [&_b]:font-semibold [&_b]:text-ink";
const guard = <p className={para}>If Windows says “Windows protected your PC”, click <b>More info</b>, then <b>Run anyway</b>. The installer isn’t signed yet, so Windows doesn’t know it.</p>;

const PANES: Record<Tab, ReactNode> = {
  studio: <>
    <ol className={steps}>
      <li><b>Download the installer.</b> It is one file with everything inside.</li>
      <li><b>Run it.</b> It doesn’t need an administrator.</li>
      <li><b>Open Vedit Studio and drop in a video.</b> The first time, it downloads the speech model.</li>
    </ol>
    <div className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-3"><Btn href={INSTALLER.url}>Download for Windows</Btn><span className="text-[14.5px] text-muted">Version {VERSION}, {INSTALLER.size}</span></div>
    {guard}
    <p className={para}>On a Mac or Linux, use the command line, or <a href={`${REPO}#option-c-vedit-studio-desktop-app`} {...ext}>run the app from its source</a>.</p>
  </>,
  drag: <>
    <p className={para}>No app and no typing: drag a video onto a file and get a finished one back. For Windows.</p>
    <ol className={steps}>
      <li><b>Download.</b> On the <a href={REPO} {...ext}>GitHub page</a> click <b>Code</b>, then <b>Download ZIP</b>, and extract it.</li>
      <li><b>Install.</b> Double-click <code>1_INSTALL.bat</code>. It installs Python, FFmpeg and the rest. Run it again if it asks.</li>
      <li><b>Make a video.</b> Drag a video onto <code>2_MAKE_VIDEO.bat</code>, then pick where you’ll post it and your language.</li>
    </ol>
    <p className={para}>A folder opens with the finished video next to your original. <a href={`${REPO}/blob/main/START_HERE.md`} {...ext}>Read the full guide</a>.</p>
  </>,
  cli: <>
    <p className={para}>For Windows, macOS and Linux. Needs Python 3.10 or newer, and FFmpeg with <code>libass</code>.</p>
    <CodeBlock code={`# 1. FFmpeg
winget install Gyan.FFmpeg      # Windows
brew install ffmpeg             # macOS
sudo apt install ffmpeg         # Debian / Ubuntu

# 2. Vedit
git clone ${REPO}.git
cd vedit
pip install -e ".[all]"
vedit doctor                    # should end with "ready"`} />
    <p className={para}>Then make a video:</p>
    <CodeBlock code={`vedit auto raw.mp4 --preset youtube
vedit auto raw.mp4 --preset shorts                      # vertical, fast, animated captions
vedit auto *.mp4 --preset tiktok                        # a whole folder
vedit auto raw.mp4 --preset youtube --formats 9:16,1:1  # one edit, three shapes`} />
    <p className={para}>Open a new terminal after installing FFmpeg so it is found. The first run downloads the speech model once (484 MB to 3 GB). Prefer questions to commands? Run <code>python easy.py</code>.</p>
  </>,
  claude: <>
    <p className={para}>Install the command line first. Then add Vedit to <a href="https://docs.claude.com/en/docs/claude-code" {...ext}>Claude Code</a> as a skill, once, from the <code>vedit</code> folder:</p>
    <CodeBlock code={`# macOS / Linux
mkdir -p ~/.claude/skills && ln -s "$(pwd)" ~/.claude/skills/vedit

# Windows (PowerShell, no admin needed)
New-Item -ItemType Directory -Force "$HOME\\.claude\\skills" | Out-Null
New-Item -ItemType Junction -Path "$HOME\\.claude\\skills\\vedit" -Target (Get-Location)`} />
    <p className={para}>Open Claude Code in your video folder and say what you want:</p>
    <ul className="grid gap-3">{CLAUDE_PROMPTS.map((p) => <li key={p} className="border-t border-line pt-3 text-[16px] leading-[1.55] text-body">“{p}”</li>)}</ul>
  </>,
};

export function Install() {
  const [tab, setTab] = useState<Tab>("studio");
  /** Arrow keys, Home and End move between tabs. */
  const onKey = (e: KeyboardEvent) => {
    const i = TABS.findIndex((t) => t.id === tab), n = TABS.length;
    const next = { ArrowRight: (i + 1) % n, ArrowDown: (i + 1) % n, ArrowLeft: (i + n - 1) % n, ArrowUp: (i + n - 1) % n, Home: 0, End: n - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setTab(TABS[next].id);
    document.getElementById(`tab-${TABS[next].id}`)?.focus();
  };
  return (
    <Band id="install" aria-labelledby="h-install">
        <Head id="h-install" lead="Four ways in, one engine. Start with the desktop app if you are not sure.">Install Vedit</Head>
        <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_2.6fr] lg:gap-6">
          <div className="flex gap-1 max-lg:flex-wrap lg:flex-col" role="tablist" aria-label="Ways to install" onKeyDown={onKey}>
            {TABS.map((t) => (
              <button
                key={t.id} id={`tab-${t.id}`} type="button" role="tab" aria-selected={tab === t.id} aria-controls="install-panel" tabIndex={tab === t.id ? 0 : -1} onClick={() => setTab(t.id)}
                className={cx("cursor-pointer rounded-control border px-3.5 py-2.5 text-left text-[16px] font-medium transition-colors duration-150 max-lg:min-h-11", tab === t.id ? "border-transparent bg-chip text-ink" : "border-transparent text-muted hover:text-ink max-lg:border-line")}
              >{t.label}</button>
            ))}
          </div>
          <div id="install-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} className="min-w-0 rounded-card bg-chip p-6 lg:min-h-[27rem] lg:p-8">{PANES[tab]}</div>
        </div>
    </Band>
  );
}
