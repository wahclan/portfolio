import { useCallback, useEffect, useState } from "react";

import {
  About,
  CaseStudy,
  CommandPalette,
  Contact,
  Faq,
  Footer,
  Hero,
  MissionControl,
  Navbar,
  Process,
  Projects,
  Services,
} from "./components";
import Universe from "./components/three/Universe";
import ScrollProgress from "./components/ui/ScrollProgress";
import BootSequence from "./components/fx/BootSequence";
import CursorGlow from "./components/fx/CursorGlow";
import SideHud from "./components/fx/SideHud";

const App = () => {
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const closePalette = useCallback(() => setPaletteOpen(false), []);

  return (
    <>
      <a href='#main' className='skip-link'>
        Skip to content
      </a>
      <Universe />
      <BootSequence />
      <ScrollProgress />
      <CursorGlow />
      <Navbar onOpenPalette={() => setPaletteOpen(true)} />
      <SideHud />
      <main id='main' tabIndex={-1} className='overflow-x-clip outline-none'>
        <Hero />
        <Services />
        <CaseStudy />
        <Projects />
        <MissionControl />
        <Process />
        <About />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <CommandPalette open={paletteOpen} onClose={closePalette} />
    </>
  );
};

export default App;
