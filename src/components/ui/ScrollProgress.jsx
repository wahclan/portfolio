import { motion, useScroll, useSpring } from "framer-motion";

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden='true'
      style={{ scaleX, background: "linear-gradient(90deg,#5ce1ff,#9d7bff,#ff6ad5)" }}
      className='fixed left-0 right-0 top-0 z-[60] h-[2px] origin-left'
    />
  );
};

export default ScrollProgress;
