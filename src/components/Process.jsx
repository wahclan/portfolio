import { motion } from "framer-motion";

import { SectionWrapper } from "../hoc";
import { processSteps } from "../constants";
import { fadeIn } from "../utils/motion";
import SectionHeading from "./ui/SectionHeading";

const Process = () => (
  <>
    <SectionHeading label='How it works' title='From call to launch in five steps' />
    <ol className='mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5'>
      {processSteps.map((s, i) => (
        <motion.li key={s.step} variants={fadeIn("up", "tween", i * 0.05)} className='card p-5'>
          <span className='font-mono text-[12px] text-cyan'>{s.step}</span>
          <h3 className='mt-2 text-[17px] font-semibold text-ink'>{s.title}</h3>
          <p className='mt-1 text-[14px] leading-[1.5] text-muted'>{s.text}</p>
        </motion.li>
      ))}
    </ol>
  </>
);

export default SectionWrapper(Process, "process");
