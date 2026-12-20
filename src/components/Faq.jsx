import { SectionWrapper } from "../hoc";
import { faqs } from "../constants";
import SectionHeading from "./ui/SectionHeading";

const Faq = () => (
  <div className='grid gap-12 lg:grid-cols-[0.8fr_1.2fr]'>
    <SectionHeading
      index='07'
      label='Comms FAQ'
      title='Questions clients ask'
      intro="Don't see yours? Ask in the form below and I'll reply within a business day."
    />
    <div className='space-y-3'>
      {faqs.map((f, i) => (
        <details key={f.q} className='glass group rounded-2xl' open={i === 0}>
          <summary className='flex min-h-[56px] cursor-pointer items-center justify-between gap-4 px-6 py-4 text-[17px] font-semibold text-ink'>
            {f.q}
            <span
              aria-hidden='true'
              className='flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line font-mono text-cyan transition group-open:rotate-45'
            >
              +
            </span>
          </summary>
          <p className='px-6 pb-6 text-[15px] leading-[1.7] text-muted'>{f.a}</p>
        </details>
      ))}
    </div>
  </div>
);

export default SectionWrapper(Faq, "faq");
