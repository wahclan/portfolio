import { useMemo, useRef } from "react";
import { useSearchParams } from "react-router-dom";

import { profile } from "../constants";
import { findCare, findPackage } from "../constants/offer";
import PageHeader from "../components/ui/PageHeader";
import ContactForm from "../components/contact/ContactForm";
import { FORMS, findForm } from "../components/contact/forms";

// Links like /contact?form=quote&package=business&care=pro open a form already filled in.
const Contact = () => {
  const [params, setParams] = useSearchParams();
  const active = findForm(params.get("form") || "quote").id;
  const form = findForm(active);
  const tabs = useRef({});

  const pkg = params.get("package");
  const care = params.get("care");
  const prefill = useMemo(() => {
    const values = {};
    if (pkg && findPackage(pkg)) values.package = pkg;
    if (care && findCare(care)) values.care = care;
    return Object.keys(values).length ? { values } : null;
  }, [pkg, care]);

  const select = (id, focus = false) => {
    setParams({ form: id }, { replace: true });
    if (focus) requestAnimationFrame(() => tabs.current[id]?.focus());
  };

  const onKey = (e) => {
    const i = FORMS.findIndex((f) => f.id === active);
    const map = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    let next = null;
    if (map[e.key] !== undefined) next = (i + map[e.key] + FORMS.length) % FORMS.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = FORMS.length - 1;
    if (next === null) return;
    e.preventDefault();
    select(FORMS[next].id, true);
  };

  return (
    <>
      <PageHeader eyebrow='Contact' title="Let's build something." intro='Pick what you need. Replies within one business day.' />

      <section className='container-x grid gap-8 pb-24 pt-6 lg:grid-cols-[260px_1fr]'>
        <div className='flex min-w-0 flex-col gap-6'>
          <div
            role='tablist'
            aria-label='Contact forms'
            aria-orientation='vertical'
            onKeyDown={onKey}
            className='-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0'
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
                  className={`shrink-0 rounded-xl border px-4 py-3 text-left transition lg:w-full ${
                    on ? "border-cyan/50 bg-cyan/10" : "border-line bg-space/60 hover:border-cyan/30"
                  }`}
                >
                  <span className='block whitespace-nowrap text-[15px] font-semibold text-ink'>{f.title}</span>
                  <span className='hidden text-[13px] text-muted lg:block'>{f.blurb}</span>
                </button>
              );
            })}
          </div>

          <div className='hidden space-y-1 text-[14px] text-muted lg:block'>
            <p>Prefer email?</p>
            <a href={`mailto:${profile.email}`} className='text-ink underline decoration-line underline-offset-4 [overflow-wrap:anywhere] hover:decoration-cyan'>
              {profile.email}
            </a>
          </div>
        </div>

        <div id='contact-panel' role='tabpanel' aria-labelledby={`tab-${form.id}`} className='card relative min-w-0 p-5 sm:p-8'>
          <ContactForm key={form.id} form={form} prefill={form.id === "quote" ? prefill : null} />
        </div>

        <p className='text-center text-[14px] text-muted lg:hidden'>
          Prefer email?{" "}
          <a href={`mailto:${profile.email}`} className='text-ink underline underline-offset-4 [overflow-wrap:anywhere]'>
            {profile.email}
          </a>
        </p>
      </section>
    </>
  );
};

export default Contact;
