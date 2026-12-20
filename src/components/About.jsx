import { useRef } from "react";
import { motion } from "framer-motion";

import { SectionWrapper } from "../hoc";
import { stats, certifications, education, experiences } from "../constants";
import { fadeIn } from "../utils/motion";
import { useCountUp, useInView } from "../lib/hooks";
import SectionHeading from "./ui/SectionHeading";

const Stat = ({ value, label, start }) => {
  const shown = useCountUp(value, start);
  return (
    <div className='flex flex-col bg-space/85 p-5 backdrop-blur'>
      <dt className='order-2 mt-2 text-[13px] leading-[1.5] text-muted'>{label}</dt>
      <dd className='order-1 font-display text-[28px] leading-none text-gradient'>
        <span className='sr-only'>{value}</span>
        <span aria-hidden='true'>{shown}</span>
      </dd>
    </div>
  );
};

// "June 2021 to June 2023" -> "2021.06"
const MONTHS = { January: 1, February: 2, March: 3, April: 4, May: 5, June: 6, July: 7, August: 8, September: 9, October: 10, November: 11, December: 12 };
const stardate = (date) => {
  const m = date.match(/(?:([A-Z][a-z]+)\s)?(\d{4})/);
  if (!m) return date;
  return m[1] && MONTHS[m[1]] ? `${m[2]}.${String(MONTHS[m[1]]).padStart(2, "0")}` : m[2];
};

const About = () => {
  const statsRef = useRef(null);
  const inView = useInView(statsRef);

  return (
    <>
      <SectionHeading index='06' label="Captain's log" title='An IT pro who builds for the web' />

      <div className='mt-12 grid gap-12 lg:grid-cols-[1fr_1.15fr]'>
        <motion.div variants={fadeIn("up", "tween", 0.1, 0.6)}>
          <div className='space-y-5 text-[17px] leading-[1.75] text-muted'>
            <p>
              Before freelancing I spent about six years in IT: the enterprise help desk at CIBC supporting 2,000+
              users, vulnerability and network work on 100+ Linux servers at Rogers, and now technical operations at
              Firetronics, where I also rebuilt the company website.
            </p>
            <p>
              That background is why my sites don't stop at the code. I set up the domain, DNS, SSL and email, make
              sure forms actually arrive, and test with a keyboard and a screen reader before launch. I hold a CCNP
              Enterprise and a {education.degree} from {education.school}.
            </p>
          </div>

          <dl ref={statsRef} className='mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line'>
            {stats.slice(0, 4).map((s) => (
              <Stat key={s.label} value={s.value} label={s.label} start={inView} />
            ))}
          </dl>

          <h3 className='mt-12 font-mono text-[12px] uppercase tracking-[0.2em] text-cyan'>Certifications</h3>
          <ul className='mt-4 flex flex-wrap gap-2'>
            {certifications.map((c) => (
              <li key={c.name} className='chip'>
                <span className='text-muted'>{c.issuer}</span> {c.name}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div variants={fadeIn("up", "tween", 0.2, 0.6)}>
          <h3 className='font-mono text-[12px] uppercase tracking-[0.2em] text-cyan'>Log entries</h3>
          <p className='mt-2 text-[14px] text-muted'>Open an entry for details.</p>
          <ol className='relative mt-8 space-y-5 border-l border-line pl-8'>
            {experiences.map((e, i) => (
              <li key={e.title + e.company_name} className='relative'>
                <span
                  aria-hidden='true'
                  className='absolute -left-[41px] top-5 flex h-5 w-5 items-center justify-center rounded-full border border-cyan/60 bg-space'
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${i === 0 ? "bg-ok animate-pulse-dot" : "bg-cyan"}`} />
                </span>
                <details className='glass group rounded-2xl' open={i === 0}>
                  <summary className='flex cursor-pointer flex-wrap items-baseline justify-between gap-x-4 gap-y-1 p-5 sm:p-6'>
                    <span>
                      <span className='block font-mono text-[11px] tracking-[0.2em] text-cyan'>
                        STARDATE {stardate(e.date)} <span className='sr-only'>({e.date})</span>
                      </span>
                      <span className='mt-1 block text-[18px] font-semibold text-ink'>{e.title}</span>
                      <span className='block text-[15px] text-muted'>{e.company_name}</span>
                    </span>
                    <span className='flex items-center gap-3 font-mono text-[12px] text-muted'>
                      <span aria-hidden='true'>{e.date}</span>
                      <span aria-hidden='true' className='text-[18px] leading-none text-cyan transition group-open:rotate-45'>
                        +
                      </span>
                    </span>
                  </summary>
                  <ul className='space-y-2 border-t border-line px-5 pb-6 pt-4 sm:px-6'>
                    {e.points.map((p) => (
                      <li key={p} className='flex gap-3 text-[14px] leading-[1.65] text-ink/85'>
                        <span aria-hidden='true' className='font-mono text-cyan'>›</span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </details>
              </li>
            ))}
          </ol>
        </motion.div>
      </div>
    </>
  );
};

export default SectionWrapper(About, "about");
