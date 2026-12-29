import { addons, carePlans, customPackage, estimate, findCare, findPackage, money, packages } from "../../constants/offer";

const optionClass = (checked) =>
  `relative flex h-full cursor-pointer flex-col rounded-xl border p-4 text-left transition has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-cyan ${
    checked ? "border-cyan bg-cyan/10" : "border-line bg-white/[0.02] hover:border-cyan/40"
  }`;

const Dot = ({ on }) => (
  <span
    aria-hidden='true'
    className={`absolute right-3 top-3 flex h-4 w-4 items-center justify-center rounded-full border ${on ? "border-cyan" : "border-muted/60"}`}
  >
    {on && <span className='h-2 w-2 rounded-full bg-cyan' />}
  </span>
);

// Package / care plan / add-ons pickers used by the quote form.
const OfferField = ({ field: f, formId, value, values, error, describedBy, onChange }) => {
  const id = `${formId}-${f.name}`;
  const legend = (
    <legend className='mb-3 text-[15px] font-medium text-ink'>
      {f.label} {!f.required && <span className='font-normal text-muted'>(optional)</span>}
    </legend>
  );
  const err = error && (
    <p id={`${id}-error`} className='mt-2 text-[14px] text-[#ff9ba8]'>
      ⚠ {error}
    </p>
  );

  if (f.type === "package") {
    const opts = [...packages, customPackage];
    return (
      <fieldset className='sm:col-span-2' aria-describedby={describedBy}>
        {legend}
        <div className='grid gap-3 sm:grid-cols-2 lg:grid-cols-4'>
          {opts.map((p, i) => (
            <label key={p.id} className={optionClass(value === p.id)}>
              <input
                type='radio'
                id={i === 0 ? id : undefined}
                name={f.name}
                value={p.id}
                checked={value === p.id}
                onChange={() => onChange(f.name, p.id)}
                className='sr-only'
              />
              <Dot on={value === p.id} />
              <span className='pr-6 font-semibold text-ink'>{p.name}</span>
              <span className='mt-0.5 text-[13px] text-muted'>{p.tagline}</span>
              <span className='price mt-3 text-[18px] font-semibold text-ink'>
                {p.price ? `${p.from ? "from " : ""}${money(p.price)}` : "Quote"}
              </span>
              <span className='text-[12px] text-muted'>{p.timeline}</span>
            </label>
          ))}
        </div>
        {err}
      </fieldset>
    );
  }

  if (f.type === "care") {
    return (
      <fieldset className='sm:col-span-2' aria-describedby={describedBy}>
        {legend}
        <div className='grid gap-3 sm:grid-cols-3'>
          {carePlans.map((c, i) => (
            <label key={c.id} className={optionClass(value === c.id)}>
              <input
                type='radio'
                id={i === 0 ? id : undefined}
                name={f.name}
                value={c.id}
                checked={value === c.id}
                onChange={() => onChange(f.name, c.id)}
                className='sr-only'
              />
              <Dot on={value === c.id} />
              <span className='pr-6 font-semibold text-ink'>{c.name}</span>
              <span className='price mt-1 text-ink'>
                {c.price ? (
                  <>
                    <span className='text-[18px] font-semibold'>{money(c.price)}</span>
                    <span className='text-[13px] text-muted'> /month</span>
                  </>
                ) : (
                  <span className='text-[18px] font-semibold'>$0</span>
                )}
              </span>
              <span className='mt-1 text-[13px] text-muted'>{c.blurb}</span>
            </label>
          ))}
        </div>
        {err}
      </fieldset>
    );
  }

  if (f.type === "addons") {
    const pages = values.extraPages || "1";
    return (
      <fieldset className='sm:col-span-2'>
        {legend}
        <div className='flex flex-wrap gap-2'>
          {addons.map((a, i) => {
            const on = value.includes(a.id);
            return (
              <label
                key={a.id}
                className={`cursor-pointer rounded-full border px-4 py-2 text-[14px] transition has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-cyan ${
                  on ? "border-cyan bg-cyan/10 text-ink" : "border-line text-muted hover:text-ink"
                }`}
              >
                <input
                  type='checkbox'
                  id={i === 0 ? id : undefined}
                  name={f.name}
                  value={a.id}
                  checked={on}
                  onChange={() => onChange(f.name, on ? value.filter((x) => x !== a.id) : [...value, a.id])}
                  className='sr-only'
                />
                <span aria-hidden='true' className='mr-1.5 text-cyan'>
                  {on ? "✓" : "+"}
                </span>
                {a.name} <span className='price text-muted'>{money(a.price)}{a.per ? `/${a.per}` : ""}</span>
              </label>
            );
          })}
        </div>
        {value.includes("page") && (
          <label className='mt-4 flex items-center gap-3 text-[14px] text-ink'>
            How many extra pages?
            <input
              type='number'
              min='1'
              max='50'
              inputMode='numeric'
              value={pages}
              onChange={(e) => onChange("extraPages", e.target.value)}
              className='field !w-24 !py-2'
            />
          </label>
        )}
      </fieldset>
    );
  }
  return null;
};

export default OfferField;

// Live estimate shown under the package step and on the review step.
export const EstimateBar = ({ values }) => {
  if (!values.package) return null;
  const e = estimate({ pkg: values.package, care: values.care, extras: values.extras, extraPages: values.extraPages });
  return (
    <div className='flex flex-wrap items-baseline justify-between gap-3 rounded-xl border border-line bg-void/70 px-5 py-4' aria-live='polite'>
      <span className='text-[14px] text-muted'>Your estimate</span>
      <span className='price text-ink'>
        {e.custom ? (
          <span className='text-[18px] font-semibold'>Custom quote</span>
        ) : (
          <>
            <span className='text-[22px] font-semibold'>
              {e.fromPrice ? "from " : ""}
              {money(e.oneTime)}
            </span>
            <span className='text-[14px] text-muted'> one-time</span>
          </>
        )}
        {e.monthly > 0 && (
          <>
            <span className='text-muted'> + </span>
            <span className='text-[18px] font-semibold'>{money(e.monthly)}</span>
            <span className='text-[14px] text-muted'>/month</span>
          </>
        )}
      </span>
      <span className='w-full text-[12px] text-muted'>Estimate only. Final price confirmed after a short call. Prices in CAD.</span>
    </div>
  );
};

// Plain-text lines for the email summary.
export const offerSummary = (values) => {
  if (!values.package) return [];
  const p = findPackage(values.package);
  const c = findCare(values.care);
  const e = estimate({ pkg: values.package, care: values.care, extras: values.extras, extraPages: values.extraPages });
  const extras = (values.extras || [])
    .map((id) => {
      const a = addons.find((x) => x.id === id);
      return a ? (a.per ? `${a.name} ×${values.extraPages || 1}` : a.name) : null;
    })
    .filter(Boolean);
  return [
    `Package: ${p ? p.name : values.package}`,
    `Care plan: ${c ? `${c.name}${c.price ? ` (${money(c.price)}/month)` : ""}` : "None"}`,
    extras.length ? `Add-ons: ${extras.join(", ")}` : null,
    `Estimate: ${e.custom ? "Custom quote" : `${e.fromPrice ? "from " : ""}${money(e.oneTime)} one-time`}${e.monthly ? ` + ${money(e.monthly)}/month` : ""}`,
  ].filter(Boolean);
};
