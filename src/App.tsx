import { Hero } from "./components/Hero";
import { BuiltOn, How, Make, Personas, Project, Speed, Why } from "./components/SectionsA";
import { Changelog, Handles, Output, PromiseCard, Studio, Trio, Ways } from "./components/SectionsB";
import { Commands, Faq, FinalCta, Footer, Get, Presets } from "./components/SectionsC";
import { TopBar } from "./components/TopBar";
import { useScrollEffects } from "./hooks/useScrollEffects";
import { useTheme } from "./hooks/useTheme";

export default function App() {
  const { choice, set } = useTheme();
  useScrollEffects();
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <span id="top" />
      <TopBar theme={choice} setTheme={set} />
      <main id="main">
        <Hero />
        <BuiltOn />
        <Why />
        <Personas />
        <Speed />
        <Make />
        <Project />
        <How />
        <Studio />
        <Handles />
        <Ways />
        <Trio />
        <Output />
        <PromiseCard />
        <Changelog />
        <Get />
        <Presets />
        <Commands />
        <Faq />
        <FinalCta />
      </main>
      <Footer theme={choice} setTheme={set} />
    </>
  );
}
