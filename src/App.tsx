import { Hero } from "./components/Hero";
import { BuiltOn, How, Make, Personas, Project, Speed, Why } from "./components/SectionsA";
import { Changelog, Handles, Output, PromiseCard, Studio, Trio, Ways } from "./components/SectionsB";
import { Commands, Faq, FinalCta, Footer, Get, Presets } from "./components/SectionsC";
import { TopBar } from "./components/TopBar";
import { useScrollEffects } from "./hooks/useScrollEffects";

export default function App() {
  useScrollEffects();
  return (
    <>
      <a className="absolute top-2 -left-[999px] z-100 rounded-lg bg-ink px-[.9rem] py-2 text-bg focus:left-2" href="#main">Skip to content</a>
      <span id="top" />
      <TopBar />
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
      <Footer />
    </>
  );
}
