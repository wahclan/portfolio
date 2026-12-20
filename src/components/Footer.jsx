import { navLinks, profile } from "../constants";
import { openContactForm } from "../utils/prefill";
import { FORMS } from "./contact/forms";
import Logo from "./ui/Logo";

const Footer = () => (
  <footer className='relative overflow-hidden border-t border-line bg-space/70 backdrop-blur'>
    <div className='container-x grid gap-10 py-16 md:grid-cols-[1.3fr_1fr_1fr_1fr]'>
      <div>
        <div className='flex items-center gap-3'>
          <Logo />
          <span className='font-semibold text-ink'>{profile.name}</span>
        </div>
        <p className='mt-4 max-w-sm text-[15px] leading-[1.7] text-muted'>
          Freelance web developer in {profile.location}. Fast, accessible websites and web apps, with the IT side
          handled.
        </p>
        {profile.available && (
          <p className='mt-5 inline-flex items-center gap-2 font-mono text-[12px] text-ok'>
            <span aria-hidden='true' className='h-2 w-2 rounded-full bg-ok animate-pulse-dot' />
            {profile.availability}
          </p>
        )}
      </div>
      <nav aria-label='Footer'>
        <h2 className='font-mono text-[12px] uppercase tracking-[0.2em] text-cyan'>Navigate</h2>
        <ul className='mt-4 space-y-2'>
          {navLinks.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} className='text-muted hover:text-ink'>
                {n.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div>
        <h2 className='font-mono text-[12px] uppercase tracking-[0.2em] text-cyan'>Get in touch</h2>
        <ul className='mt-4 space-y-2'>
          {FORMS.map((f) => (
            <li key={f.id}>
              <a
                href={`#contact/${f.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  openContactForm(f.id);
                }}
                className='text-muted hover:text-ink'
              >
                {f.title}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h2 className='font-mono text-[12px] uppercase tracking-[0.2em] text-cyan'>Elsewhere</h2>
        <ul className='mt-4 space-y-2'>
          <li>
            <a href={`mailto:${profile.email}`} className='text-muted hover:text-ink [overflow-wrap:anywhere]'>
              Email
            </a>
          </li>
          {[
            ["LinkedIn", profile.linkedin],
            ["GitHub", profile.github],
            ["Hugging Face", profile.huggingface],
          ].map(([l, h]) => (
            <li key={l}>
              <a href={h} target='_blank' rel='noopener noreferrer' className='text-muted hover:text-ink'>
                {l}
                <span className='sr-only'> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>

    <p
      aria-hidden='true'
      className='outline-text pointer-events-none select-none whitespace-nowrap px-4 text-center font-display text-[17vw] leading-[0.8] tracking-tight'
    >
      SAMIR.DEV
    </p>

    <div className='container-x flex flex-wrap items-center justify-between gap-4 border-t border-line py-6 font-mono text-[12px] text-muted'>
      <p>
        © {new Date().getFullYear()} {profile.name} · Built from scratch with React, Three.js and GLSL
      </p>
      <p>
        <kbd className='rounded border border-line px-1.5 py-0.5'>Ctrl</kbd> + <kbd className='rounded border border-line px-1.5 py-0.5'>K</kbd> to
        jump anywhere
      </p>
      <a href='#top' className='hover:text-ink'>
        Return to launch ↑
      </a>
    </div>
  </footer>
);

export default Footer;
