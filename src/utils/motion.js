// Gentle, short motion: small distances, no springs, nothing that bounces.
const ease = [0.25, 0.1, 0.25, 1];

export const textVariant = (delay = 0) => ({
  hidden: { y: 12, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.5, ease, delay } },
});

export const fadeIn = (_direction, _type, delay = 0, duration = 0.5) => ({
  hidden: { y: 14, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: Math.min(duration, 0.6), ease, delay: Math.min(delay, 0.3) } },
});

export const staggerContainer = (staggerChildren = 0.06, delayChildren = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren, delayChildren } },
});

export const slideIn = fadeIn;
