# SAMIR.DEV — freelance web developer portfolio

A space-themed portfolio built from scratch with React, Vite, Tailwind CSS, Framer Motion and Three.js.

## What's in it

- **Universe life cycle** (`src/components/three/Cosmos.jsx`): the background plays the life of a universe on a loop of about 54 seconds. It runs from a pulsing singularity through the Big Bang, the cooling plasma, the first stars igniting, the gas collapsing into a spiral galaxy, stars burning out, a central black hole and its evaporation, and a churning nebula, which then collapses into a new singularity (a "Big Bounce") so the next universe begins. About 70,000 particles each carry a Big Bang trajectory and a home in the galaxy, and a GLSL shader blends between them on a shared clock (`src/lib/cosmos.js`). A full-screen shader draws the flash, the plasma glow, the black hole and the nebula. A readout in the hero names the current era and has a replay button. The camera still flies through the scene as you scroll. Visitors whose device asks for reduced motion (for example Windows → Settings → Accessibility → Visual effects → Animation effects off) get the finished nebula, held still, with a Play button that overrides it; the choice is remembered. A Pause button stops the animation at any time, as WCAG 2.2.2 requires. If WebGL is unavailable the readout says so. The browser console logs one line, `[SAMIR.DEV] Universe background: …`, naming the mode. To change the pacing (including how long the nebula plays before it collapses: `hold`), edit `TIMELINE` and `ERAS` in `src/lib/cosmos.js`. In `npm run dev` you can scrub the timeline from the browser console with `__cosmos.t = 20`.
- **Cosmic name button** (`src/components/fx/CosmicName.jsx`): your name in the navbar has an orbiting rainbow rim and twinkling stars. Clicking it flies back to the top and replays the universe from the Big Bang.
- **Orbital services** (`Services.jsx`): each service is a planet. The planets, the tabs (arrow keys work) and the detail panel stay in sync.
- **Mission terminal** (`MissionControl.jsx`): a working terminal with commands, Tab completion and history. Try `help`, `whoami`, `services` or `hire`.
- **Flight plan** (`Process.jsx`): an SVG route drawn as you scroll, with a rocket that follows the curve.
- **Contact hub** (`Contact.jsx`, `contact/`): five forms (project quote wizard, quick question, website audit, discovery call, support & care) with validation, drafts saved on the visitor's device, a spam honeypot and shareable links such as `/#contact/audit`.
- **Extras**: a boot sequence once per visit, a cursor glow, a side HUD on wide screens, decoding headings, a Ctrl/Cmd + K command palette and a scroll progress bar.

## Editing content

Almost all text lives in `src/constants/index.js`: profile and availability, services and prices (`from: "$1,500"` shows "From $1,500"), the case study, projects, process steps, FAQ, experience, skills and certifications.

The contact forms are defined as data in `src/components/contact/forms.js`. To add a field or a whole new form, edit that file; the engine in `ContactForm.jsx` renders, validates and sends it.

## Email delivery

Forms send through [EmailJS](https://www.emailjs.com/). Set these environment variables (locally in `.env`, and in Vercel under Project → Settings → Environment Variables):

```
VITE_APP_EMAILJS_SERVICE_ID=...
VITE_APP_EMAILJS_TEMPLATE_ID=...
VITE_APP_EMAILJS_PUBLIC_KEY=...
```

The template receives `from_name`, `from_email`, `subject` and `message` (a formatted summary of every answer). Without these variables, submitting a form opens the visitor's email app with the message filled in, so nothing is lost.

## Commands

```
npm install
npm run dev      # local dev server
npm run build    # production build in dist/
npm run preview  # serve the build
```

## Accessibility

Headings are real text for screen readers, even while they animate. All controls work by keyboard. Form errors are announced and linked to their fields. Every animation, including the universe background, stops when the visitor's system asks for reduced motion.
