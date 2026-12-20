import { forwardRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { SectionWrapper } from "../hoc";
import { projects, projectFilters, profile } from "../constants";
import { useTilt } from "../lib/hooks";
import SectionHeading from "./ui/SectionHeading";

const ProjectCard = forwardRef(({ project, index }, ref) => {
  const tilt = useTilt(9);
  const { name, description, tags, image, imageFit, source_code_link, link_label, category } = project;
  return (
    <motion.li
      ref={ref}
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
    >
      <div ref={tilt} className='tilt glass relative flex h-full flex-col overflow-hidden rounded-2xl'>
        <div className='relative h-[190px] overflow-hidden border-b border-line bg-void'>
          <img
            src={image}
            alt=''
            loading='lazy'
            className={`h-full w-full ${imageFit === "contain" ? "object-contain p-10" : "object-cover object-top opacity-90"}`}
          />
          <div className='absolute inset-x-0 top-0 flex justify-between p-3 font-mono text-[10px] uppercase tracking-[0.2em]'>
            <span className='rounded-md bg-space/85 px-2 py-1 text-cyan'>
              {projectFilters.find((f) => f.id === category)?.label}
            </span>
            <span className='rounded-md bg-space/85 px-2 py-1 text-muted' aria-hidden='true'>
              M-{String(index + 1).padStart(3, "0")}
            </span>
          </div>
        </div>
        <div className='flex flex-1 flex-col p-6' style={{ transform: "translateZ(30px)" }}>
          <h3 className='text-[20px] font-semibold text-ink'>{name}</h3>
          <p className='mt-2 flex-1 text-[14px] leading-[1.65] text-muted'>{description}</p>
          <ul className='mt-4 flex flex-wrap gap-2' aria-label='Tags'>
            {tags.map((t) => (
              <li key={t.name} className='font-mono text-[12px] text-violet'>
                #{t.name}
              </li>
            ))}
          </ul>
          {source_code_link ? (
            <a
              href={source_code_link}
              target='_blank'
              rel='noopener noreferrer'
              className='mt-5 inline-flex items-center gap-1 self-start text-[14px] font-semibold text-cyan after:absolute after:inset-0 after:z-10 hover:underline'
            >
              {link_label || "View project"} <span aria-hidden='true'>↗</span>
              <span className='sr-only'>: {name} (opens in a new tab)</span>
            </a>
          ) : (
            <p className='mt-5 font-mono text-[12px] text-muted'>Internal tool · demo on request</p>
          )}
        </div>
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
      <SectionHeading
        index='03'
        label='Mission archive'
        title="More things I've built"
        intro='Client work, full-stack apps and AI experiments. Filter by type.'
      />

      <div role='group' aria-label='Filter projects' className='mt-10 flex flex-wrap gap-2'>
        {projectFilters.map((f) => {
          const count = f.id === "all" ? projects.length : projects.filter((p) => p.category === f.id).length;
          return (
            <button
              key={f.id}
              type='button'
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={`min-h-[40px] rounded-full border px-4 font-mono text-[13px] transition ${
                filter === f.id ? "border-cyan bg-cyan/10 text-ink" : "border-line text-muted hover:border-cyan/40 hover:text-ink"
              }`}
            >
              {f.label} <span className='text-muted'>{count}</span>
            </button>
          );
        })}
      </div>
      <p role='status' className='sr-only'>
        Showing {shown.length} projects
      </p>

      <motion.ul layout className='mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
        <AnimatePresence mode='popLayout'>
          {shown.map((p) => (
            <ProjectCard key={p.name} project={p} index={projects.indexOf(p)} />
          ))}
        </AnimatePresence>
      </motion.ul>

      <p className='mt-10 text-muted'>
        More code on{" "}
        <a href={profile.github} target='_blank' rel='noopener noreferrer' className='text-ink underline underline-offset-4'>
          GitHub<span className='sr-only'> (opens in a new tab)</span>
        </a>{" "}
        and models on{" "}
        <a href={profile.huggingface} target='_blank' rel='noopener noreferrer' className='text-ink underline underline-offset-4'>
          Hugging Face<span className='sr-only'> (opens in a new tab)</span>
        </a>
        .
      </p>
    </>
  );
};

export default SectionWrapper(Projects, "projects");
