import { useRef } from "react";
import { motion } from "framer-motion";

import { SectionWrapper } from "../hoc";
import { caseStudy as cs } from "../constants";
import { fadeIn } from "../utils/motion";
import { useCountUp, useInView } from "../lib/hooks";
import SectionHeading from "./ui/SectionHeading";

const Metric = ({ value, label, start }) => {
  const shown = useCountUp(value, start);
  return (
    <div className='flex flex-col p-6 sm:p-8'>
      <dt className='order-2 mt-3 text-[14px] text-muted'>{label}</dt>
      <dd className='order-1 font-display text-[36px] leading-none text-gradient sm:text-[48px]'>
        <span className='sr-only'>{value}</span>
        <span aria-hidden='true'>{shown}</span>
      </dd>
    </div>
  );
};

const StackColumn = ({ title, items, legacy }) => (
  <div className={`rounded-2xl border p-5 ${legacy ? "border-[#ff9ba8]/25 bg-[#ff9ba8]/[0.04]" : "border-cyan/30 bg-cyan/[0.05]"}`}>
    <p className={`font-mono text-[11px] uppercase tracking-[0.2em] ${legacy ? "text-[#ffb3bd]" : "text-cyan"}`}>{title}</p>
    <ul className='mt-4 space-y-2'>
      {items.map((t) => (
        <li
          key={t}
          className={`rounded-lg px-3 py-2 font-mono text-[13px] ${
            legacy ? "bg-white/[0.03] text-muted line-through decoration-[#ff9ba8]/60" : "bg-cyan/10 text-ink"
          }`}
        >
          {t}
        </li>
      ))}
    </ul>
  </div>
);

const CaseStudy = () => {
  const metricsRef = useRef(null);
  const inView = useInView(metricsRef);

  return (
    <>
      <SectionHeading index='02' label='Featured mission' title='Case study: firetronics.ca' />

      <motion.article variants={fadeIn("up", "spring", 0.1, 0.8)} className='glass hud-frame mt-12 overflow-hidden rounded-3xl'>
        <header className='flex flex-wrap items-center justify-between gap-3 border-b border-line px-7 py-4 font-mono text-[11px] uppercase tracking-[0.2em] text-muted sm:px-10'>
          <span>
            Mission report · client <span className='text-ink'>{cs.client}</span>
          </span>
          <span className='flex items-center gap-2 text-ok'>
            <span aria-hidden='true' className='h-1.5 w-1.5 rounded-full bg-ok' /> Status: live
          </span>
        </header>

        <div className='grid lg:grid-cols-[1.15fr_1fr]'>
          <div className='p-7 sm:p-10'>
            <h3 className='font-display text-[24px] leading-tight text-ink sm:text-[30px]'>{cs.title}</h3>
            <p className='mt-4 text-[16px] leading-[1.7] text-muted'>{cs.summary}</p>

            <div className='mt-8 grid gap-8 sm:grid-cols-2'>
              {[
                ["The problem", cs.challenge],
                ["What I did", cs.approach],
              ].map(([t, items]) => (
                <div key={t}>
                  <h4 className='font-mono text-[12px] uppercase tracking-[0.2em] text-cyan'>{t}</h4>
                  <ul className='mt-4 space-y-3'>
                    {items.map((i) => (
                      <li key={i} className='flex gap-3 text-[15px] leading-[1.6] text-ink/90'>
                        <span aria-hidden='true' className='mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-violet' />
                        {i}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <a href={cs.url} target='_blank' rel='noopener noreferrer' className='btn-ghost mt-9'>
              Visit firetronics.ca <span aria-hidden='true'>↗</span>
              <span className='sr-only'> (opens in a new tab)</span>
            </a>
          </div>

          <div className='border-t border-line p-7 sm:p-10 lg:border-l lg:border-t-0'>
            <p className='font-mono text-[12px] uppercase tracking-[0.2em] text-muted'>Stack migration</p>
            <div className='mt-5 grid grid-cols-[1fr_auto_1fr] items-center gap-3'>
              <StackColumn title='Before' items={cs.before} legacy />
              <span aria-hidden='true' className='font-mono text-[22px] text-cyan'>
                ⟶
              </span>
              <StackColumn title='After' items={cs.after} />
            </div>
          </div>
        </div>

        <dl ref={metricsRef} className='grid grid-cols-2 divide-line border-t border-line lg:grid-cols-4 [&>*]:border-line [&>*:not(:last-child)]:border-r'>
          {cs.results.map((r) => (
            <Metric key={r.label} value={r.value} label={r.label} start={inView} />
          ))}
        </dl>
      </motion.article>
    </>
  );
};

export default SectionWrapper(CaseStudy, "work");
