import { useEffect, useState } from "react";
import { sessionFlag } from "../../lib/storage";
import { useReducedMotion } from "../../lib/hooks";
import { cosmos } from "../../lib/cosmos";

const LINES = [
  "> SAMIR.DEV // NAV SYSTEM v3.0",
  "> calibrating star map ........ OK",
  "> loading shaders ............. OK",
  "> accessibility checks ........ AA",
  "> all systems nominal. launching",
];

// A short terminal boot shown once per visit. Any key or click skips it.
const BootSequence = () => {
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [lines, setLines] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (reduce || sessionFlag("boot-seen")) return;
    cosmos.hold = true;
    setVisible(true);
  }, [reduce]);

  useEffect(() => {
    if (!visible) return;
    const timers = LINES.map((_, i) => setTimeout(() => setLines(i + 1), 160 + i * 190));
    const done = setTimeout(() => setLeaving(true), 160 + LINES.length * 190 + 250);
    const skip = () => setLeaving(true);
    window.addEventListener("keydown", skip, { once: true });
    window.addEventListener("pointerdown", skip, { once: true });
    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(done);
      window.removeEventListener("keydown", skip);
      window.removeEventListener("pointerdown", skip);
    };
  }, [visible]);

  useEffect(() => {
    if (!leaving) return;
    cosmos.hold = false;
    const t = setTimeout(() => setVisible(false), 650);
    return () => clearTimeout(t);
  }, [leaving]);

  if (!visible) return null;
  return (
    <div
      aria-hidden='true'
      className={`fixed inset-0 z-[90] flex items-center justify-center bg-space transition-all duration-700 ${
        leaving ? "opacity-0 scale-110 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className='w-[min(92vw,560px)] font-mono text-[13px] sm:text-[14px] leading-7 text-cyan'>
        {LINES.slice(0, lines).map((l, i) => (
          <p key={l} className={i === LINES.length - 1 ? "text-ink" : ""}>
            {l}
          </p>
        ))}
        <span className='inline-block h-4 w-2 translate-y-0.5 bg-cyan animate-pulse-dot' />
        <p className='mt-8 text-[11px] tracking-[0.3em] text-muted'>PRESS ANY KEY TO SKIP</p>
      </div>
    </div>
  );
};

export default BootSequence;
