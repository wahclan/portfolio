import { useEffect, useState } from "react";

import { navLinks, profile } from "../constants";
import CosmicName from "./fx/CosmicName";

const Navbar = ({ onOpenPalette }) => {
  const [active, setActive] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in view.
  useEffect(() => {
    const ids = [...navLinks.map((n) => n.id), "contact"];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <nav
      aria-label='Main'
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || menuOpen ? "border-b border-line bg-space/80 backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <div className='container-x flex h-[72px] items-center justify-between gap-4'>
        <CosmicName name={profile.name} tagline='Web dev · Durham, ON' onActivate={() => setMenuOpen(false)} />

        <ul className='hidden lg:flex items-center gap-1'>
          {navLinks.map((nav) => (
            <li key={nav.id}>
              <a
                href={`#${nav.id}`}
                aria-current={active === nav.id ? "true" : undefined}
                className={`rounded-lg px-3 py-2 text-[15px] transition ${
                  active === nav.id ? "text-cyan" : "text-muted hover:text-ink"
                }`}
              >
                {nav.title}
              </a>
            </li>
          ))}
        </ul>

        <div className='flex items-center gap-2'>
          <button
            type='button'
            onClick={onOpenPalette}
            className='hidden md:inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-line px-3 font-mono text-[12px] text-muted hover:text-ink hover:border-cyan/50'
            aria-label='Open command menu (Control K)'
          >
            <span aria-hidden='true'>⌘K</span>
          </button>
          <a href='#contact' className='btn-primary hidden sm:inline-flex !py-2 !px-4 text-[14px]'>
            {profile.available && (
              <span aria-hidden='true' className='h-2 w-2 rounded-full bg-space animate-pulse-dot' />
            )}
            Start a project
          </a>
          <button
            type='button'
            className='lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line'
            aria-expanded={menuOpen}
            aria-controls='mobile-menu'
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span aria-hidden='true' className='relative block h-3 w-5'>
              <span className={`absolute left-0 h-[2px] w-5 bg-ink transition ${menuOpen ? "top-[5px] rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-[2px] w-5 bg-ink transition ${menuOpen ? "top-[5px] -rotate-45" : "top-[10px]"}`} />
            </span>
          </button>
        </div>
      </div>

      <div id='mobile-menu' hidden={!menuOpen} className='lg:hidden border-t border-line'>
        <ul className='container-x py-4 grid gap-1'>
          {[...navLinks, { id: "contact", title: "Start a project" }].map((nav) => (
            <li key={nav.id}>
              <a
                href={`#${nav.id}`}
                onClick={() => setMenuOpen(false)}
                className='flex min-h-[48px] items-center justify-between rounded-lg px-3 text-[17px] text-ink hover:bg-white/5'
              >
                {nav.title}
                <span aria-hidden='true' className='font-mono text-cyan'>→</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
