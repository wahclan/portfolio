import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

import { SectionWrapper } from "../hoc";
import { profile } from "../constants";
import { fadeIn } from "../utils/motion";
import { OPEN_FORM_EVENT, PREFILL_EVENT } from "../utils/prefill";
import SectionHeading from "./ui/SectionHeading";
import ContactForm from "./contact/ContactForm";
import { FORMS, findForm } from "./contact/forms";

// Links like /#contact/audit open a specific form.
const formFromHash = () => {
  const m = window.location.hash.match(/^#contact\/([a-z]+)/);
  return m && FORMS.some((f) => f.id === m[1]) ? m[1] : null;
};

const Contact = () => {
  const [active, setActive] = useState(() => (typeof window !== "undefined" && formFromHash()) || "quote");
  const [prefill, setPrefill] = useState(null);
  const tabs = useRef({});
  const form = findForm(active);

  useEffect(() => {
    if (formFromHash()) {
      setTimeout(() => document.getElementById("contact")?.scrollIntoView(), 400);
    }
    const onPrefill = (e) => {
      setActive("quote");
      setPrefill({ values: { type: e.detail.type }, at: Date.now() });
    };
    const onOpen = (e) => setActive(findForm(e.detail.form).id);
    const onHash = () => {
      const id = formFromHash();
      if (id) {
        setActive(id);
        document.getElementById("contact")?.scrollIntoView();
      }
    };
    window.addEventListener(PREFILL_EVENT, onPrefill);
    window.addEventListener(OPEN_FORM_EVENT, onOpen);
    window.addEventListener("hashchange", onHash);
    return () => {
      window.removeEventListener(PREFILL_EVENT, onPrefill);
      window.removeEventListener(OPEN_FORM_EVENT, onOpen);
      window.removeEventListener("hashchange", onHash);
    };
  }, []);

  const select = (id, focus = false) => {
    setActive(id);
    setPrefill(null);
    try {
      window.history.replaceState(null, "", `#contact/${id}`);
    } catch {
      /* ignore */
    }
    if (focus) tabs.current[id]?.focus();
  };

  const onKey = (e) => {
    const i = FORMS.findIndex((f) => f.id === active);
    const n = FORMS.length;
    const map = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    let next = null;
    if (map[e.key] !== undefined) next = (i + map[e.key] + n) % n;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = n - 1;
    if (next === null) return;
    e.preventDefault();
    select(FORMS[next].id, true);
  };

  return (
    <>
      <SectionHeading
        index='08'
        label='Open a channel'
        title='Choose your transmission'
        intro='Five ways to get in touch, each asking only what I need for that kind of request. Drafts save on your device as you type.'
      />

      <div className='mt-12 grid gap-8 lg:grid-cols-[320px_1fr]'>
        <motion.div variants={fadeIn("right", "spring", 0.1, 0.8)} className='flex min-w-0 flex-col gap-6'>
          <div
            role='tablist'
            aria-label='Contact forms'
            aria-orientation='vertical'
            onKeyDown={onKey}
            className='-mx-5 flex gap-3 overflow-x-auto px-5 pb-2 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0'
          >
            {FORMS.map((f) => {
              const on = f.id === active;
              return (
                <button
                  key={f.id}
                  ref={(el) => (tabs.current[f.id] = el)}
                  role='tab'
                  id={`tab-${f.id}`}
                  aria-selected={on}
                  aria-controls='contact-panel'
                  tabIndex={on ? 0 : -1}
                  onClick={() => select(f.id)}
                  className={`group relative min-w-[220px] shrink-0 rounded-2xl border p-4 text-left transition lg:min-w-0 ${
                    on ? "border-cyan/60 bg-cyan/[0.08] shadow-glow" : "glass border-line hover:border-cyan/40"
                  }`}
                >
                  <span className='flex items-center gap-3'>
                    <span
                      aria-hidden='true'
                      className={`flex h-9 w-9 items-center justify-center rounded-xl border font-mono text-[15px] ${
                        on ? "border-cyan text-cyan" : "border-line text-muted group-hover:text-cyan"
                      }`}
                    >
                      {f.icon}
                    </span>
                    <span>
                      <span className='block font-semibold text-ink'>{f.title}</span>
                      <span aria-hidden='true' className='block font-mono text-[10px] tracking-[0.2em] text-muted'>
                        {f.code}
                      </span>
                    </span>
                  </span>
                  <span className='mt-2 block text-[13px] leading-[1.5] text-muted'>{f.blurb}</span>
                </button>
              );
            })}
          </div>

          <dl className='glass hidden space-y-4 rounded-2xl p-5 lg:block'>
            <div>
              <dt className='font-mono text-[11px] uppercase tracking-[0.2em] text-muted'>Direct line</dt>
              <dd className='mt-1'>
                <a href={`mailto:${profile.email}`} className='text-ink underline decoration-cyan/50 underline-offset-4 [overflow-wrap:anywhere] hover:decoration-cyan'>
                  {profile.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className='font-mono text-[11px] uppercase tracking-[0.2em] text-muted'>Base</dt>
              <dd className='mt-1 text-ink'>{profile.location} · remote anywhere</dd>
            </div>
            <div>
              <dt className='font-mono text-[11px] uppercase tracking-[0.2em] text-muted'>Reply time</dt>
              <dd className='mt-1 text-ink'>Usually within one business day</dd>
            </div>
          </dl>
        </motion.div>

        <motion.div
          variants={fadeIn("left", "spring", 0.2, 0.8)}
          id='contact-panel'
          role='tabpanel'
          aria-labelledby={`tab-${form.id}`}
          className='glass beam-border relative min-w-0 rounded-3xl p-5 sm:p-9'
        >
          <ContactForm key={form.id} form={form} prefill={form.id === "quote" ? prefill : null} />
        </motion.div>
      </div>

      <p className='mt-8 text-center text-[15px] text-muted lg:hidden'>
        Prefer email?{" "}
        <a href={`mailto:${profile.email}`} className='text-ink underline underline-offset-4 [overflow-wrap:anywhere]'>
          {profile.email}
        </a>
      </p>
    </>
  );
};

export default SectionWrapper(Contact, "contact");
