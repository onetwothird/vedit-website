import { useEffect, useRef, useState } from "react";
import { LANGUAGE_FACTS } from "../data";
import { LANGUAGES } from "../languages";
import { Clip, usePlayback } from "./Footage";
import { Band, Head, cx } from "./ui";

/** What the clip goes through by itself: ten ways of writing, so the list shows what it means. */
const TOUR = ["ja", "ar", "es", "hi", "ko", "el", "th", "zh", "uk", "he"].map((c) => LANGUAGES.findIndex(([code]) => code === c));
const EACH_MS = 1700;

/** Every language as one transcript. The lit one is the caption on the clip, in its own writing. */
export function Languages() {
  const root = useRef<HTMLDivElement>(null);
  const playing = usePlayback(root);
  const [stop, setStop] = useState(0);
  const [pointed, setPointed] = useState<number | null>(null);
  useEffect(() => {
    if (!playing || pointed !== null) return;
    const id = setInterval(() => setStop((n) => (n + 1) % TOUR.length), EACH_MS);
    return () => clearInterval(id);
  }, [playing, pointed]);
  const at = pointed ?? TOUR[stop];
  const [code, , own] = LANGUAGES[at];

  return (
    <Band id="languages" aria-labelledby="h-languages">
      <Head id="h-languages" lead="Choose the language you speak in the video. Mixing English and Filipino has its own setting, Taglish.">It understands 100 languages</Head>
      <div ref={root} className="grid items-start gap-8 lg:grid-cols-[1fr_20rem] lg:gap-14">
        <ul
          className="-mx-1.5 lg:-mx-2 flex flex-wrap text-[clamp(1rem,1.5vw,1.2rem)] leading-tight font-medium max-lg:order-2"
          onPointerLeave={() => setPointed(null)}
        >
          {LANGUAGES.map(([, name], i) => (
            <li
              key={name} onPointerEnter={() => setPointed(i)} onPointerDown={() => setPointed(i)}
              className={cx("rounded-chip px-1.5 py-1 lg:px-2 lg:py-1.5", i === at && "bg-keep")}
            >{name}</li>
          ))}
        </ul>
        <div className="@container-size relative aspect-4/5 overflow-hidden rounded-card bg-night max-lg:aspect-16/10 lg:sticky lg:top-24" aria-hidden="true">
          <Clip name="vlog" className="absolute inset-0 size-full object-cover" />
          <div className="absolute inset-x-[6%] bottom-[14%] text-center">
            <span
              lang={code} dir="auto"
              className={cx("cap inline-block text-[min(15cqmin,3.4rem)]", code === "ka" && "normal-case")}
            >{own}</span>
          </div>
        </div>
      </div>
      <dl className="mt-10 grid gap-x-12 lg:grid-cols-3">
        {LANGUAGE_FACTS.map(([what, how]) => (
          <div key={what} className="border-t border-line py-3.5">
            <dt className="font-semibold">{what}</dt>
            <dd className="text-[15.5px] text-body">{how}</dd>
          </div>
        ))}
      </dl>
    </Band>
  );
}
