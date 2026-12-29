import { motion } from "framer-motion";

// Top of every page except Home: eyebrow, H1 and one line of intro.
const PageHeader = ({ eyebrow, title, intro, children }) => (
  <header className='container-x pt-[132px] pb-6 sm:pt-[150px]'>
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
      className='max-w-2xl'
    >
      {eyebrow && <p className='eyebrow'>{eyebrow}</p>}
      <h1 className='mt-3 text-[38px] font-semibold leading-[1.05] tracking-tight text-ink sm:text-[54px]'>{title}</h1>
      {intro && <p className='mt-5 text-[18px] leading-[1.6] text-muted'>{intro}</p>}
      {children}
    </motion.div>
  </header>
);

export default PageHeader;
