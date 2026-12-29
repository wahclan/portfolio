import { motion } from "framer-motion";
import { textVariant } from "../../utils/motion";

// Small eyebrow, a clear title, an optional one-line intro.
const SectionHeading = ({ label, title, intro, center = false, as: Tag = "h2" }) => (
  <motion.div variants={textVariant()} className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
    {label && <p className='eyebrow'>{label}</p>}
    <Tag className='mt-3 text-[30px] font-semibold leading-[1.1] tracking-tight text-ink sm:text-[40px]'>{title}</Tag>
    {intro && <p className='mt-4 text-[17px] leading-[1.6] text-muted'>{intro}</p>}
  </motion.div>
);

export default SectionHeading;
