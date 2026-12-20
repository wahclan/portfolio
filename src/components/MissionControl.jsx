import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

import { SectionWrapper } from "../hoc";
import { certifications, experiences, profile, projects, services, skillGroups } from "../constants";
import { fadeIn } from "../utils/motion";
import { openContactForm } from "../utils/prefill";
import SectionHeading from "./ui/SectionHeading";

const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

// Each command returns lines of output; a line can be a string or { text, tone }.
const COMMANDS = {
  help: {
    desc: "list commands",
    run: () => [
      "Available commands:",
      ...Object.entries(COMMANDS)
        .filter(([, c]) => !c.hidden)
        .map(([k, c]) => `  ${k.padEnd(11)} ${c.desc}`),
      { text: "Tip: Tab completes, ↑ ↓ walk history.", tone: "muted" },
    ],
  },
  whoami: {
    desc: "who is behind this site",
    run: () => [
      `${profile.name} — freelance web developer`,
      `${profile.location}`,
      "6+ years in IT support, networking and infrastructure.",
      "CCNP Enterprise · BCS, Ontario Tech University",
    ],
  },
  services: {
    desc: "what I can build",
    run: () => services.map((s) => `  [${s.code}] ${s.title.padEnd(30)} ${s.from ? "from " + s.from : "custom quote"}`),
  },
  skills: {
    desc: "tech by module",
    run: () => skillGroups.map((g) => `  ${g.title}: ${g.items.slice(0, 6).join(", ")}${g.items.length > 6 ? ", …" : ""}`),
  },
  projects: {
    desc: "list missions",
    run: () => projects.map((p, i) => `  M-${String(i + 1).padStart(3, "0")}  ${p.name}`),
  },
  experience: {
    desc: "career log",
    run: () => experiences.map((e) => `  ${e.date.padEnd(22)} ${e.title} @ ${e.company_name.split(" ·")[0]}`),
  },
  certs: {
    desc: "certifications",
    run: () => certifications.map((c) => `  ✓ ${c.issuer} ${c.name}`),
  },
  contact: {
    desc: "how to reach me",
    run: () => [`  email     ${profile.email}`, `  linkedin  ${profile.linkedin}`, `  github    ${profile.github}`],
  },
  hire: {
    desc: "open the project quote form",
    run: () => {
      setTimeout(() => openContactForm("quote"), 400);
      return [{ text: "Opening a channel… routing you to the quote form.", tone: "ok" }];
    },
  },
  date: { desc: "local time in Ajax, ON", run: () => [new Date().toLocaleString("en-CA", { timeZone: profile.timezone })] },
  clear: { desc: "clear the screen", run: () => null },
  goto: {
    desc: "goto <section>  e.g. goto process",
    run: (arg) => {
      const map = { services: "services", work: "work", projects: "projects", process: "process", about: "about", faq: "faq", contact: "contact" };
      if (!map[arg]) return [{ text: `Unknown section. Try: ${Object.keys(map).join(", ")}`, tone: "err" }];
      setTimeout(() => go(map[arg]), 300);
      return [{ text: `Plotting course to ${arg}…`, tone: "ok" }];
    },
  },
  sudo: {
    hidden: true,
    desc: "",
    run: () => [{ text: "Permission denied. Nice try though. Run `hire` instead.", tone: "err" }],
  },
  ls: { hidden: true, desc: "", run: () => ["about.txt  services/  projects/  contact.sh"] },
};

const NAMES = Object.keys(COMMANDS);
const SUGGESTED = ["help", "whoami", "services", "projects", "skills", "hire"];

const Terminal = () => {
  const [lines, setLines] = useState([
    { text: "SAMIR.DEV mission terminal — type `help` to begin.", tone: "muted" },
  ]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  const [hIndex, setHIndex] = useState(-1);
  const out = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (out.current) out.current.scrollTop = out.current.scrollHeight;
  }, [lines]);

  const run = (raw) => {
    const cmd = raw.trim();
    if (!cmd) return;
    const [name, ...rest] = cmd.toLowerCase().split(/\s+/);
    const c = COMMANDS[name];
    setHistory((h) => [cmd, ...h].slice(0, 30));
    setHIndex(-1);
    if (name === "clear") return setLines([]);
    const res = c ? c.run(rest.join(" ")) : [{ text: `command not found: ${name}. Type \`help\`.`, tone: "err" }];
    setLines((l) => [...l, { text: `$ ${cmd}`, tone: "cmd" }, ...(res || []).map((r) => (typeof r === "string" ? { text: r } : r))]);
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      run(input);
      setInput("");
    } else if (e.key === "ArrowUp" && history.length) {
      e.preventDefault();
      const n = Math.min(hIndex + 1, history.length - 1);
      setHIndex(n);
      setInput(history[n]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const n = hIndex - 1;
      setHIndex(Math.max(n, -1));
      setInput(n >= 0 ? history[n] : "");
    } else if (e.key === "Tab" && input) {
      const match = NAMES.filter((n) => !COMMANDS[n].hidden && n.startsWith(input.toLowerCase()));
      if (match.length === 1) {
        e.preventDefault();
        setInput(match[0] + (match[0] === "goto" ? " " : ""));
      }
    }
  };

  const toneClass = { cmd: "text-cyan", err: "text-[#ff9ba8]", ok: "text-ok", muted: "text-muted" };

  return (
    <div className='glass hud-frame overflow-hidden rounded-3xl'>
      <div className='flex items-center justify-between border-b border-line px-5 py-3'>
        <div className='flex gap-2' aria-hidden='true'>
          <span className='h-3 w-3 rounded-full bg-[#ff6b81]' />
          <span className='h-3 w-3 rounded-full bg-[#ffc56b]' />
          <span className='h-3 w-3 rounded-full bg-ok' />
        </div>
        <span className='font-mono text-[11px] tracking-[0.2em] text-muted'>samir@orbit: ~</span>
        <span className='w-12' />
      </div>

      <div
        ref={out}
        role='log'
        aria-live='polite'
        aria-label='Terminal output'
        onClick={() => inputRef.current?.focus()}
        className='terminal-scan h-[340px] overflow-y-auto px-5 py-4 font-mono text-[13px] leading-6 sm:h-[380px]'
      >
        {lines.map((l, i) => (
          <pre key={i} className={`whitespace-pre-wrap break-words font-mono ${toneClass[l.tone] || "text-ink/90"}`}>
            {l.text}
          </pre>
        ))}
        <div className='flex items-center gap-2'>
          <label htmlFor='term-input' className='text-cyan'>
            <span aria-hidden='true'>$</span>
            <span className='sr-only'>Terminal command</span>
          </label>
          <input
            id='term-input'
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            autoComplete='off'
            autoCapitalize='off'
            spellCheck='false'
            className='flex-1 bg-transparent font-mono text-[13px] text-ink caret-cyan focus:outline-none'
            aria-describedby='term-help'
          />
        </div>
      </div>

      <div className='flex flex-wrap items-center gap-2 border-t border-line px-5 py-3'>
        <span id='term-help' className='mr-1 font-mono text-[11px] tracking-[0.15em] text-muted'>
          TRY:
        </span>
        {SUGGESTED.map((s) => (
          <button
            key={s}
            type='button'
            onClick={() => run(s)}
            className='min-h-[32px] rounded-md border border-line px-2.5 font-mono text-[12px] text-ink/85 hover:border-cyan/50 hover:text-cyan'
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
};

const MissionControl = () => (
  <>
    <SectionHeading
      index='04'
      label='Mission control'
      title='Take the controls'
      intro='A working terminal. Type a command, or tap one below, to explore my skills, projects and services.'
    />

    <div className='mt-12 grid gap-8 lg:grid-cols-[1.25fr_1fr]'>
      <motion.div variants={fadeIn("right", "spring", 0.1, 0.9)}>
        <Terminal />
      </motion.div>

      <motion.div variants={fadeIn("left", "spring", 0.2, 0.9)} className='grid content-start gap-4'>
        <p className='font-mono text-[12px] uppercase tracking-[0.2em] text-cyan'>Onboard systems</p>
        {skillGroups.map((g, i) => (
          <details key={g.title} className='glass group rounded-2xl' open={i === 0}>
            <summary className='flex min-h-[52px] cursor-pointer items-center justify-between gap-3 px-5 py-3'>
              <span className='flex items-center gap-3'>
                <span aria-hidden='true' className='h-2 w-2 rounded-full bg-ok shadow-[0_0_8px_#5cf2a6]' />
                <span className='font-semibold text-ink'>{g.title}</span>
              </span>
              <span className='font-mono text-[11px] text-muted'>
                {g.items.length} modules{" "}
                <span aria-hidden='true' className='ml-1 inline-block text-cyan transition group-open:rotate-45'>
                  +
                </span>
              </span>
            </summary>
            <ul className='flex flex-wrap gap-2 px-5 pb-5'>
              {g.items.map((it) => (
                <li key={it} className='chip'>
                  {it}
                </li>
              ))}
            </ul>
          </details>
        ))}
      </motion.div>
    </div>
  </>
);

export default SectionWrapper(MissionControl, "control");
