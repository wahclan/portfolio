import { useEffect, useState } from "react";

import { cosmos, cycleState, eraAt, playUniverse } from "../../lib/cosmos";

const Btn = ({ label, onClick, children }) => (
  <button
    type='button'
    onClick={onClick}
    aria-label={label}
    title={label}
    className='flex h-8 w-8 items-center justify-center rounded-full text-[13px] text-muted transition hover:bg-white/10 hover:text-ink'
  >
    <span aria-hidden='true'>{children}</span>
  </button>
);

// A small, quiet pill in the corner: which era the background shows, with pause and replay.
// Pausing is required for animation that runs indefinitely (WCAG 2.2.2).
const UniverseControl = () => {
  const [s, setS] = useState({ status: "loading", era: eraAt(0), paused: false });

  useEffect(() => {
    const tick = () => setS({ status: cosmos.status, era: eraAt(cycleState(cosmos.t).local), paused: cosmos.paused });
    tick();
    const id = setInterval(tick, 400);
    return () => clearInterval(id);
  }, []);

  if (s.status === "loading" || s.status === "no-webgl") return null;

  return (
    <div className='inline-flex items-center gap-1 rounded-full border border-line bg-space/70 py-1 pl-3 pr-1 backdrop-blur'>
      {s.status === "still" ? (
        <>
          <span className='hidden pr-1 font-mono text-[11px] text-muted sm:inline'>Background paused (reduced motion)</span>
          <Btn label='Play the background animation' onClick={() => playUniverse({ fromStart: true })}>
            ▶
          </Btn>
        </>
      ) : (
        <>
          <span aria-hidden='true' className={`h-1.5 w-1.5 rounded-full ${s.paused ? "bg-muted" : "bg-cyan"}`} />
          <span className='hidden px-1.5 font-mono text-[11px] text-muted sm:inline' aria-hidden='true'>
            {s.era.name}
          </span>
          {s.paused ? (
            <Btn label='Resume the background animation' onClick={() => (cosmos.paused = false)}>
              ▶
            </Btn>
          ) : (
            <Btn label='Pause the background animation' onClick={() => (cosmos.paused = true)}>
              ❚❚
            </Btn>
          )}
          <Btn label='Replay the background from the Big Bang' onClick={() => cosmos.replay()}>
            ↻
          </Btn>
        </>
      )}
    </div>
  );
};

export default UniverseControl;
