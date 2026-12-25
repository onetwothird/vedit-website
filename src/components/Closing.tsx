import { useRef, type ReactNode } from "react";
import { FAQ, NEWS, OUTPUT_FILES, PROMISES, REPO, VERSION } from "../data";
import { Clip, usePlayback } from "./Footage";
import { Btn, Brand, GetVedit, Head, Band, Wrap, cx, ext } from "./ui";

export function Output() {
  return (
    <Band tone="keep" aria-labelledby="h-output">
      <div className="grid gap-x-16 gap-y-10 lg:grid-cols-2">
        <div>
          <Head id="h-output" className="lg:mb-8">Your footage stays yours</Head>
          <ul className="grid gap-5">
            {PROMISES.map(([a, b]) => <li key={a} className="text-[17px] leading-[1.55]"><span className="font-semibold">{a}</span> <span className="text-ink/80">{b}</span></li>)}
          </ul>
        </div>
        <figure className="self-end">
          <ul className="overflow-hidden rounded-card bg-panel">
            {OUTPUT_FILES.map((f) => (
              <li key={f.name} className={cx("flex flex-wrap items-baseline justify-between gap-x-6 border-line px-5 py-4 not-first:border-t", f.from && "bg-white/60")}>
                <span className="font-mono text-[15px]">{f.name}</span><span className="text-[14.5px] text-muted">{f.note}</span>
              </li>
            ))}
          </ul>
          <figcaption className="mt-3 text-[14px] text-ink/75">The folder after <code>vedit auto raw.mp4 --preset youtube</code></figcaption>
        </figure>
      </div>
    </Band>
  );
}

export function News() {
  return (
    <Band aria-labelledby="h-news">
      <div className="grid gap-x-16 lg:grid-cols-[1fr_1.45fr]">
        <div>
          <Head id="h-news" className="lg:mb-6">New in {VERSION}</Head>
          <a className="mb-8 inline-block text-[16px] font-medium underline decoration-line2 underline-offset-4 hover:decoration-ink" href={`${REPO}/blob/main/CHANGELOG.md`} {...ext}>Read the full changelog</a>
        </div>
        <ul>{NEWS.map((n) => <li key={n} className="border-t border-line py-3.5 text-[16.5px] leading-[1.5] last:border-b">{n}</li>)}</ul>
      </div>
    </Band>
  );
}

export function Faq() {
  return (
    <Band id="faq" aria-labelledby="h-faq">
      <div className="grid gap-x-16 lg:grid-cols-[1fr_1.45fr]">
        <div>
          <Head id="h-faq" className="lg:mb-6">Questions</Head>
          <a className="mb-8 inline-block text-[16px] font-medium underline decoration-line2 underline-offset-4 hover:decoration-ink" href={`${REPO}/issues`} {...ext}>Ask one on GitHub</a>
        </div>
        <div>
          {FAQ.map((f) => (
            <details key={f.q} className="group border-t border-line last:border-b">
              <summary className="flex cursor-pointer list-none items-baseline justify-between gap-6 py-4 text-[17px] font-medium [&::-webkit-details-marker]:hidden">
                {f.q}<span className="title text-[20px] leading-none text-muted transition-[rotate] duration-200 group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <p className="max-w-[62ch] pb-5 text-[16px] leading-[1.6] text-body">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Band>
  );
}

export function FinalCta() {
  const root = useRef<HTMLElement>(null);
  usePlayback(root);
  return (
    <section ref={root} className="on-dark relative grid min-h-[32rem] items-end overflow-hidden bg-night lg:min-h-[42rem]" aria-labelledby="h-final">
      <Clip name="vlog" className="absolute inset-0 size-full object-cover" />
      <div className="relative bg-linear-to-t from-black/85 via-black/50 to-transparent pt-48 pb-12 lg:pb-20"><Wrap>
        <h2 id="h-final" className="title text-[clamp(2.4rem,6vw,4.5rem)] leading-[1.02] text-white">Make your first video</h2>
        <div className="mt-7 flex flex-wrap gap-3">
          <GetVedit light /><Btn className="border-white/70 bg-transparent text-white hover:bg-white/15" href={REPO} {...ext}>Star on GitHub</Btn>
        </div>
      </Wrap></div>
    </section>
  );
}

const link = "block py-1 text-[15px] text-body no-underline hover:text-ink max-lg:py-2.5";
function Col({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <h3 className="mb-2 text-[15px] font-semibold">{title}</h3>
      <ul>{links.map(([t, href]) => <li key={t}><a className={link} href={href} {...(href.startsWith("http") ? ext : {})}>{t}</a></li>)}</ul>
    </div>
  );
}

export function Footer(): ReactNode {
  const file = (f: string) => `${REPO}/blob/main/${f}`;
  return (
    <footer className="pt-14 pb-10">
      <Wrap>
        <div className="grid grid-cols-2 gap-10 lg:grid-cols-[2fr_1fr_1fr]">
          <div className="max-lg:col-span-2"><Brand /><p className="mt-3 max-w-[34ch] text-[15px] text-body">The open-source AI video editor for creators.</p></div>
          <Col title="Vedit" links={[["What you can make", "#make"], ["How it works", "#how"], ["Install", "#install"], ["Questions", "#faq"], ["All releases", `${REPO}/releases`]]} />
          <Col title="Project" links={[["GitHub", REPO], ["Usage guide", file("docs/USAGE.md")], ["Report an issue", `${REPO}/issues`], ["Contributing", file("CONTRIBUTING.md")], ["Security", file("SECURITY.md")], ["Privacy policy", "privacy/"], ["Terms of use", "terms/"]]} />
        </div>
        <p className="mt-10 text-[14px] text-muted">© 2026 Angelito P. Decatoria III. Released under the <a href={file("LICENSE")} {...ext}>MIT License</a>. Footage and photos from <a href="https://www.pexels.com" {...ext}>Pexels</a>. The people shown are not connected to Vedit.</p>
      </Wrap>
    </footer>
  );
}
