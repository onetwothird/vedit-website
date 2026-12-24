import { HOW_STEPS } from "../data";
import { useActiveStep } from "../hooks/useActiveStep";
import { Scrolly, Step, stepText, stepTitle } from "./Steps";
import { Head, Band, cx } from "./ui";

/** The four steps as they stand in the app's top bar. */
function Stepper({ active }: { active: number }) {
  return (
    <ol className="mb-4 flex items-center gap-1 text-[14px] text-muted max-sm:justify-between" aria-hidden="true">
      {HOW_STEPS.map((s, i) => (
        <li key={s.title} className="flex items-center gap-1">
          {i > 0 && <span className={cx("h-px w-4 transition-colors duration-300", i <= active ? "bg-ink" : "bg-line2")} />}
          <span className={cx("flex items-center gap-2 rounded-full py-1.5 pr-3 pl-2 transition-colors duration-300 max-sm:pr-2", i === active && "bg-chip text-ink")}>
            <span className={cx("title grid size-5 place-items-center rounded-full text-[11px]", i === active ? "bg-ink text-ink-inv" : i < active ? "bg-line2 text-ink" : "border border-line2")}>{i + 1}</span>
            <span className={cx(i !== active && "max-sm:hidden")}>{s.title}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}

export function How() {
  const { active, ref } = useActiveStep(HOW_STEPS.length);
  return (
    <Band id="how" aria-labelledby="h-how">
        <Head id="h-how" lead="Four steps in Vedit Studio, the desktop app. The command line follows the same ones.">How an edit works</Head>
        <Scrolly pinned={<>
          <Stepper active={active} />
          <div className="relative aspect-[16/10] overflow-hidden rounded-card border border-line2 bg-chip">
            {HOW_STEPS.map((s, i) => (
              <div key={s.shot} aria-hidden={i !== active} className={cx("absolute inset-0 transition-opacity duration-300", i === active ? "opacity-100" : "opacity-0")}><img src={`images/${s.shot}-light.webp`} alt={s.alt} width={1440} height={900} loading="lazy" className="size-full object-cover" /></div>
            ))}
          </div>
        </>}>
          {HOW_STEPS.map((s, i) => (
            <Step key={s.title} ref={ref(i)} data-step={i} on={i === active}>
              <h3 className={stepTitle}><span className="sr-only">{s.title}: </span>{s.text}</h3>
              <p className={stepText}>{s.detail}</p>
            </Step>
          ))}
        </Scrolly>
    </Band>
  );
}
