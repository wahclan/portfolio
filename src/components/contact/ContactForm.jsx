import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import emailjs from "@emailjs/browser";

import { profile } from "../../constants";
import { load, remove, save } from "../../lib/storage";
import OfferField, { EstimateBar, offerSummary } from "./OfferFields";

const OFFER_TYPES = ["package", "care", "addons"];

const env = {
  service: import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
  template: import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
  key: import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY,
};

const todayISO = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};

const emptyFor = (form) => {
  const v = { _hp: "" };
  form.steps.forEach((s) =>
    s.fields.forEach((f) => {
      v[f.name] = f.type === "checks" || f.type === "addons" ? [] : "";
      if (f.type === "addons") v.extraPages = "1";
      if (f.type === "care") v.care = "none";
    })
  );
  return v;
};

const validateField = (f, value) => {
  const empty = Array.isArray(value) ? value.length === 0 : !String(value || "").trim();
  if (f.required && empty) {
    if (f.type === "checks") return `Choose at least one option for "${f.label}".`;
    if (f.type === "package") return "Choose a package (or Custom).";
    if (f.type === "radio" || f.type === "select" || f.type === "care") return `Choose an option for "${f.label}".`;
    return `Fill in "${f.label}".`;
  }
  if (empty) return null;
  if (f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Enter an email address like name@example.com.";
  if (f.type === "url" && !/^(https?:\/\/)?[^\s.]+\.[^\s]{2,}/i.test(value)) return "Enter a web address like example.com.";
  if (f.type === "tel" && value.replace(/\D/g, "").length < 7) return "Enter a phone number with at least 7 digits.";
  if (f.minLength && String(value).trim().length < f.minLength) return `${f.label} needs at least ${f.minLength} characters.`;
  if (f.minToday && value < todayISO()) return "Choose today or a later date.";
  return null;
};

const summarize = (form, values) =>
  [
    ...offerSummary(values),
    ...form.steps
      .flatMap((s) => s.fields)
      .filter((f) => !OFFER_TYPES.includes(f.type))
      .map((f) => {
        const v = values[f.name];
        const text = Array.isArray(v) ? v.join(", ") : v;
        return text ? `${f.label}: ${text}` : null;
      }),
  ]
    .filter(Boolean)
    .join("\n");

const ticketId = (code) => `${code}-${Date.now().toString(36).slice(-4).toUpperCase()}`;

/* ---------- field renderer ---------- */

const Field = ({ field: f, formId, value, values, error, onChange }) => {
  const id = `${formId}-${f.name}`;
  const describedBy = [f.hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  if (OFFER_TYPES.includes(f.type)) {
    return (
      <OfferField field={f} formId={formId} value={value} values={values} error={error} describedBy={describedBy} onChange={onChange} />
    );
  }
  const label = (
    <>
      {f.label} {!f.required && <span className='font-normal text-muted'>(optional)</span>}
    </>
  );
  const hint = f.hint && (
    <p id={`${id}-hint`} className='text-[13px] text-muted'>
      {f.hint}
    </p>
  );
  const err = error && (
    <p id={`${id}-error`} className='flex items-center gap-2 text-[14px] text-[#ff9ba8]'>
      <span aria-hidden='true'>⚠</span>
      {error}
    </p>
  );
  const common = {
    id,
    name: f.name,
    "aria-invalid": error ? "true" : undefined,
    "aria-describedby": describedBy,
    "aria-required": f.required ? "true" : undefined,
  };

  if (f.type === "radio" || f.type === "checks") {
    const multi = f.type === "checks";
    return (
      <fieldset className={`grid gap-2 ${f.cols === 1 ? "" : "sm:col-span-2"}`} aria-describedby={describedBy}>
        <legend className='mb-2 text-[15px] font-medium text-ink'>{label}</legend>
        {hint}
        <div className='flex flex-wrap gap-2'>
          {f.options.map((o, i) => {
            const checked = multi ? value.includes(o) : value === o;
            return (
              <label
                key={o}
                className={`relative cursor-pointer rounded-full border px-4 py-2 text-[14px] transition has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-cyan ${
                  checked ? "border-cyan bg-cyan/15 text-ink" : "border-line text-muted hover:border-cyan/40 hover:text-ink"
                }`}
              >
                <input
                  type={multi ? "checkbox" : "radio"}
                  id={i === 0 ? id : undefined}
                  name={f.name}
                  value={o}
                  checked={checked}
                  aria-invalid={error ? "true" : undefined}
                  onChange={() => onChange(f.name, multi ? (checked ? value.filter((x) => x !== o) : [...value, o]) : o)}
                  className='sr-only'
                />
                {multi && (
                  <span aria-hidden='true' className='mr-1.5 font-mono text-cyan'>
                    {checked ? "■" : "□"}
                  </span>
                )}
                {o}
              </label>
            );
          })}
        </div>
        {err}
      </fieldset>
    );
  }

  return (
    <div className={`flex flex-col gap-2 ${f.cols === 1 ? "" : "sm:col-span-2"}`}>
      <label htmlFor={id} className='text-[15px] font-medium text-ink'>
        {label}
      </label>
      {hint}
      {f.type === "textarea" ? (
        <textarea
          {...common}
          rows={5}
          value={value}
          placeholder={f.placeholder}
          onChange={(e) => onChange(f.name, e.target.value)}
          className='field resize-y'
        />
      ) : f.type === "select" ? (
        <select {...common} value={value} onChange={(e) => onChange(f.name, e.target.value)} className='field'>
          <option value=''>Select…</option>
          {f.options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      ) : (
        <input
          {...common}
          type={f.type}
          value={value}
          placeholder={f.placeholder}
          autoComplete={f.autoComplete}
          inputMode={f.type === "url" ? "url" : undefined}
          min={f.minToday ? todayISO() : undefined}
          onChange={(e) => onChange(f.name, e.target.value)}
          className='field'
        />
      )}
      {err}
    </div>
  );
};

/* ---------- form engine ---------- */

const ContactForm = ({ form, prefill }) => {
  const draftKey = `contact-draft-${form.id}`;
  const totalSteps = form.steps.length + (form.review ? 1 : 0);
  const [values, setValues] = useState(() => ({ ...emptyFor(form), ...load(draftKey, {}) }));
  const [errors, setErrors] = useState({});
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [ticket, setTicket] = useState("");
  const [savedAt, setSavedAt] = useState(null);
  const summaryRef = useRef(null);
  const headingRef = useRef(null);
  const firstRender = useRef(true);

  // Prefill (e.g. a service planet's "Get a quote" button picks the project type).
  useEffect(() => {
    if (!prefill) return;
    setValues((v) => ({ ...v, ...prefill.values }));
  }, [prefill]);

  // Autosave a draft, quietly.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const { _hp, ...rest } = values;
    const t = setTimeout(() => {
      save(draftKey, rest);
      setSavedAt(new Date());
    }, 500);
    return () => clearTimeout(t);
  }, [values, draftKey]);

  const fields = form.steps[step]?.fields || [];
  const isReview = form.review && step === form.steps.length;
  const isLast = step === totalSteps - 1;

  const onChange = (name, v) => {
    setValues((s) => ({ ...s, [name]: v }));
    if (errors[name]) setErrors((e) => ({ ...e, [name]: undefined }));
  };

  const check = (list) => {
    const found = {};
    list.forEach((f) => {
      const msg = validateField(f, values[f.name]);
      if (msg) found[f.name] = msg;
    });
    setErrors(found);
    if (Object.keys(found).length) {
      requestAnimationFrame(() => summaryRef.current?.focus());
      return false;
    }
    return true;
  };

  const focusHeading = () => requestAnimationFrame(() => headingRef.current?.focus());

  const next = () => {
    if (!check(fields)) return;
    setStep((s) => s + 1);
    focusHeading();
  };
  const back = () => {
    setErrors({});
    setStep((s) => Math.max(0, s - 1));
    focusHeading();
  };

  const subject = `[${form.title}] ${values.name || "New enquiry"}`;
  const body = summarize(form, values);
  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  const send = () => {
    if (values._hp) return setStatus("sent"); // bot filled the hidden field; pretend success
    const all = form.steps.flatMap((s) => s.fields);
    if (!check(all)) {
      const firstBad = form.steps.findIndex((s) => s.fields.some((f) => validateField(f, values[f.name])));
      if (firstBad >= 0) setStep(firstBad);
      return;
    }
    if (!env.service || !env.template || !env.key) {
      window.location.href = mailto; // no EmailJS keys: hand off to the visitor's mail app
      return;
    }
    setStatus("sending");
    const id = ticketId(form.code);
    emailjs
      .send(
        env.service,
        env.template,
        {
          from_name: values.name,
          from_email: values.email,
          to_name: profile.name,
          to_email: profile.email,
          subject: `${subject} (${id})`,
          message: `${form.title} · ${id}\n\n${body}`,
        },
        env.key
      )
      .then(
        () => {
          setTicket(id);
          setStatus("sent");
          remove(draftKey);
          focusHeading();
        },
        (e) => {
          console.error(e);
          setStatus("error");
        }
      );
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (isLast) send();
    else next();
  };

  const reset = () => {
    remove(draftKey);
    setValues(emptyFor(form));
    setErrors({});
    setStep(0);
    setStatus("idle");
    setSavedAt(null);
  };

  const errorList = Object.entries(errors).filter(([, v]) => v);
  const stepTitles = useMemo(
    () => [...form.steps.map((s, i) => s.title || `Step ${i + 1}`), ...(form.review ? ["Review"] : [])],
    [form]
  );

  if (status === "sent") {
    return (
      <div className='py-12 text-center'>
        <div aria-hidden='true' className='mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-ok/50 '>
          <span className='text-[34px] text-ok'>✓</span>
        </div>
        <p className='eyebrow mt-6'>Sent{ticket && ` · ${ticket}`}</p>
        <h3 ref={headingRef} tabIndex={-1} className='mt-3 text-[26px] font-semibold text-ink outline-none'>
          Message sent
        </h3>
        <p className='mx-auto mt-3 max-w-md text-muted' role='status'>
          {form.success}
        </p>
        <button type='button' className='btn-ghost mt-8' onClick={reset}>
          Send another
        </button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} aria-labelledby={`${form.id}-title`} className='grid gap-6'>
      <div className='flex flex-wrap items-start justify-between gap-3'>
        <div>
          <h3 id={`${form.id}-title`} className='mt-1 text-[22px] font-semibold text-ink'>
            {form.title}
          </h3>
        </div>
        <p className='font-mono text-[11px] text-muted' aria-live='polite'>
          {savedAt ? "Draft saved on this device" : ""}
        </p>
      </div>

      {totalSteps > 1 && (
        <div>
          <ol className='grid gap-2' style={{ gridTemplateColumns: `repeat(${totalSteps}, minmax(0, 1fr))` }}>
            {stepTitles.map((t, i) => (
              <li key={t} aria-current={i === step ? "step" : undefined}>
                <span
                  aria-hidden='true'
                  className={`block h-1 rounded-full transition ${i <= step ? "bg-gradient-to-r from-cyan to-violet" : "bg-line"}`}
                />
                <span className={`mt-2 block font-mono text-[11px] uppercase tracking-[0.15em] ${i === step ? "text-ink" : "text-muted"}`}>
                  <span className='sr-only'>{i < step ? "Completed: " : i === step ? "Current: " : ""}</span>
                  {t}
                </span>
              </li>
            ))}
          </ol>
          <p ref={headingRef} tabIndex={-1} className='sr-only'>
            Step {step + 1} of {totalSteps}: {stepTitles[step]}
          </p>
        </div>
      )}

      {errorList.length > 0 && (
        <div ref={summaryRef} tabIndex={-1} role='alert' className='rounded-xl border border-[#ff9ba8]/50 bg-[#ff9ba8]/10 p-4 outline-none'>
          <p className='font-semibold text-ink'>Please fix {errorList.length === 1 ? "this" : `these ${errorList.length}`}:</p>
          <ul className='mt-2 list-disc pl-5 text-[14px]'>
            {errorList.map(([k, v]) => (
              <li key={k}>
                <a href={`#${form.id}-${k}`} className='text-[#ffc2ca] underline'>
                  {v}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Honeypot: hidden from people, tempting to bots */}
      <div aria-hidden='true' className='absolute left-[-9999px] top-auto h-px w-px overflow-hidden'>
        <label>
          Leave this empty
          <input tabIndex={-1} autoComplete='off' value={values._hp} onChange={(e) => onChange("_hp", e.target.value)} />
        </label>
      </div>

      <AnimatePresence mode='wait' initial={false}>
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -10 }}
          transition={{ duration: 0.22 }}
        >
          {isReview ? (
            <div className='rounded-2xl border border-line bg-void/60 p-5'>
              <p className='font-mono text-[12px] uppercase tracking-[0.2em] text-cyan'>Review your brief</p>
              {values.package && (
                <div className='mt-4'>
                  <EstimateBar values={values} />
                </div>
              )}
              <dl className='mt-4 grid gap-3 sm:grid-cols-2'>
                {offerSummary(values)
                  .filter((l) => !l.startsWith("Estimate"))
                  .map((line) => {
                    const [k, ...v] = line.split(": ");
                    return (
                      <div key={k}>
                        <dt className='text-[12px] text-muted'>{k}</dt>
                        <dd className='mt-0.5 text-[15px] text-ink'>{v.join(": ")}</dd>
                      </div>
                    );
                  })}
                {form.steps
                  .flatMap((s) => s.fields)
                  .filter((f) => !OFFER_TYPES.includes(f.type))
                  .filter((f) => (Array.isArray(values[f.name]) ? values[f.name].length : values[f.name]))
                  .map((f) => (
                    <div key={f.name} className={f.type === "textarea" ? "sm:col-span-2" : ""}>
                      <dt className='text-[12px] text-muted'>{f.label}</dt>
                      <dd className='mt-0.5 whitespace-pre-wrap text-[15px] text-ink'>
                        {Array.isArray(values[f.name]) ? values[f.name].join(", ") : values[f.name]}
                      </dd>
                    </div>
                  ))}
              </dl>
              <button type='button' onClick={() => setStep(0)} className='mt-5 text-[14px] text-cyan underline underline-offset-4'>
                Edit from the start
              </button>
            </div>
          ) : (
            <div className='grid gap-6 sm:grid-cols-2'>
              {fields.map((f) => (
                <Field
                  key={f.name}
                  field={f}
                  formId={form.id}
                  value={values[f.name]}
                  values={values}
                  error={errors[f.name]}
                  onChange={onChange}
                />
              ))}
              {fields.some((f) => f.type === "package") && (
                <div className='sm:col-span-2'>
                  <EstimateBar values={values} />
                </div>
              )}
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      <div className='flex flex-wrap items-center gap-3 border-t border-line pt-6'>
        {step > 0 && (
          <button type='button' onClick={back} className='btn-ghost'>
            <span aria-hidden='true'>←</span> Back
          </button>
        )}
        <button type='submit' className='btn-primary' disabled={status === "sending"}>
          {status === "sending" ? "Transmitting…" : isLast ? "Send" : "Continue"} <span aria-hidden='true'>→</span>
        </button>
        <span className='ml-auto font-mono text-[11px] text-muted'>
          {totalSteps > 1 ? `Step ${step + 1} / ${totalSteps}` : "1 step"}
        </span>
      </div>

      <p role='status' className='text-[14px]'>
        {status === "error" && (
          <span className='text-[#ff9ba8]'>
            The message didn't send.{" "}
            <a href={mailto} className='underline'>
              Send it from your email app instead
            </a>{" "}
            (your answers are filled in).
          </span>
        )}
      </p>
    </form>
  );
};

export default ContactForm;
