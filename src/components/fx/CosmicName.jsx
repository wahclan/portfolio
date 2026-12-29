import { useState } from "react";
import { Link } from "react-router-dom";

import { cosmos, playUniverse } from "../../lib/cosmos";
import Logo from "../ui/Logo";

// Your name as a glowing "cosmic" button: goes to the home page and replays the universe from the Big Bang.
const CosmicName = ({ name, tagline }) => {
  const [burst, setBurst] = useState(0);

  const onClick = () => {
    window.scrollTo({ top: 0 });
    if (cosmos.status === "no-webgl") return;
    if (cosmos.frozen) playUniverse({ fromStart: true });
    else cosmos.replay();
    setBurst((b) => b + 1);
  };

  return (
    <Link
      to='/'
      onClick={onClick}
      className='cosmic-btn group'
      aria-label={`${name}: home, and replay the universe from the Big Bang`}
      title='Home · replay the universe'
    >
      <span aria-hidden='true' className='cosmic-stars' />
      {burst > 0 && <span key={burst} aria-hidden='true' className='cosmic-ripple' />}
      <Logo className='relative h-8 w-8 shrink-0' />
      <span className='relative leading-tight'>
        <span className='cosmic-text block text-[15px] font-semibold'>{name}</span>
        <span className='hidden font-mono text-[10px] uppercase tracking-[0.18em] text-muted sm:block'>{tagline}</span>
      </span>
    </Link>
  );
};

export default CosmicName;
