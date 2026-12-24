import { Faq, FinalCta, Footer, News, Output } from "./components/Closing";
import { CutDemo } from "./components/CutDemo";
import { Hero } from "./components/Hero";
import { How } from "./components/How";
import { Install } from "./components/Install";
import { Languages } from "./components/Languages";
import { Make } from "./components/Make";
import { Commands, Presets, Speed } from "./components/Reference";
import { Tools } from "./components/Tools";
import { TopBar } from "./components/TopBar";
import { TryIt } from "./components/TryIt";

export default function App() {
  return (
    <>
      <a className="absolute top-2 -left-249.75 z-100 rounded-control bg-ink px-4 py-2 text-ink-inv focus:left-2" href="#main">Skip to content</a>
      <span id="top" />
      <TopBar />
      <main id="main">
        <Hero />
        <CutDemo />
        <Make />
        <How />
        <TryIt />
        <Tools />
        <Languages />
        <Speed />
        <Output />
        <Install />
        <Presets />
        <Commands />
        <News />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
