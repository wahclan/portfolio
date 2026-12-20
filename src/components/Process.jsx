import { useEffect, useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

import { SectionWrapper } from "../hoc";
import { processSteps } from "../constants";
import { fadeIn } from "../utils/motion";
import { useReducedMotion } from "../lib/hooks";
import SectionHeading from "./ui/SectionHeading";

// Waypoints across a 1000 × 160 viewBox; the route is a smooth curve through them.
const PTS = [
  [60, 110],
  [270, 40],
  [500, 110],
  [730, 40],
  [940, 110],
];
const PATH = `M ${PTS[0][0]} ${PTS[0][1]} ${PTS.slice(1)
  .map((p, i) => {
    const prev = PTS[i];
    const mx = (prev[0] + p[0]) / 2;
    return `C ${mx} ${prev[1]}, ${mx} ${p[1]}, ${p[0]} ${p[1]}`;
  })
  .join(" ")}`;

const FlightPath = () => {
  const wrap = useRef(null);
  const pathRef = useRef(null);
  const rocket = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start 85%", "end 45%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 25 });
  const drawn = useTransform(progress, (v) => (reduce ? 1 : v));

  useEffect(() => {
    const place = (v) => {
      const p = pathRef.current;
      const r = rocket.current;
      if (!p || !r) return;
      const len = p.getTotalLength();
      const t = reduce ? 1 : Math.min(Math.max(v, 0), 1);
      const a = p.getPointAtLength(t * len);
      const b = p.getPointAtLength(Math.min(t * len + 1, len));
      const angle = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
      r.setAttribute("transform", `translate(${a.x} ${a.y}) rotate(${angle})`);
    };
    place(progress.get());
    return progress.on("change", place);
  }, [progress, reduce]);

  return (
    <div ref={wrap} className='relative mt-16 hidden lg:block' aria-hidden='true'>
      <svg viewBox='0 0 1000 160' className='w-full overflow-visible'>
        <defs>
          <linearGradient id='route' x1='0' x2='1'>
            <stop offset='0' stopColor='#5ce1ff' />
            <stop offset='0.6' stopColor='#9d7bff' />
            <stop offset='1' stopColor='#ff6ad5' />
          </linearGradient>
          <filter id='glow'>
            <feGaussianBlur stdDeviation='3' result='b' />
            <feMerge>
              <feMergeNode in='b' />
              <feMergeNode in='SourceGraphic' />
            </feMerge>
          </filter>
        </defs>
        <path d={PATH} fill='none' stroke='rgba(130,150,255,0.22)' strokeWidth='2' strokeDasharray='4 8' />
        <motion.path
          ref={pathRef}
          d={PATH}
          fill='none'
          stroke='url(#route)'
          strokeWidth='3'
          strokeLinecap='round'
          filter='url(#glow)'
          style={{ pathLength: drawn }}
        />
        {PTS.map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r='16' fill='#04050d' stroke='#5ce1ff' strokeOpacity='0.6' />
            <text x={x} y={y + 4} textAnchor='middle' fontSize='11' fontFamily='JetBrains Mono Variable, monospace' fill='#5ce1ff'>
              {processSteps[i].step}
            </text>
          </g>
        ))}
        <g ref={rocket}>
          <path d='M -14 -7 L 12 0 L -14 7 L -8 0 Z' fill='#e8ecff' filter='url(#glow)' />
          <path d='M -14 -3 L -26 0 L -14 3 Z' fill='#ff6ad5' opacity='0.9' />
        </g>
      </svg>
    </div>
  );
};

const Process = () => (
  <>
    <SectionHeading
      index='05'
      label='Flight plan'
      title='How a project runs'
      intro='Five stages, with a live preview link from the first week so you always know where things stand.'
    />

    <FlightPath />

    <ol className='relative mt-10 grid gap-5 lg:mt-6 lg:grid-cols-5'>
      <span
        aria-hidden='true'
        className='absolute bottom-6 left-[23px] top-6 w-px bg-gradient-to-b from-cyan/60 via-violet/50 to-transparent lg:hidden'
      />
      {processSteps.map((s, i) => (
        <motion.li key={s.step} variants={fadeIn("up", "spring", i * 0.12, 0.6)} className='relative flex gap-5 lg:block'>
          <span className='relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-cyan/50 bg-space font-mono text-[14px] text-cyan shadow-glow lg:hidden'>
            {s.step}
          </span>
          <div className='lg:glass lg:h-full lg:rounded-2xl lg:p-5'>
            <p className='hidden font-mono text-[11px] tracking-[0.2em] text-cyan lg:block'>WAYPOINT {s.step}</p>
            <h3 className='text-[20px] font-semibold text-ink lg:mt-2'>{s.title}</h3>
            <p className='mt-2 text-[15px] leading-[1.65] text-muted lg:text-[14px]'>{s.text}</p>
          </div>
        </motion.li>
      ))}
    </ol>
  </>
);

export default SectionWrapper(Process, "process");
