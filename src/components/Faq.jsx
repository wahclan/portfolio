import { SectionWrapper } from "../hoc";
import { faqs } from "../constants";
import SectionHeading from "./ui/SectionHeading";

const Faq = () => (
  <div className='grid gap-10 lg:grid-cols-[0.8fr_1.2fr]'>
    <SectionHeading label='FAQ' title='Good questions' />
    <div className='divide-y divide-line border-y border-line'>
      {faqs.map((f) => (
        <details key={f.q} className='group'>
          <summary className='flex min-h-[60px] cursor-pointer items-center justify-between gap-4 py-4 text-[17px] font-medium text-ink'>
            {f.q}
            <span aria-hidden='true' className='text-[20px] leading-none text-muted transition group-open:rotate-45'>
              +
            </span>
          </summary>
          <p className='pb-5 pr-8 text-[15px] leading-[1.65] text-muted'>{f.a}</p>
        </details>
      ))}
    </div>
  </div>
);

export default SectionWrapper(Faq, "faq");
