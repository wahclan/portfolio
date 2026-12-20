import { useState } from "react";

import { cosmos, playUniverse } from "../../lib/cosmos";
import { useReducedMotion } from "../../lib/hooks";
import Logo from "../ui/Logo";

// Your name as a glowing "cosmic" button. Clicking it flies back to the top and
// replays the universe from the Big Bang. Clicking is an explicit request, so it plays
// even when the device asks for reduced motion (the scroll itself stays instant then).
const CosmicName = ({ name, tagline, onActivate }) => {
  const reduce = useReducedMotion();
  const [burst, setBurst] = useState(0);

  const onClick = (e) => {
    e.preventDefault();
    onActivate?.();
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    document.getElementById("main")?.focus({ preventScroll: true });
    if (cosmos.status === "no-webgl") return;
    if (cosmos.frozen) playUniverse({ fromStart: true });
    else cosmos.replay();
    setBurst((b) => b + 1); // restarts the click ripple
  };

  return (
    <a
      href='#top'
      onClick={onClick}
      className='cosmic-btn group'
      aria-label={`${name}: replay the universe from the Big Bang`}
      title='Replay the universe from the Big Bang'
    >
      <span aria-hidden='true' className='cosmic-stars' />
      {burst > 0 && <span key={burst} aria-hidden='true' className='cosmic-ripple' />}
      <Logo className='relative h-8 w-8 shrink-0' />
      <span className='relative leading-tight'>
        <span className='cosmic-text block text-[15px] font-semibold'>{name}</span>
        <span className='hidden font-mono text-[10px] uppercase tracking-[0.2em] text-muted transition group-hover:text-cyan sm:block'>
          <span className='group-hover:hidden group-focus-visible:hidden'>{tagline}</span>
          <span className='hidden group-hover:inline group-focus-visible:inline'>↻ Replay the universe</span>
        </span>
      </span>
    </a>
  );
};

export default CosmicName;
