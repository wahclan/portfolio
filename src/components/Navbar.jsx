import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

import { navLinks, profile } from "../constants";
import CosmicName from "./fx/CosmicName";

const Navbar = ({ onOpenPalette }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setMenuOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const tabs = navLinks.filter((n) => n.path !== "/contact");

  return (
    <nav
      aria-label='Main'
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || menuOpen || pathname !== "/" ? "border-b border-line bg-space/85 backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <div className='container-x flex h-[72px] items-center justify-between gap-4'>
        <CosmicName name={profile.name} tagline='Web developer · Durham, ON' />

        <ul className='hidden items-center gap-1 rounded-full border border-line bg-space/60 p-1 lg:flex'>
          {tabs.map((nav) => (
            <li key={nav.path}>
              <NavLink
                to={nav.path}
                end={nav.path === "/"}
                className={({ isActive }) =>
                  `block rounded-full px-4 py-1.5 text-[14px] transition ${
                    isActive ? "bg-white/10 text-ink" : "text-muted hover:text-ink"
                  }`
                }
              >
                {nav.title}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className='flex items-center gap-2'>
          <button
            type='button'
            onClick={onOpenPalette}
            className='hidden min-h-[40px] items-center rounded-lg px-2.5 font-mono text-[12px] text-muted hover:text-ink md:inline-flex'
            aria-label='Open command menu (Control K)'
          >
            <span aria-hidden='true'>⌘K</span>
          </button>
          <Link to='/contact' className='btn-primary hidden !px-4 !py-2 text-[14px] sm:inline-flex'>
            Start a project
          </Link>
          <button
            type='button'
            className='inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line lg:hidden'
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

      <div id='mobile-menu' hidden={!menuOpen} className='border-t border-line lg:hidden'>
        <ul className='container-x grid gap-1 py-4'>
          {navLinks.map((nav) => (
            <li key={nav.path}>
              <NavLink
                to={nav.path}
                end={nav.path === "/"}
                className={({ isActive }) =>
                  `flex min-h-[48px] items-center rounded-lg px-3 text-[17px] ${isActive ? "bg-white/10 text-ink" : "text-muted"}`
                }
              >
                {nav.title}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
