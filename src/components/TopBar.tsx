import { useEffect, useRef, useState } from "react";
import { NAV, REPO } from "../data";
import { useActiveSection } from "../hooks/useActiveSection";
import { Brand, GetVedit, Wrap, cx, ext } from "./ui";

const IDS = NAV.map((n) => n.id);

export function TopBar() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(IDS);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); button.current?.focus(); } };
    const wide = matchMedia("(min-width: 960px)");
    const close = () => setOpen(false);
    addEventListener("keydown", esc);
    wide.addEventListener("change", close);
    return () => { removeEventListener("keydown", esc); wide.removeEventListener("change", close); };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-page">
      <Wrap className="grid h-15 grid-cols-[1fr_auto] items-center gap-4 lg:grid-cols-[1fr_auto_1fr]">
        <Brand />
        <nav className="flex gap-1 max-lg:hidden" aria-label="Sections">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} aria-current={active === n.id ? "true" : undefined} className={cx("rounded-full px-3 py-1.5 text-[14px] no-underline transition-colors duration-200 hover:text-ink", active === n.id ? "bg-chip text-ink" : "text-body")}>{n.label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2 lg:justify-self-end">
          <GetVedit sm />
          <button ref={button} type="button" aria-expanded={open} aria-controls="menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)} className="grid size-11 cursor-pointer place-items-center rounded-control border border-line2 lg:hidden">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true"><path d={open ? "M6 6l12 12M18 6L6 18" : "M4 8h16M4 16h16"} /></svg>
          </button>
        </div>
      </Wrap>
      <nav id="menu" hidden={!open} aria-label="Menu" className="absolute inset-x-0 top-full border-b border-line bg-page lg:hidden">
        <Wrap className="py-3">
          {NAV.map((n) => <a key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)} className="block border-b border-line py-3.5 text-[17px] font-medium no-underline">{n.label}</a>)}
          <a href={REPO} {...ext} className="block py-3.5 text-[17px] font-medium no-underline">GitHub</a>
        </Wrap>
      </nav>
    </header>
  );
}
