import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { cosmos, cycleState, CYCLE, eraAt, playUniverse } from "../../lib/cosmos";

const IconBtn = ({ label, onClick, children }) => (
  <button
    type='button'
    onClick={onClick}
    aria-label={label}
    title={label}
    className='flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line text-[16px] text-cyan hover:border-cyan/60 hover:bg-cyan/10'
  >
    <span aria-hidden='true'>{children}</span>
  </button>
);

// Instrument readout for the background: the current cosmic era, plus Pause/Play and Replay.
// It also explains when the animation isn't running and why.
const EraCaption = () => {
  const [s, setS] = useState({ status: "loading", era: eraAt(0), local: 0, cycle: 1, paused: false });

  useEffect(() => {
    const tick = () => {
      const cs = cycleState(cosmos.t);
      setS({ status: cosmos.status, era: eraAt(cs.local), local: cs.local, cycle: cs.cycle, paused: cosmos.paused });
    };
    tick();
    const id = setInterval(tick, 200);
    return () => clearInterval(id);
  }, []);

  if (s.status === "loading") return null;

  if (s.status === "no-webgl") {
    return (
      <div role='note' className='glass max-w-[320px] rounded-2xl px-4 py-3'>
        <p className='font-mono text-[10px] uppercase tracking-[0.2em] text-muted'>Background · offline</p>
        <p className='mt-1 text-[14px] text-ink'>The animated universe needs WebGL.</p>
        <p className='mt-1 text-[12px] leading-[1.5] text-muted'>
          Turn on hardware acceleration in your browser settings, then reload.
        </p>
      </div>
    );
  }

  if (s.status === "still") {
    return (
      <div className='glass flex max-w-[360px] items-center gap-4 rounded-2xl px-4 py-3'>
        <div>
          <p className='font-mono text-[10px] uppercase tracking-[0.2em] text-muted'>Era 09 · Still</p>
          <p className='mt-1 text-[15px] font-semibold text-ink'>Nebula</p>
          <p className='text-[12px] leading-[1.5] text-muted'>
            Paused because your device is set to reduce motion. Press play to watch the universe from the Big Bang.
          </p>
        </div>
        <IconBtn label='Play the universe animation' onClick={() => playUniverse({ fromStart: true })}>
          ▶
        </IconBtn>
      </div>
    );
  }

  const progress = s.local / CYCLE;
  return (
    <div className='glass flex items-center gap-3 rounded-2xl px-4 py-3'>
      <div className='min-w-[200px]' aria-hidden='true'>
        <div className='flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-muted'>
          <span>Era {s.era.n}</span>
          <span>{s.paused ? "Paused" : `Universe ${s.cycle} · ${Math.round(progress * 100)}%`}</span>
        </div>
        <AnimatePresence mode='wait' initial={false}>
          <motion.div
            key={s.era.name}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
          >
            <p className='mt-1 text-[15px] font-semibold text-ink'>{s.era.name}</p>
            <p className='font-mono text-[11px] text-cyan'>{s.era.when}</p>
          </motion.div>
        </AnimatePresence>
        <div className='mt-2 h-[2px] overflow-hidden rounded-full bg-line'>
          <div className='h-full bg-gradient-to-r from-cyan via-violet to-pink' style={{ width: `${progress * 100}%` }} />
        </div>
      </div>
      {s.paused ? (
        <IconBtn label='Resume the universe animation' onClick={() => (cosmos.paused = false)}>
          ▶
        </IconBtn>
      ) : (
        <IconBtn label='Pause the universe animation' onClick={() => (cosmos.paused = true)}>
          ❚❚
        </IconBtn>
      )}
      <IconBtn label='Replay the universe from the Big Bang' onClick={() => cosmos.replay()}>
        ↻
      </IconBtn>
    </div>
  );
};

export default EraCaption;
