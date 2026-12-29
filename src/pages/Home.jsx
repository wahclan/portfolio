import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import { SectionWrapper } from "../hoc";
import { caseStudy, profile, strengths } from "../constants";
import { fadeIn } from "../utils/motion";
import SectionHeading from "../components/ui/SectionHeading";
import PackageCards from "../components/offer/PackageCards";
import UniverseControl from "../components/fx/UniverseControl";

const TRUST = ["WCAG 2.2 AA", "Next.js & React", "6+ years in IT", "CCNP Enterprise"];

const Hero = () => (
  <section className='relative flex min-h-[92svh] items-center pt-[72px]'>
    <div
      aria-hidden='true'
      className='pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_65%_at_20%_55%,rgba(4,5,13,0.75),rgba(4,5,13,0.3)_60%,transparent_85%)]'
    />
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
      className='container-x relative'
    >
      {profile.available && (
        <p className='inline-flex items-center gap-2 rounded-full border border-line bg-space/70 px-3 py-1 text-[13px] text-ink'>
          <span aria-hidden='true' className='h-2 w-2 rounded-full bg-ok' />
          {profile.availability}
        </p>
      )}
      <h1 className='mt-6 max-w-[16ch] text-[44px] font-semibold leading-[1.02] tracking-tight text-ink sm:text-[64px] lg:text-[76px]'>
        Websites that win you <span className='text-cyan'>clients.</span>
      </h1>
      <p className='mt-6 max-w-xl text-[18px] leading-[1.6] text-muted sm:text-[20px]'>
        Fast, accessible sites for growing businesses in {profile.location.split(",")[0]} and beyond. Designed, built and
        looked after by one developer.
      </p>
      <div className='mt-9 flex flex-wrap gap-3'>
        <Link to='/packages' className='btn-primary text-[16px]'>
          See packages
        </Link>
        <Link to='/work' className='btn-ghost text-[16px]'>
          View work
        </Link>
      </div>
      <ul className='mt-12 flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-muted' aria-label='Highlights'>
        {TRUST.map((t) => (
          <li key={t} className='flex items-center gap-2'>
            <span aria-hidden='true' className='h-1 w-1 rounded-full bg-cyan' />
            {t}
          </li>
        ))}
      </ul>
    </motion.div>
    <div className='container-x absolute inset-x-0 bottom-6 flex justify-end'>
      <UniverseControl />
    </div>
  </section>
);

const Benefits = SectionWrapper(
  () => (
    <ul className='grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4'>
      {strengths.map((s, i) => (
        <motion.li key={s.title} variants={fadeIn("up", "tween", i * 0.05)} className='bg-space/90 p-6'>
          <h2 className='text-[18px] font-semibold text-ink'>{s.title}</h2>
          <p className='mt-1.5 text-[15px] leading-[1.55] text-muted'>{s.text}</p>
        </motion.li>
      ))}
    </ul>
  ),
  "",
  { tight: true }
);

const Featured = SectionWrapper(() => (
  <>
    <SectionHeading label='Featured work' title={caseStudy.title} />
    <motion.div variants={fadeIn()} className='card mt-10 grid overflow-hidden lg:grid-cols-[1.2fr_1fr]'>
      <div className='p-7 sm:p-10'>
        <p className='text-[14px] text-muted'>Client · {caseStudy.client}</p>
        <p className='mt-3 text-[18px] leading-[1.6] text-ink/90'>{caseStudy.summary}</p>
        <div className='mt-8 flex flex-wrap gap-3'>
          <Link to='/work' className='btn-ghost'>
            Read the case study
          </Link>
          <a href={caseStudy.url} target='_blank' rel='noopener noreferrer' className='btn-ghost !border-transparent text-muted hover:text-ink'>
            Visit site ↗<span className='sr-only'> (opens in a new tab)</span>
          </a>
        </div>
      </div>
      <dl className='grid grid-cols-2 border-t border-line lg:border-l lg:border-t-0'>
        {caseStudy.results.map((r, i) => (
          <div key={r.label} className={`flex flex-col p-6 sm:p-8 ${i % 2 === 0 ? "border-r border-line" : ""} ${i < 2 ? "border-b border-line" : ""}`}>
            <dt className='order-2 mt-2 text-[14px] text-muted'>{r.label}</dt>
            <dd className='order-1 text-[32px] font-semibold leading-none text-ink'>{r.value}</dd>
          </div>
        ))}
      </dl>
    </motion.div>
  </>
));

const PackagesPreview = SectionWrapper(() => (
  <>
    <div className='flex flex-wrap items-end justify-between gap-6'>
      <SectionHeading label='Packages' title='Clear prices. No surprises.' />
      <Link to='/packages' className='text-[15px] font-semibold text-cyan hover:underline'>
        Compare packages & care plans →
      </Link>
    </div>
    <div className='mt-12'>
      <PackageCards compact />
    </div>
  </>
));

const ClosingCta = SectionWrapper(() => (
  <motion.div variants={fadeIn()} className='card flex flex-col items-start justify-between gap-6 p-8 sm:flex-row sm:items-center sm:p-10'>
    <div>
      <h2 className='text-[26px] font-semibold text-ink sm:text-[30px]'>Ready to launch?</h2>
      <p className='mt-2 text-muted'>Pick a package and get an estimate in two minutes.</p>
    </div>
    <Link to='/contact' className='btn-primary text-[16px]'>
      Start a project
    </Link>
  </motion.div>
));

const Home = () => (
  <>
    <Hero />
    <Benefits />
    <Featured />
    <PackagesPreview />
    <ClosingCta />
  </>
);

export default Home;
