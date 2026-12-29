import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import { carePlans, money } from "../../constants/offer";
import { fadeIn } from "../../utils/motion";
import { quoteLink } from "./PackageCards";

// Monthly maintenance plans that can be added to any package.
const CarePlans = () => (
  <ul className='grid gap-5 md:grid-cols-3'>
    {carePlans.map((c, i) => (
      <motion.li
        key={c.id}
        variants={fadeIn("up", "tween", i * 0.06, 0.5)}
        className={`card flex flex-col p-6 ${c.popular ? "border-cyan/40" : ""}`}
      >
        <div className='flex items-baseline justify-between gap-3'>
          <h3 className='text-[18px] font-semibold text-ink'>{c.name}</h3>
          <p className='price text-ink'>
            <span className='text-[24px] font-semibold'>{c.price ? money(c.price) : "$0"}</span>
            <span className='text-[13px] text-muted'>{c.price ? " /mo" : ""}</span>
          </p>
        </div>
        <p className='mt-1 text-[14px] text-muted'>{c.blurb}</p>
        <ul className='mt-5 space-y-2 text-[14px] text-ink/85'>
          {c.features.map((f) => (
            <li key={f} className='flex gap-2'>
              <span aria-hidden='true' className='text-cyan'>·</span>
              {f}
            </li>
          ))}
        </ul>
        {c.price > 0 && (
          <Link to={quoteLink({ care: c.id })} className='mt-auto pt-6 text-[14px] font-semibold text-cyan hover:underline'>
            Add {c.name} to a project →
          </Link>
        )}
      </motion.li>
    ))}
  </ul>
);

export default CarePlans;
