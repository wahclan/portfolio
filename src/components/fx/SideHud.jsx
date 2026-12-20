import { useEffect, useState } from "react";

const SECTORS = [
  { id: "top", label: "Launch" },
  { id: "services", label: "Services" },
  { id: "work", label: "Case study" },
  { id: "projects", label: "Missions" },
  { id: "control", label: "Mission control" },
  { id: "process", label: "Flight plan" },
  { id: "about", label: "Captain's log" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" },
];

// Fixed instrument strip on wide screens: section markers, altitude (scroll %) and velocity.
const SideHud = () => {
  const [active, setActive] = useState("top");
  const [alt, setAlt] = useState(0);
  const [vel, setVel] = useState(0);

  useEffect(() => {
    let last = window.scrollY, lastT = performance.now(), raf;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight || 1;
        setAlt(Math.round((window.scrollY / max) * 100));
        const now = performance.now();
        const v = Math.abs(window.scrollY - last) / Math.max(now - lastT, 16);
        setVel((p) => p * 0.6 + v * 0.4);
        last = window.scrollY;
        lastT = now;
      });
    };
    const decay = setInterval(() => setVel((v) => (v < 0.01 ? 0 : v * 0.7)), 200);
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    SECTORS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearInterval(decay);
      io.disconnect();
    };
  }, []);

  return (
    <nav aria-label='Sections' className='fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 min-[1640px]:block'>
      <div className='mb-6 text-right font-mono text-[10px] leading-5 tracking-[0.2em] text-muted' aria-hidden='true'>
        <div>
          ALT <span className='text-cyan'>{String(alt).padStart(3, "0")}%</span>
        </div>
        <div>
          VEL <span className='text-cyan'>{(vel * 10).toFixed(1).padStart(4, "0")}</span>
        </div>
      </div>
      <ol className='flex flex-col items-end gap-3'>
        {SECTORS.map((s, i) => {
          const on = active === s.id;
          return (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                aria-current={on ? "true" : undefined}
                className='group flex items-center gap-3 py-0.5'
              >
                <span
                  className={`font-mono text-[10px] tracking-[0.2em] transition ${
                    on ? "text-cyan opacity-100" : "text-muted opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
                  }`}
                >
                  {String(i).padStart(2, "0")} {s.label.toUpperCase()}
                </span>
                <span
                  aria-hidden='true'
                  className={`block h-[2px] rounded-full transition-all ${
                    on ? "w-8 bg-cyan shadow-[0_0_10px_#5ce1ff]" : "w-3 bg-muted/50 group-hover:w-5"
                  }`}
                />
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default SideHud;
