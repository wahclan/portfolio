import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import { packages, money } from "../../constants/offer";
import { fadeIn } from "../../utils/motion";

export const quoteLink = (params) => `/contact?${new URLSearchParams({ form: "quote", ...params })}`;

const Check = () => (
  <svg aria-hidden='true' viewBox='0 0 16 16' className='mt-[3px] h-4 w-4 shrink-0 text-cyan'>
    <path d='M3 8.5l3 3 7-7' fill='none' stroke='currentColor' strokeWidth='1.8' strokeLinecap='round' strokeLinejoin='round' />
  </svg>
);

// Three package cards. `compact` shows fewer features (for the home page).
const PackageCards = ({ compact = false }) => (
  <ul className='grid gap-5 md:grid-cols-3'>
    {packages.map((p, i) => (
      <motion.li
        key={p.id}
        variants={fadeIn("up", "tween", i * 0.06, 0.5)}
        className={`card card-lift relative flex flex-col p-7 ${p.popular ? "border-cyan/50 bg-[#0b1a2a]/80" : ""}`}
      >
        {p.popular && (
          <span className='absolute -top-3 left-7 rounded-full bg-cyan px-3 py-0.5 text-[12px] font-semibold text-space'>
            Most popular
          </span>
        )}
        <h3 className='text-[20px] font-semibold text-ink'>{p.name}</h3>
        <p className='mt-1 text-[15px] text-muted'>{p.tagline}</p>
        <p className='price mt-6 text-ink'>
          {p.from && <span className='mr-1 text-[14px] text-muted'>from</span>}
          <span className='text-[38px] font-semibold leading-none tracking-tight'>{money(p.price)}</span>
        </p>
        <p className='mt-2 text-[13px] text-muted'>One-time · {p.timeline}</p>
        <ul className='mt-6 space-y-2.5 text-[15px] text-ink/90'>
          {(compact ? p.features.slice(0, 3) : p.features).map((f) => (
            <li key={f} className='flex gap-2.5'>
              <Check />
              {f}
            </li>
          ))}
        </ul>
        <Link
          to={quoteLink({ package: p.id })}
          className={`mt-8 ${p.popular ? "btn-primary" : "btn-ghost"} w-full`}
          aria-label={`Choose the ${p.name} package`}
        >
          Choose {p.name}
        </Link>
      </motion.li>
    ))}
  </ul>
);

export default PackageCards;
