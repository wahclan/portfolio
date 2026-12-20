import { motion } from "framer-motion";
import { textVariant } from "../../utils/motion";
import DecodeText from "../fx/DecodeText";

// "// 02 — SECTOR" label, a big decoding display title, optional intro.
const SectionHeading = ({ index, label, title, intro, center = false, id }) => (
  <motion.div variants={textVariant()} className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
    <p className='hud-label flex items-center gap-3'>
      <span aria-hidden='true' className='inline-block h-px w-8 bg-cyan/70' />
      <span>
        <span aria-hidden='true'>SEC {index} // </span>
        {label}
      </span>
    </p>
    <h2 id={id} className='mt-4 font-display text-[32px] leading-[1.05] text-ink sm:text-[46px] lg:text-[58px]'>
      <DecodeText text={title} />
    </h2>
    {intro && <p className='mt-5 text-[17px] leading-[1.7] text-muted'>{intro}</p>}
  </motion.div>
);

export default SectionHeading;
