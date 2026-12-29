# SAMIR.DEV — freelance web developer portfolio

A space-themed portfolio built from scratch with React, Vite, Tailwind CSS, Framer Motion and Three.js.

## Pages

The site is split into tabs, each its own page: **Home** (`/`), **Work** (`/work`), **Packages** (`/packages`), **About** (`/about`) and **Contact** (`/contact`). `vercel.json` sends every route to `index.html` so direct links work.

- **Home:** short pitch, four benefits, a featured case study, package cards, call to action.
- **Work:** the Firetronics case study and a filterable project grid.
- **Packages:** three packages, monthly care plans, add-ons, process and FAQ.
- **About:** short bio, experience, skills, certifications and the terminal playground.
- **Contact:** five forms. "Get a quote" lets clients pick a package, a care plan and add-ons, and shows a live estimate that is included in the email.

## Editing prices and packages

All packages, care plans and add-ons live in `src/constants/offer.js`. **The prices there are placeholders: set your real ones.** Links can pre-fill the quote form, e.g. `/contact?form=quote&package=business&care=pro`.

Other copy (benefits, process, FAQ, case study, experience, projects) is in `src/constants/index.js`.

## Background

The universe life cycle (`src/components/three/Cosmos.jsx`, timeline in `src/lib/cosmos.js`) plays on the home page only. On other pages it holds still behind a dark veil to keep them calm. A small control in the hero pauses or replays it, and visitors who prefer reduced motion see a still nebula with a Play button. Clicking your name in the navbar goes home and replays it.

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

Real headings and landmarks on every page, keyboard-friendly tabs and forms, errors announced and linked to their fields, focus moved to the page on navigation, and a pause control for the only moving background.
