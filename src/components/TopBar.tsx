import { useEffect, useState } from "react";
import { NAV_TOP, REPO } from "../data";
import { useActiveSection } from "../hooks/useActiveSection";
import { Btn, brand, cx } from "./ui";

const IDS = ["intro", ...NAV_TOP.slice(1).map((n) => n.id)];

const iconBtn = "inline-flex size-11 cursor-pointer items-center justify-center rounded-[10px] border border-g300";

const MenuIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10" /></svg>
);
const CloseIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
);

export function TopBar() {
  const [open, setOpen] = useState(false);
  const { active, progress } = useActiveSection(IDS);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-g200 bg-[color-mix(in_srgb,var(--bg)_86%,transparent)] backdrop-blur-[14px] transition-[background,border-color] duration-500">
        <div className="mx-auto flex h-[3.6rem] w-[min(1240px,calc(100%_-_1.5rem))] items-center justify-between gap-4 min-[1700px]:w-[min(1380px,calc(100%_-_3rem))]">
          <a className={brand} href="#top" aria-label="Vedit home"><img className="size-[27px]" src="favicon.svg" alt="" width={27} height={27} />Vedit</a>
          <nav className="flex gap-[.2rem] max-lg:hidden" aria-label="Sections">
            {NAV_TOP.map((n) => (
              <a key={n.id} href={`#${n.id}`} className={cx("rounded-lg px-[.8rem] py-[.4rem] text-[14.5px] no-underline transition-colors duration-200 hover:text-ink", active === n.id ? "bg-g100 text-ink" : "text-g500")}>{n.label}</a>
            ))}
          </nav>
          <div className="flex items-center gap-[.6rem] max-[520px]:gap-[.4rem]">
            <Btn sm href="#install" className="max-[360px]:hidden">Install</Btn>
            <button className={cx(iconBtn, "lg:hidden")} type="button" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}><MenuIcon /></button>
          </div>
        </div>
        <div className="pointer-events-none absolute bottom-[-1px] left-0 h-0.5 w-full" aria-hidden="true">
          <i className="block h-full origin-left bg-cut" style={{ transform: `scaleX(${progress})` }} />
        </div>
      </header>
      <div className={cx("fixed inset-0 z-60 flex-col gap-[.2rem] bg-bg p-5", open ? "flex" : "hidden")} role="dialog" aria-modal="true" aria-label="Menu" hidden={!open}>
        <div className="mb-4 flex items-center justify-between">
          <span className={brand}><img className="size-[27px]" src="favicon.svg" alt="" width={27} height={27} />Vedit</span>
          <button className={iconBtn} type="button" aria-label="Close menu" onClick={() => setOpen(false)}><CloseIcon /></button>
        </div>
        {[...NAV_TOP.map((n) => ({ href: `#${n.id}`, label: n.label, ext: false })), { href: REPO, label: "GitHub ↗", ext: true }].map((l) => (
          <a
            key={l.href}
            href={l.href}
            {...(l.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            onClick={() => setOpen(false)}
            className="border-b border-g200 py-[.45rem] font-display text-[2.2rem] leading-[1.1] font-bold tracking-[-.04em] no-underline max-lg:min-h-11"
          >{l.label}</a>
        ))}
      </div>
    </>
  );
}
