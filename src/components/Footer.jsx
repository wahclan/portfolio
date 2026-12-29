import { Link } from "react-router-dom";

import { navLinks, profile } from "../constants";
import { packages } from "../constants/offer";
import Logo from "./ui/Logo";

const Footer = () => (
  <footer className='relative border-t border-line bg-space/80 backdrop-blur'>
    <div className='container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]'>
      <div>
        <div className='flex items-center gap-3'>
          <Logo />
          <span className='font-semibold text-ink'>{profile.name}</span>
        </div>
        <p className='mt-4 max-w-xs text-[15px] leading-[1.6] text-muted'>Fast, accessible websites for growing businesses.</p>
        <Link to='/contact' className='btn-primary mt-6 !py-2 text-[14px]'>
          Start a project
        </Link>
      </div>
      <nav aria-label='Footer'>
        <h2 className='text-[14px] font-semibold text-ink'>Pages</h2>
        <ul className='mt-4 space-y-2 text-[15px]'>
          {navLinks.map((n) => (
            <li key={n.path}>
              <Link to={n.path} className='text-muted hover:text-ink'>
                {n.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div>
        <h2 className='text-[14px] font-semibold text-ink'>Packages</h2>
        <ul className='mt-4 space-y-2 text-[15px]'>
          {packages.map((p) => (
            <li key={p.id}>
              <Link to={`/contact?form=quote&package=${p.id}`} className='text-muted hover:text-ink'>
                {p.name}
              </Link>
            </li>
          ))}
          <li>
            <Link to='/packages#care' className='text-muted hover:text-ink'>
              Care plans
            </Link>
          </li>
        </ul>
      </div>
      <div>
        <h2 className='text-[14px] font-semibold text-ink'>Connect</h2>
        <ul className='mt-4 space-y-2 text-[15px]'>
          <li>
            <a href={`mailto:${profile.email}`} className='text-muted hover:text-ink'>
              Email
            </a>
          </li>
          {[
            ["LinkedIn", profile.linkedin],
            ["GitHub", profile.github],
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
    <div className='container-x flex flex-wrap items-center justify-between gap-3 border-t border-line py-6 text-[13px] text-muted'>
      <p>
        © {new Date().getFullYear()} {profile.name} · {profile.location}
      </p>
      <p>Prices in CAD</p>
    </div>
  </footer>
);

export default Footer;
