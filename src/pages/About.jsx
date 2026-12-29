import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import { SectionWrapper } from "../hoc";
import { certifications, education, experiences, profile, skillGroups, stats } from "../constants";
import { fadeIn } from "../utils/motion";
import PageHeader from "../components/ui/PageHeader";
import SectionHeading from "../components/ui/SectionHeading";
import Terminal from "../components/Terminal";

const Story = SectionWrapper(() => (
  <div className='grid gap-12 lg:grid-cols-[1fr_1fr]'>
    <motion.div variants={fadeIn()} className='space-y-5 text-[17px] leading-[1.7] text-muted'>
      <p>
        Six years in IT taught me what breaks websites: expired SSL, emails that never arrive, forms nobody can use with a
        keyboard. I build sites where none of that happens.
      </p>
      <p>
        Before freelancing I supported 2,000+ users at CIBC, secured 100+ Linux servers at Rogers, and rebuilt the
        Firetronics website. I hold a CCNP Enterprise and a {education.degree} from {education.school}.
      </p>
      <div className='flex flex-wrap gap-3 pt-2'>
        <Link to='/contact' className='btn-primary'>
          Work with me
        </Link>
        <a href={profile.linkedin} target='_blank' rel='noopener noreferrer' className='btn-ghost'>
          LinkedIn ↗<span className='sr-only'> (opens in a new tab)</span>
        </a>
      </div>
    </motion.div>
    <motion.dl variants={fadeIn("up", "tween", 0.1)} className='grid grid-cols-2 gap-px self-start overflow-hidden rounded-2xl border border-line bg-line'>
      {stats.slice(0, 4).map((s) => (
        <div key={s.label} className='flex flex-col bg-space/90 p-6'>
          <dt className='order-2 mt-2 text-[14px] leading-[1.45] text-muted'>{s.label}</dt>
          <dd className='order-1 text-[30px] font-semibold leading-none text-ink'>{s.value}</dd>
        </div>
      ))}
    </motion.dl>
  </div>
), "story", { tight: true });

const Experience = SectionWrapper(() => (
  <>
    <SectionHeading label='Experience' title='Where I&apos;ve worked' />
    <ol className='mt-10 divide-y divide-line border-y border-line'>
      {experiences.map((e) => (
        <li key={e.title + e.company_name}>
          <details className='group'>
            <summary className='grid cursor-pointer gap-1 py-5 sm:grid-cols-[1fr_auto] sm:items-baseline'>
              <span>
                <span className='block text-[17px] font-semibold text-ink'>{e.title}</span>
                <span className='block text-[15px] text-muted'>{e.company_name}</span>
              </span>
              <span className='flex items-center gap-3 text-[14px] text-muted'>
                {e.date}
                <span aria-hidden='true' className='text-[18px] leading-none transition group-open:rotate-45'>
                  +
                </span>
              </span>
            </summary>
            <ul className='space-y-2 pb-6 pr-6'>
              {e.points.slice(0, 4).map((p) => (
                <li key={p} className='flex gap-3 text-[15px] leading-[1.6] text-ink/85'>
                  <span aria-hidden='true' className='text-cyan'>–</span>
                  {p}
                </li>
              ))}
            </ul>
          </details>
        </li>
      ))}
    </ol>
  </>
), "experience");

const Skills = SectionWrapper(() => (
  <div className='grid gap-10 lg:grid-cols-[1.4fr_1fr]'>
    <div>
      <SectionHeading label='Skills' title='Toolbox' />
      <dl className='mt-8 space-y-5'>
        {skillGroups.map((g) => (
          <div key={g.title} className='grid gap-2 sm:grid-cols-[180px_1fr]'>
            <dt className='text-[14px] font-medium text-ink'>{g.title}</dt>
            <dd className='text-[14px] leading-[1.6] text-muted'>{g.items.join(" · ")}</dd>
          </div>
        ))}
      </dl>
    </div>
    <div>
      <SectionHeading label='Certifications' title='Credentials' />
      <ul className='mt-8 space-y-3'>
        {certifications.map((c) => (
          <li key={c.name} className='flex items-baseline justify-between gap-4 border-b border-line pb-3 text-[15px]'>
            <span className='text-ink'>{c.name}</span>
            <span className='text-muted'>{c.issuer}</span>
          </li>
        ))}
      </ul>
    </div>
  </div>
), "skills");

const Playground = SectionWrapper(() => (
  <>
    <SectionHeading label='Playground' title='Try the terminal' intro='Type a command or tap one below.' />
    <motion.div variants={fadeIn()} className='mt-10 max-w-3xl'>
      <Terminal />
    </motion.div>
  </>
), "playground");

const About = () => (
  <>
    <PageHeader eyebrow='About' title={`Hi, I'm ${profile.name.split(" ")[0]}.`} intro='A web developer with an IT background, based in Durham Region.' />
    <Story />
    <Experience />
    <Skills />
    <Playground />
  </>
);

export default About;
