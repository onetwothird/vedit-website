import { useEffect, useState } from "react";
import { NAV_TOP, REPO } from "../data";
import { useActiveSection } from "../hooks/useActiveSection";

const IDS = ["intro", ...NAV_TOP.slice(1).map((n) => n.id)];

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
      <header className="topbar">
        <div className="topbar-in">
          <a className="brand" href="#top" aria-label="Vedit home"><img src="favicon.svg" alt="" width={27} height={27} />Vedit</a>
          <nav className="nav-links" aria-label="Sections">
            {NAV_TOP.map((n) => <a key={n.id} href={`#${n.id}`} className={active === n.id ? "on" : undefined}>{n.label}</a>)}
          </nav>
          <div className="bar-right">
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
