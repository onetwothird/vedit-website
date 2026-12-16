import { useEffect, useState } from "react";
import { NAV_TOP, REPO } from "../data";
import { useActiveSection } from "../hooks/useActiveSection";
import type { ThemeChoice } from "../hooks/useTheme";

const IDS = ["intro", ...NAV_TOP.slice(1).map((n) => n.id)];

function ThemeIcon({ theme }: { theme: ThemeChoice }) {
  if (theme === "light") return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>;
  if (theme === "dark") return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z" /></svg>;
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 3a9 9 0 0 0 0 18Z" fill="currentColor" /></svg>;
}

export function TopBar({ theme, setTheme }: { theme: ThemeChoice; setTheme: (t: ThemeChoice) => void }) {
  const [open, setOpen] = useState(false);
  const { active, progress } = useActiveSection(IDS);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, [open]);

  const isDark = theme === "dark" || (theme === "system" && matchMedia("(prefers-color-scheme: dark)").matches);
  const next = () => setTheme(isDark ? "light" : "dark");

  return (
    <>
      <header className="topbar">
        <div className="topbar-in">
          <a className="brand" href="#top" aria-label="Vedit home"><img src="favicon.svg" alt="" width={27} height={27} />Vedit</a>
          <nav className="nav-links" aria-label="Sections">
            {NAV_TOP.map((n) => <a key={n.id} href={`#${n.id}`} className={active === n.id ? "on" : undefined}>{n.label}</a>)}
          </nav>
          <div className="bar-right">
            <button className="icon-btn round-btn" type="button" onClick={next} aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"} title={isDark ? "Switch to light mode" : "Switch to dark mode"}><ThemeIcon theme={isDark ? "dark" : "light"} /></button>
            <a className="btn sm" href="#install">Install</a>
            <button className="icon-btn menu-btn" type="button" aria-expanded={open} onClick={() => setOpen(true)}>Menu</button>
          </div>
        </div>
        <div className="scrub" aria-hidden="true"><i style={{ transform: `scaleX(${progress})` }} /></div>
      </header>
      <div className={`sheet${open ? " open" : ""}`} role="dialog" aria-modal="true" aria-label="Menu" hidden={!open}>
        <div className="top">
          <span className="brand"><img src="favicon.svg" alt="" width={27} height={27} />Vedit</span>
          <button className="icon-btn" type="button" onClick={() => setOpen(false)}>Close</button>
        </div>
        {NAV_TOP.map((n) => <a key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)}>{n.label}</a>)}
        <a href={REPO} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>GitHub ↗</a>
      </div>
    </>
  );
}
