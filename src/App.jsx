import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";

import { CommandPalette, Footer, Navbar } from "./components";
import Universe from "./components/three/Universe";
import Home from "./pages/Home";

// Other tabs load on demand so the home page stays light.
const Work = lazy(() => import("./pages/Work"));
const Packages = lazy(() => import("./pages/Packages"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const NotFound = lazy(() => import("./pages/NotFound"));

const TITLES = {
  "/": "Samir Mubituzzaman | Freelance Web Developer, Durham Region",
  "/work": "Work | Samir Mubituzzaman",
  "/packages": "Packages & Pricing | Samir Mubituzzaman",
  "/about": "About | Samir Mubituzzaman",
  "/contact": "Contact | Samir Mubituzzaman",
};

// New page: scroll to the top (or to a #section), set the title, move focus for screen readers.
const RouteEffects = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    document.title = TITLES[pathname] || "Page not found | Samir Mubituzzaman";
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) return el.scrollIntoView();
    }
    window.scrollTo(0, 0);
    document.getElementById("main")?.focus({ preventScroll: true });
  }, [pathname, hash]);
  return null;
};

const PageFallback = () => <div className='min-h-[70vh]' aria-busy='true' />;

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
    <BrowserRouter>
      <RouteEffects />
      <a href='#main' className='skip-link'>
        Skip to content
      </a>
      <Universe />
      <Navbar onOpenPalette={() => setPaletteOpen(true)} />
      <main id='main' tabIndex={-1} className='overflow-x-clip outline-none'>
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/work' element={<Work />} />
            <Route path='/packages' element={<Packages />} />
            <Route path='/about' element={<About />} />
            <Route path='/contact' element={<Contact />} />
            <Route path='*' element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <CommandPalette open={paletteOpen} onClose={closePalette} />
    </BrowserRouter>
  );
};

export default App;
