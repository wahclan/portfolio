import { motion } from "framer-motion";

import { SectionWrapper } from "../hoc";
import { caseStudy as cs } from "../constants";
import { fadeIn } from "../utils/motion";

const List = ({ title, items }) => (
  <div>
    <h3 className='eyebrow'>{title}</h3>
    <ul className='mt-4 space-y-2.5'>
      {items.map((i) => (
        <li key={i} className='flex gap-3 text-[15px] leading-[1.55] text-ink/90'>
          <span aria-hidden='true' className='mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-cyan/70' />
          {i}
        </li>
      ))}
    </ul>
  </div>
);

const CaseStudy = () => (
  <motion.article variants={fadeIn()} className='card overflow-hidden'>
    <div className='grid lg:grid-cols-[1.25fr_1fr]'>
      <div className='p-7 sm:p-10'>
        <p className='text-[14px] text-muted'>Case study · {cs.client}</p>
        <h2 className='mt-2 text-[26px] font-semibold leading-tight text-ink sm:text-[32px]'>{cs.title}</h2>
        <p className='mt-4 text-[17px] leading-[1.6] text-muted'>{cs.summary}</p>
        <div className='mt-8 grid gap-8 sm:grid-cols-2'>
          <List title='Problem' items={cs.challenge} />
          <List title='Solution' items={cs.approach} />
        </div>
        <div className='mt-8 flex flex-wrap items-center gap-2'>
          {cs.stack.map((s) => (
            <span key={s} className='chip'>
              {s}
            </span>
          ))}
        </div>
        <a href={cs.url} target='_blank' rel='noopener noreferrer' className='btn-ghost mt-8'>
          Visit firetronics.ca ↗<span className='sr-only'> (opens in a new tab)</span>
        </a>
      </div>
      <dl className='grid grid-cols-2 content-center border-t border-line lg:border-l lg:border-t-0'>
        {cs.results.map((r, i) => (
          <div key={r.label} className={`flex flex-col p-7 sm:p-9 ${i % 2 === 0 ? "border-r border-line" : ""} ${i < 2 ? "border-b border-line" : ""}`}>
            <dt className='order-2 mt-2 text-[14px] text-muted'>{r.label}</dt>
            <dd className='order-1 text-[36px] font-semibold leading-none text-ink'>{r.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  </motion.article>
);

export default SectionWrapper(CaseStudy, "case-study", { tight: true });
