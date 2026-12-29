import { motion } from "framer-motion";

import { staggerContainer } from "../utils/motion";

// A page section that fades in gently once, the first time it scrolls into view.
const SectionWrapper = (Component, idName, { tight = false } = {}) =>
  function HOC(props) {
    return (
      <motion.section
        id={idName || undefined}
        variants={staggerContainer()}
        initial='hidden'
        whileInView='show'
        viewport={{ once: true, amount: 0.05 }}
        className={`container-x relative z-0 ${tight ? "py-14 sm:py-16" : "py-20 sm:py-24"}`}
      >
        <Component {...props} />
      </motion.section>
    );
  };

export default SectionWrapper;
