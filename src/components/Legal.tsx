import { CONTACT, LEGAL, UPDATED, type LegalPage } from "../legal";
import { Band, Brand, Head, Wrap, cx, ext } from "./ui";

const PAGES = Object.keys(LEGAL) as LegalPage[];
const under = "font-medium underline decoration-line2 underline-offset-4 hover:decoration-ink";

/** Privacy, terms and delete-your-data. Each is a page of its own, one folder down, so links back start with "../". */
export function Legal({ page }: { page: LegalPage }) {
  const { title, lead, shortTitle, short, parts } = LEGAL[page];
  const steps = page === "delete-data";
  const List = steps ? "ol" : "ul";
  return (
    <>
      <a className="absolute top-2 -left-249.75 z-100 rounded-control bg-ink px-4 py-2 text-ink-inv focus:left-2" href="#main">Skip to content</a>
      <header className="border-b border-line bg-page">
        <Wrap className="flex h-15 items-center justify-between gap-4">
          <Brand href="../" root="../" />
          <a className="inline-flex min-h-11 items-center rounded-control px-3 text-[15px] text-body no-underline hover:text-ink" href="../">Back to the website</a>
        </Wrap>
      </header>
      <main id="main">
        <Wrap className="pt-14 pb-10 lg:pt-24 lg:pb-14">
          <h1 className="title text-[clamp(2.4rem,6vw,4.25rem)] leading-[1.02]">{title}</h1>
          <p className="mt-5 max-w-[46ch] text-[18px] leading-[1.55] text-body">{lead}</p>
          <p className="mt-4 text-[14.5px] text-muted">Last updated {UPDATED}</p>
        </Wrap>
        <Band tone="keep" className="!py-10 lg:!py-14" aria-labelledby="h-short">
          <div className="grid gap-x-16 gap-y-5 lg:grid-cols-[1fr_1.45fr]">
            <h2 id="h-short" className="title text-[clamp(1.5rem,3vw,2rem)] leading-[1.1]">{shortTitle}</h2>
            <List className={cx("grid gap-3 text-[17px] leading-[1.5]", steps && "list-decimal pl-5")}>{short.map((s) => <li key={s} className="max-w-[58ch]">{s}</li>)}</List>
          </div>
        </Band>
        <Wrap className="py-6 lg:py-10">
          {parts.map((p) => (
            <section key={p.title} className="grid gap-x-16 gap-y-3 border-line py-8 not-first:border-t lg:grid-cols-[1fr_1.45fr] lg:py-10">
              <h2 className="title text-[22px] leading-[1.2]">{p.title}</h2>
              <div className="grid max-w-[64ch] gap-4 text-[16.5px] leading-[1.65] text-body">
                {p.text.map((x) => <p key={x}>{x}</p>)}
                {p.links?.map(([label, href]) => <p key={href}><a className={cx(under, "text-ink")} href={href} {...(href.startsWith("http") ? ext : {})}>{label}</a></p>)}
              </div>
            </section>
          ))}
        </Wrap>
        <Band tone="soft" className="!py-12 lg:!py-16" aria-labelledby="h-write">
          <Head id="h-write" className="!mb-4">Write to us</Head>
          <a className={cx(under, "text-[18px] break-all")} href={`mailto:${CONTACT}${steps ? "?subject=Delete%20my%20Vedit%20account" : ""}`}>{CONTACT}</a>
        </Band>
      </main>
      <footer className="py-10">
        <Wrap className="flex flex-wrap items-center justify-between gap-x-10 gap-y-3">
          <nav aria-label="Legal" className="flex flex-wrap gap-x-6">
            {PAGES.map((p) => <a key={p} href={`../${p}/`} aria-current={p === page ? "page" : undefined} className={cx("inline-flex min-h-11 items-center text-[15px] no-underline hover:text-ink", p === page ? "font-medium text-ink" : "text-body")}>{LEGAL[p].title}</a>)}
          </nav>
          <p className="text-[14px] text-muted">© 2026 Angelito P. Decatoria III</p>
        </Wrap>
      </footer>
    </>
  );
}
