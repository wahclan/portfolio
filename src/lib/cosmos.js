// One shared clock for the background's life-cycle animation.
// The WebGL scene advances `t` each frame (so it pauses when the tab is hidden);
// the era caption in the hero reads it. Times are in seconds of animation.

export const TIMELINE = {
  bang: 1.8, // singularity until here, then the Big Bang
  cool: 6, // plasma has cooled and dimmed (recombination done)
  stars: 6.8, // first stars begin to ignite
  form: 8.5, // galaxy starts assembling
  formed: 16, // galaxy fully formed
  decay: 23, // stars begin to burn out
  blackHole: 25.5, // central black hole dominates
  evaporate: 31.5, // black hole evaporates
  nebula: 30.5, // nebula begins to bloom
  end: 36, // nebula fully formed
  hold: 14, // seconds the finished nebula plays before collapsing
  crunch: 3.5, // seconds for the nebula to collapse into a new singularity
};

// One full cycle; after this the universe is reborn and everything plays again.
export const CYCLE = TIMELINE.end + TIMELINE.hold + TIMELINE.crunch;
const CRUNCH_START = TIMELINE.end + TIMELINE.hold;

const smooth = (a, b, x) => {
  const k = Math.min(Math.max((x - a) / (b - a), 0), 1);
  return k * k * (3 - 2 * k);
};

// Time within the current cycle, which cycle we're on, and how far the collapse has gone (0–1).
export const cycleState = (t) => {
  const local = t % CYCLE;
  return { local, cycle: Math.floor(t / CYCLE) + 1, crunch: smooth(CRUNCH_START, CYCLE, local) };
};

export const ERAS = [
  { at: 0, n: "00", name: "Singularity", when: "t = 0" },
  { at: 1.8, n: "01", name: "Big Bang", when: "10⁻³² seconds" },
  { at: 3.2, n: "02", name: "Recombination", when: "380,000 years" },
  { at: 6.8, n: "03", name: "First stars", when: "~200 million years" },
  { at: 9.5, n: "04", name: "Galaxy formation", when: "~1 billion years" },
  { at: 16, n: "05", name: "Stellar era", when: "13.8 billion years · you are here" },
  { at: 23, n: "06", name: "Degenerate era", when: "10¹⁵ years" },
  { at: 26.3, n: "07", name: "Black hole era", when: "10⁴⁰ years" },
  { at: 31.2, n: "08", name: "Heat death", when: "10¹⁰⁰ years" },
  { at: 33, n: "09", name: "Nebula", when: "a new stellar nursery" },
  { at: 36 + 14, n: "10", name: "Big Bounce", when: "collapsing into a new universe" },
];

export const MOTION_EVENT = "cosmos-motion";
const MOTION_KEY = "cosmos-motion-on";

export const cosmos = {
  t: 0,
  active: false, // true once the WebGL scene is running
  frozen: false, // still image: the device asks for reduced motion and the visitor hasn't pressed Play
  hold: false, // paused while the boot screen covers the page
  paused: false, // the visitor pressed Pause
  routePaused: false, // held still on pages other than Home, to keep them calm
  status: "loading", // loading | running | still | no-webgl
  replay() {
    this.t = 0;
    this.paused = false;
  },
};

// Has the visitor chosen to play the animation even though their device asks for reduced motion?
export const motionOverride = () => {
  try {
    return window.localStorage.getItem(MOTION_KEY) === "1";
  } catch {
    return false;
  }
};

// Start the animation on request (Play button, or clicking the name), overriding reduced motion.
export const playUniverse = ({ fromStart = false } = {}) => {
  try {
    window.localStorage.setItem(MOTION_KEY, "1");
  } catch {
    /* ignore */
  }
  cosmos.paused = false;
  if (fromStart) cosmos.t = 0;
  window.dispatchEvent(new CustomEvent(MOTION_EVENT, { detail: { on: true } }));
};

export const eraAt = (t) => {
  let e = ERAS[0];
  for (const x of ERAS) if (t >= x.at) e = x;
  return e;
};

// Dev only: lets you scrub the timeline from the console, e.g. __cosmos.t = 20
if (import.meta.env.DEV && typeof window !== "undefined") window.__cosmos = cosmos;
