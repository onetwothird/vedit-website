import { useState } from "react";
import { CHANGELOG, CHECKS, PROMISES, RUN_WAYS, SHOTS } from "../data";
import { Arrow, SectionHead } from "./ui";

/* Studio carousel */
export function Studio() {
  const [i, setI] = useState(0);
  const s = SHOTS[i];
  return (
    <section className="s" id="studio" aria-labelledby="h-studio">
      <div className="wrap">
        <div className="split">
          <div>
            <h2 className="t" id="h-studio">Edit in <em>Vedit Studio</em></h2>
            <p className="lead" style={{ margin: "1.2rem 0 1.6rem" }}>The same engine, with a screen. A Windows installer, dark and light themes, and a guided tour on every screen.</p>
            <a className="btn" href="#install">Get Vedit Studio</a>
          </div>
          <div className="carousel" role="region" aria-roledescription="carousel" aria-label="Screens from Vedit Studio">
            <div className="shot"><img src={s.src} alt={`Vedit Studio: ${s.caption.split(".")[0]}`} width={1440} height={900} /></div>
            <p className="shot-cap" aria-live="polite">{s.caption}</p>
            <div className="carousel-ctrl">
              <button className="round" type="button" aria-label="Previous screen" disabled={i === 0} onClick={() => setI(i - 1)}>←</button>
              <div className="dots">
                {SHOTS.map((x, n) => <button key={x.key} type="button" aria-label={`Show screen ${n + 1}: ${x.tab}`} aria-current={n === i} onClick={() => setI(n)} />)}
              </div>
              <button className="round" type="button" aria-label="Next screen" disabled={i === SHOTS.length - 1} onClick={() => setI(i + 1)}>→</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* What it handles */
export function Handles() {
  return (
    <section className="s tint" aria-labelledby="h-handles">
      <div className="wrap">
        <div className="split rev">
          <div className="shot"><img src="images/pick.png" alt="Vedit Studio listing clips ranked best first with scores" width={1440} height={900} loading="lazy" /></div>
          <div>
            <h2 className="t" id="h-handles">Edits it handles <em>for you</em></h2>
            <p className="lead" style={{ marginTop: "1.2rem" }}>The slow, repetitive parts of an edit, done before you open the timeline:</p>
            <ul className="checks">
              {CHECKS.map((c) => <li key={c}><span className="tick" aria-hidden="true">✓</span>{c}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Ways to run it */
export function Ways() {
  return (
    <section className="s" aria-labelledby="h-ways">
      <div className="wrap">
        <div className="split">
          <div>
            <h2 className="t" id="h-ways">Run it <em>your way</em></h2>
            <p className="lead" style={{ margin: "1.2rem 0 1.6rem" }}>Desktop app, one command, a Claude Code skill or a browser build. They share one engine, so an edit made in one opens in another.</p>
            <a className="link-arrow" href="#install">See how to install <Arrow /></a>
          </div>
          <div className="ways">
            {RUN_WAYS.map((w) => (
              <article className="card" key={w.title}>
                <span className="pill">{w.tag}</span>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* Three feature cards */
export function Trio() {
  return (
    <section className="s tint" aria-labelledby="h-trio">
      <div className="wrap">
        <SectionHead>Edits designed for <em>real videos</em></SectionHead>
        <div className="trio">
          <article className="card">
            <h3>Cuts land on word boundaries</h3>
            <p>Dead air, “um”s and flubbed takes go, and the last take stays. A word is never cut in half.</p>
            <div className="vis" aria-hidden="true">
              Nobody <span className="w cut">um</span> tells you this when you start. The first year is <span className="w cut">uh,</span> like, brutal.
            </div>
          </article>
          <article className="card">
            <h3>Captions that match the export</h3>
            <p>Word-by-word styles in ten bundled fonts, so the preview looks exactly like the render.</p>
            <div className="vis cap-demo" aria-hidden="true">
              <span>Nobody <b>tells</b> you</span>
              <span className="box">this when you start</span>
              <span className="kar">first year is brutal</span>
            </div>
          </article>
          <article className="card">
            <h3>One edit, every platform</h3>
            <p>Any shape from 1:3 to 3:1, 480p to 4K. Crop, blur or pad, and the preview matches the export.</p>
            <div className="vis ratio" aria-hidden="true">
              <i style={{ width: 84, height: 47 }}>16:9</i>
              <i style={{ width: 47, height: 84 }}>9:16</i>
              <i style={{ width: 60, height: 60 }}>1:1</i>
              <i style={{ width: 54, height: 67 }}>4:5</i>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

/* Output, shown as a card */
export function Output() {
  return (
    <section className="s center" id="output" aria-labelledby="h-out">
      <div className="wrap">
        <h2 className="t" id="h-out">Want to see what you get?<br /><em>Open the folder.</em></h2>
        <div className="cert">
          <div className="brand"><img src="favicon.svg" alt="" width={26} height={26} />Vedit</div>
          <div className="kicker">Output</div>
          <div className="name">raw_youtube.mp4</div>
          <p style={{ opacity: 0.8, fontSize: 15 }}>rendered from <code>raw.mp4</code> with <code>--preset youtube</code>. The original is never modified.</p>
          <div className="rows">
            <div><span>Subtitles</span><span>raw_youtube.srt</span></div>
            <div><span>Working files</span><span>raw.edit/</span></div>
            <div><span>Chapters</span><span>from the timeline</span></div>
            <div><span>Loudness</span><span>−14 LUFS</span></div>
          </div>
        </div>
        <a className="link-arrow" href="#install">Run your first edit <Arrow /></a>
      </div>
    </section>
  );
}

/* Promise */
export function PromiseCard() {
  return (
    <section className="s tint" aria-labelledby="h-promise">
      <div className="wrap">
        <span className="promise-tag">✓ The <b>Vedit</b> promise</span>
        <div className="promise">
          <div className="img"><img src="images/framing.png" alt="Vedit Studio framing a clip for a vertical platform" width={1440} height={900} loading="lazy" /></div>
          <div className="body">
            <h2 id="h-promise">We believe your footage stays yours. So we keep it simple.</h2>
            <div className="items">
              {PROMISES.map((p, i) => <div key={p}><b>{i + 1}</b><p>{p}</p></div>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Changelog marquee */
export function Changelog() {
  const half = Math.ceil(CHANGELOG.length / 2);
  const rows = [CHANGELOG.slice(0, half), CHANGELOG.slice(half)];
  return (
    <section className="s" aria-labelledby="h-log">
      <div className="wrap center">
        <h2 className="t" id="h-log">What’s new <em>in 0.3.0</em></h2>
        <p className="lead" style={{ marginTop: "1.2rem" }}>Straight from the changelog. Hover to pause.</p>
      </div>
      <div className="say" aria-label="Changelog highlights">
        {rows.map((r, ri) => (
          <div className={`row${ri ? " b" : ""}`} key={ri}>
            {[...r, ...r].map((t, i) => <div className="note" key={i} aria-hidden={i >= r.length}>{t}<small>v0.3.0</small></div>)}
          </div>
        ))}
      </div>
    </section>
  );
}
