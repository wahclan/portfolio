import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { SectionWrapper } from "../hoc";
import { services, strengths, projectTypes } from "../constants";
import { fadeIn } from "../utils/motion";
import { prefillProject } from "../utils/prefill";
import SectionHeading from "./ui/SectionHeading";

// Which ring each service orbits on (radius in % of the system), speed, start angle and planet colour.
const ORBITS = [
  { r: 20, dur: 38, angle: 20, color: "#5ce1ff" },
  { r: 20, dur: 38, angle: 200, color: "#9d7bff" },
  { r: 32, dur: 60, angle: 110, color: "#ff6ad5" },
  { r: 32, dur: 60, angle: 290, color: "#5cf2a6" },
  { r: 44, dur: 90, angle: 60, color: "#ffc56b" },
  { r: 44, dur: 90, angle: 240, color: "#a6efff" },
];

const typeFor = (title) =>
  projectTypes.find((t) => t.toLowerCase().startsWith(title.toLowerCase().split(" ")[0].replace(/s$/, ""))) ||
  "Something else";

const OrbitSystem = ({ active, onSelect }) => (
  <div className='orbit-system relative mx-auto aspect-square w-full max-w-[560px]' aria-hidden='true'>
    {[20, 32, 44].map((r) => (
      <div key={r} className='orbit-track' style={{ width: `${r * 2}%`, height: `${r * 2}%` }} />
    ))}
    <div className='sun absolute left-1/2 top-1/2 flex h-[18%] w-[18%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full'>
      <span className='text-center font-mono text-[9px] font-bold uppercase leading-tight tracking-[0.15em] text-space sm:text-[10px]'>
        Your
        <br />
        business
      </span>
    </div>
    {services.map((s, i) => {
      const o = ORBITS[i];
      const style = { "--dur": `${o.dur}s`, "--delay": `${-(o.angle / 360) * o.dur}s` };
      const on = active === i;
      return (
        <div key={s.code} className='orbit-spin pointer-events-none' style={style}>
          <button
            type='button'
            tabIndex={-1}
            onClick={() => onSelect(i)}
            className='pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2'
            style={{ left: "50%", top: `${50 - o.r}%` }}
          >
            <span className='orbit-counter flex flex-col items-center gap-1.5' style={style}>
              <span
                className='block rounded-full transition-all duration-300'
                style={{
                  width: on ? 30 : 18,
                  height: on ? 30 : 18,
                  background: `radial-gradient(circle at 30% 30%, #fff, ${o.color} 45%, #0b0e22 100%)`,
                  boxShadow: on ? `0 0 0 3px rgba(4,5,13,.9), 0 0 0 5px ${o.color}, 0 0 30px ${o.color}` : `0 0 16px ${o.color}`,
                }}
              />
              <span
                className={`whitespace-nowrap rounded-md bg-space/90 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.15em] text-ink transition-opacity ${
                  on ? "opacity-100" : "opacity-0"
                }`}
              >
                {s.title}
              </span>
            </span>
          </button>
        </div>
      );
    })}
  </div>
);

const Services = () => {
  const [active, setActive] = useState(0);
  const tabs = useRef([]);
  const s = services[active];

  const onKey = (e) => {
    const n = services.length;
    const map = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    let next = null;
    if (map[e.key]) next = (active + map[e.key] + n) % n;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = n - 1;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <>
      <SectionHeading
        index='01'
        label='Services'
        title='Six ways I can help'
        intro='Every project orbits your business goals. Pick a planet, or a tab, to see what each one includes.'
      />

      <div className='mt-14 grid items-center gap-12 lg:grid-cols-[1.05fr_1fr]'>
        <motion.div variants={fadeIn("right", "spring", 0.1, 1)}>
          <OrbitSystem active={active} onSelect={setActive} />
        </motion.div>

        <motion.div variants={fadeIn("left", "spring", 0.2, 1)}>
          <div role='tablist' aria-label='Services' className='flex flex-wrap gap-2' onKeyDown={onKey}>
            {services.map((sv, i) => (
              <button
                key={sv.code}
                ref={(el) => (tabs.current[i] = el)}
                role='tab'
                id={`svc-tab-${i}`}
                aria-selected={active === i}
                aria-controls='svc-panel'
                tabIndex={active === i ? 0 : -1}
                onClick={() => setActive(i)}
                className={`min-h-[40px] rounded-full border px-4 font-mono text-[12px] uppercase tracking-[0.12em] transition ${
                  active === i ? "border-cyan bg-[#0b2a3a] text-ink" : "border-line bg-space/80 text-muted hover:text-ink"
                }`}
              >
                {sv.title}
              </button>
            ))}
          </div>

          <div
            id='svc-panel'
            role='tabpanel'
            aria-labelledby={`svc-tab-${active}`}
            tabIndex={0}
            className='glass beam-border mt-6 rounded-3xl p-7 sm:p-9'
          >
            <AnimatePresence mode='wait'>
              <motion.div
                key={s.code}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28 }}
              >
                <div className='flex items-center justify-between'>
                  <span className='font-mono text-[13px] text-cyan'>PLANET {s.code}</span>
                  <span className='font-mono text-[12px] text-muted'>{s.from ? `From ${s.from}` : "Custom quote"}</span>
                </div>
                <h3 className='mt-4 font-display text-[28px] leading-tight text-ink sm:text-[34px]'>{s.title}</h3>
                <p className='mt-3 text-[16px] leading-[1.7] text-muted'>{s.summary}</p>
                <ul className='mt-6 grid gap-3 sm:grid-cols-2'>
                  {s.deliverables.map((d) => (
                    <li key={d} className='flex items-start gap-3 rounded-xl border border-line bg-white/[0.02] px-4 py-3 text-[14px] text-ink/90'>
                      <span aria-hidden='true' className='mt-0.5 font-mono text-cyan'>✓</span>
                      {d}
                    </li>
                  ))}
                </ul>
                <a href='#contact' onClick={() => prefillProject(typeFor(s.title))} className='btn-primary mt-8'>
                  Get a quote for {s.title.toLowerCase()} <span aria-hidden='true'>→</span>
                </a>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      <motion.ul
        variants={fadeIn("up", "tween", 0.2, 0.6)}
        className='mt-20 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4'
      >
        {strengths.map((st, i) => (
          <li key={st.title} className='bg-space/85 p-6 backdrop-blur'>
            <span className='font-mono text-[11px] tracking-[0.2em] text-cyan'>0{i + 1}</span>
            <h3 className='mt-3 font-semibold text-ink'>{st.title}</h3>
            <p className='mt-2 text-[14px] leading-[1.6] text-muted'>{st.text}</p>
          </li>
        ))}
      </motion.ul>
    </>
  );
};

export default SectionWrapper(Services, "services");
