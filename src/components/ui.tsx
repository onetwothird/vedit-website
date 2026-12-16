import { useState, type ReactNode } from "react";

export function Arrow() {
  return <i aria-hidden="true">→</i>;
}

/** A code block with a copy button. `#` starts a muted comment. */
export function CodeBlock({ code }: { code: string }) {
  const [label, setLabel] = useState("Copy");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setLabel("Copied");
    } catch {
      setLabel("Press Ctrl+C");
    }
    setTimeout(() => setLabel("Copy"), 1600);
  };
  const lines = code.split("\n").map((line, i) => {
    const m = line.match(/^(.*?)(\s*#\s.*)$/);
    return (
      <span key={i}>
        {m ? (<>{m[1]}<span className="c">{m[2]}</span></>) : line}
        {"\n"}
      </span>
    );
  });
  return (
    <div className="code">
      <button className="copy" type="button" onClick={copy}>{label}</button>
      <pre><code>{lines}</code></pre>
    </div>
  );
}

export function SectionHead({ children, lead }: { children: ReactNode; lead?: ReactNode }) {
  return (
    <div className="center">
      <h2 className="t">{children}</h2>
      {lead && <p className="lead" style={{ marginTop: "1.2rem" }}>{lead}</p>}
    </div>
  );
}
