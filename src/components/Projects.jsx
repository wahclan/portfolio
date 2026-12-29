import { forwardRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { SectionWrapper } from "../hoc";
import { projects, projectFilters, profile } from "../constants";
import SectionHeading from "./ui/SectionHeading";

const ProjectCard = forwardRef(({ project }, ref) => {
  const { name, description, tags, image, imageFit, source_code_link, link_label, category } = project;
  return (
    <motion.li
      ref={ref}
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className='card card-lift relative flex flex-col overflow-hidden'
    >
      <div className='h-[170px] overflow-hidden border-b border-line bg-void'>
        <img
          src={image}
          alt=''
          loading='lazy'
          className={`h-full w-full ${imageFit === "contain" ? "object-contain p-10" : "object-cover object-top opacity-90"}`}
        />
      </div>
      <div className='flex flex-1 flex-col p-6'>
        <p className='text-[12px] text-muted'>{projectFilters.find((f) => f.id === category)?.label}</p>
        <h3 className='mt-1 text-[18px] font-semibold text-ink'>{name}</h3>
        <p className='mt-2 flex-1 text-[14px] leading-[1.6] text-muted'>{description}</p>
        <p className='mt-4 text-[12px] text-muted'>{tags.map((t) => t.name).join(" · ")}</p>
        {source_code_link ? (
          <a
            href={source_code_link}
            target='_blank'
            rel='noopener noreferrer'
            className='mt-4 self-start text-[14px] font-semibold text-cyan after:absolute after:inset-0 hover:underline'
          >
            {link_label || "View project"} ↗<span className='sr-only'>: {name} (opens in a new tab)</span>
          </a>
        ) : (
          <p className='mt-4 text-[13px] text-muted'>Internal tool · demo on request</p>
        )}
      </div>
    </motion.li>
  );
});
ProjectCard.displayName = "ProjectCard";

const Projects = () => {
  const [filter, setFilter] = useState("all");
  const shown = filter === "all" ? projects : projects.filter((p) => p.category === filter);

  return (
    <>
      <div className='flex flex-wrap items-end justify-between gap-6'>
        <SectionHeading label='Projects' title='More things I&apos;ve built' />
        <div role='group' aria-label='Filter projects' className='flex flex-wrap gap-1 rounded-full border border-line bg-space/60 p-1'>
          {projectFilters.map((f) => (
            <button
              key={f.id}
              type='button'
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={`min-h-[36px] rounded-full px-4 text-[14px] transition ${
                filter === f.id ? "bg-white/10 text-ink" : "text-muted hover:text-ink"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>
      <p role='status' className='sr-only'>
        Showing {shown.length} projects
      </p>
      <motion.ul layout className='mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3'>
        <AnimatePresence mode='popLayout'>
          {shown.map((p) => (
            <ProjectCard key={p.name} project={p} />
          ))}
        </AnimatePresence>
      </motion.ul>
      <p className='mt-10 text-[15px] text-muted'>
        More on{" "}
        <a href={profile.github} target='_blank' rel='noopener noreferrer' className='text-ink underline underline-offset-4'>
          GitHub<span className='sr-only'> (opens in a new tab)</span>
        </a>
        .
      </p>
    </>
  );
};

export default SectionWrapper(Projects, "projects");
