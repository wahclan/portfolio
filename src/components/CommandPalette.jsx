import { useEffect, useMemo, useRef, useState } from "react";
import { navLinks, profile } from "../constants";
import { openContactForm } from "../utils/prefill";
import { FORMS } from "./contact/forms";

// Ctrl/Cmd + K: jump to any section, copy the email address, or open a profile.
const CommandPalette = ({ open, onClose }) => {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [toast, setToast] = useState("");
  const inputRef = useRef(null);
  const returnFocus = useRef(null);

  const actions = useMemo(
    () => [
      ...FORMS.map((f) => ({ label: `Open form: ${f.title}`, hint: f.code, run: () => openContactForm(f.id) })),
      ...navLinks.map((n) => ({ label: `Go to ${n.title}`, hint: "Section", run: () => go(n.id) })),
      { label: "Go to Contact", hint: "Section", run: () => go("contact") },
      { label: "Open the terminal", hint: "Mission control", run: () => { go("control"); setTimeout(() => document.getElementById("term-input")?.focus(), 500); } },
      {
        label: "Copy email address",
        hint: profile.email,
        keep: true,
        run: async () => {
          try {
            await navigator.clipboard.writeText(profile.email);
            setToast("Email copied");
          } catch {
            setToast(profile.email);
          }
        },
      },
      { label: "Send an email", hint: "Mail app", run: () => (window.location.href = `mailto:${profile.email}`) },
      { label: "Open LinkedIn", hint: "New tab", run: () => window.open(profile.linkedin, "_blank", "noopener") },
      { label: "Open GitHub", hint: "New tab", run: () => window.open(profile.github, "_blank", "noopener") },
      { label: "Back to top", hint: "Scroll", run: () => window.scrollTo({ top: 0 }) },
    ],
    []
  );

  function go(id) {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView();
      const target = el.querySelector("h2, h1") || el;
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    }
  }

  const results = actions.filter((a) => a.label.toLowerCase().includes(query.trim().toLowerCase()));

  useEffect(() => {
    if (open) {
      returnFocus.current = document.activeElement;
      setQuery("");
      setActive(0);
      setToast("");
      requestAnimationFrame(() => inputRef.current?.focus());
    } else if (returnFocus.current) {
      returnFocus.current.focus?.();
    }
  }, [open]);

  useEffect(() => setActive(0), [query]);

  if (!open) return null;

  const run = (a) => {
    a.run();
    if (!a.keep) onClose(false);
  };

  const onKeyDown = (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose(true);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && results[active]) {
      e.preventDefault();
      run(results[active]);
    } else if (e.key === "Tab") {
      e.preventDefault(); // keep focus inside the dialog
    }
  };

  return (
    <div className='fixed inset-0 z-[80] flex items-start justify-center px-4 pt-[12vh]' onKeyDown={onKeyDown}>
      <div className='absolute inset-0 bg-space/70 backdrop-blur-sm' onClick={() => onClose(true)} aria-hidden='true' />
      <div
        role='dialog'
        aria-modal='true'
        aria-label='Command menu'
        className='glass hud-frame relative w-full max-w-xl rounded-2xl shadow-glow-violet'
      >
        <div className='flex items-center gap-3 border-b border-line px-4'>
          <span className='font-mono text-cyan' aria-hidden='true'>&gt;</span>
          <input
            ref={inputRef}
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder='Type a command or section…'
            aria-label='Search commands'
            role='combobox'
            aria-expanded='true'
            aria-controls='cmd-list'
            aria-activedescendant={results[active] ? `cmd-${active}` : undefined}
            className='h-14 w-full bg-transparent font-mono text-[15px] text-ink placeholder:text-[#7d86ad] focus:outline-none'
          />
          <kbd className='hidden sm:block rounded border border-line px-2 py-0.5 font-mono text-[11px] text-muted'>ESC</kbd>
        </div>
        <ul id='cmd-list' role='listbox' aria-label='Commands' className='max-h-[50vh] overflow-y-auto p-2'>
          {results.length === 0 && <li className='px-3 py-6 text-center text-muted'>No matches</li>}
          {results.map((a, i) => (
            <li
              key={a.label}
              id={`cmd-${i}`}
              role='option'
              aria-selected={i === active}
              onMouseEnter={() => setActive(i)}
              onClick={() => run(a)}
              className={`flex cursor-pointer items-center justify-between rounded-lg px-3 py-3 ${
                i === active ? "bg-cyan/10 text-ink" : "text-ink/85"
              }`}
            >
              <span>{a.label}</span>
              <span className='font-mono text-[12px] text-muted truncate ml-4'>{a.hint}</span>
            </li>
          ))}
        </ul>
        <p role='status' className='sr-only sm:not-sr-only border-t border-line px-4 py-2 font-mono text-[11px] text-muted'>
          {toast || "↑ ↓ to move · Enter to run · Esc to close"}
        </p>
      </div>
    </div>
  );
};

export default CommandPalette;
