import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { profile } from "../constants";
import { useReducedMotion } from "../lib/hooks";
import DecodeText from "./fx/DecodeText";
import EraCaption from "./fx/EraCaption";

const ROTATING = ["landing pages", "business websites", "web apps", "dashboards", "accessible sites", "AI tools"];

const TICKER = [
  "Next.js",
  "React",
  "TypeScript",
  "Three.js",
  "WebGL / GLSL",
  "Tailwind CSS",
  "Node.js",
  "Prisma",
  "Stripe",
  "WCAG 2.2 AA",
  "Python",
  "OpenAI",
  "Vercel",
  "DNS · SSL · Email",
];

const useClock = (tz) => {
  const fmt = () =>
    new Intl.DateTimeFormat("en-CA", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: tz }).format(new Date());
  const [time, setTime] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setTime(fmt()), 15000);
    return () => clearInterval(id);
  }, []);
  return time;
};

const RotatingWord = () => {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setI((n) => (n + 1) % ROTATING.length), 2200);
    return () => clearInterval(id);
  }, [reduce]);
  return (
    <span className='relative inline-flex h-[1.3em] overflow-hidden align-bottom'>
      <span className='sr-only'>{ROTATING.join(", ")}</span>
      <AnimatePresence mode='wait' initial={false}>
        <motion.span
          key={ROTATING[i]}
          aria-hidden='true'
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
          className='inline-block whitespace-nowrap font-semibold text-cyan-soft'
        >
          <span className='bg-gradient-to-r from-cyan-soft via-cyan to-violet bg-clip-text [-webkit-text-fill-color:transparent]'>
            {ROTATING[i]}
          </span>
        </motion.span>
      </AnimatePresence>
    </span>
  );
};

const telemetry = [
  { k: "Mission", v: "Freelance web dev" },
  { k: "Standard", v: "WCAG 2.2 AA" },
  { k: "Background", v: "6+ yrs in IT" },
  { k: "Cert", v: "CCNP Enterprise" },
];

const Hero = () => {
  const time = useClock(profile.timezone);

  return (
    <section id='top' className='relative flex min-h-[100svh] flex-col pt-[72px]'>
      {/* soft scrim so the copy keeps strong contrast over the bright eras of the background */}
      <div
        aria-hidden='true'
        className='pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_70%_at_22%_55%,rgba(4,5,13,0.72),rgba(4,5,13,0.35)_55%,transparent_80%)]'
      />
      <div className='container-x relative flex flex-1 flex-col justify-center py-14'>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
          className='flex flex-wrap items-center gap-3'
        >
          {profile.available && (
            <span className='glass inline-flex items-center gap-2 rounded-full px-3 py-1.5 font-mono text-[12px] text-ink'>
              <span aria-hidden='true' className='h-2 w-2 rounded-full bg-ok animate-pulse-dot shadow-[0_0_10px_#5cf2a6]' />
              {profile.availability}
            </span>
          )}
          <span className='font-mono text-[12px] text-muted'>
            43.85° N, 79.02° W · Ajax, ON · <time>{time}</time> ET
          </span>
        </motion.div>

        <h1 className='mt-8 max-w-[15ch] font-display text-[44px] leading-[1.02] xs:text-[54px] sm:text-[76px] lg:text-[96px] xl:text-[112px]'>
          <DecodeText text='Launch your' className='block' duration={700} />
          <DecodeText text='next site' className='block' duration={800} />
          <span className='block text-gradient'>
            <DecodeText text='into orbit.' duration={900} />
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className='mt-8 max-w-2xl text-[18px] leading-[1.65] text-muted sm:text-[21px]'
        >
          I'm Samir, a freelance developer in Durham Region. I design and build <RotatingWord /> that are fast,
          accessible and ready for real customers, and I handle the hosting, DNS and email too.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.85 }}
          className='mt-10 flex flex-wrap gap-3'
        >
          <a href='#contact' className='btn-primary text-[16px]'>
            Start a project <span aria-hidden='true'>→</span>
          </a>
          <a href='#work' className='btn-ghost text-[16px]'>
            View the work
          </a>
        </motion.div>

        <motion.dl
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.1 }}
          className='mt-14 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-4'
        >
          {telemetry.map((t) => (
            <div key={t.k} className='bg-space/80 px-4 py-3 backdrop-blur'>
              <dt className='font-mono text-[10px] uppercase tracking-[0.2em] text-muted'>{t.k}</dt>
              <dd className='mt-1 text-[14px] font-semibold text-ink'>{t.v}</dd>
            </div>
          ))}
        </motion.dl>

        {/* What the background is showing right now */}
        <div className='mt-6 self-start lg:absolute lg:bottom-14 lg:right-12 lg:mt-0 lg:self-auto'>
          <EraCaption />
        </div>
      </div>

      {/* Tech ticker */}
      <div className='relative overflow-hidden border-y border-line bg-space/50 py-4 backdrop-blur' aria-hidden='true'>
        <div className='flex w-max animate-[marquee_40s_linear_infinite] gap-10 motion-reduce:animate-none'>
          {[...TICKER, ...TICKER].map((t, i) => (
            <span
              key={i}
              className='flex items-center gap-10 whitespace-nowrap font-mono text-[13px] uppercase tracking-[0.2em] text-muted'
            >
              {t}
              <span aria-hidden='true' className='text-cyan'>✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
