import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import { SectionWrapper } from "../hoc";
import { addons, money } from "../constants/offer";
import { fadeIn } from "../utils/motion";
import PageHeader from "../components/ui/PageHeader";
import SectionHeading from "../components/ui/SectionHeading";
import PackageCards, { quoteLink } from "../components/offer/PackageCards";
import CarePlans from "../components/offer/CarePlans";
import Process from "../components/Process";
import Faq from "../components/Faq";

const PackagesSection = SectionWrapper(() => <PackageCards />, "packages", { tight: true });

const CareSection = SectionWrapper(() => (
  <>
    <SectionHeading label='Monthly care' title='Keep it fast, secure and up to date' intro='Optional. Add one to any package, cancel any time.' />
    <div className='mt-10'>
      <CarePlans />
    </div>
  </>
), "care");

const AddonsSection = SectionWrapper(() => (
  <div className='grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center'>
    <SectionHeading label='Add-ons' title='Extras when you need them' />
    <motion.ul variants={fadeIn()} className='card divide-y divide-line'>
      {addons.map((a) => (
        <li key={a.id} className='flex items-center justify-between px-6 py-4'>
          <span className='text-ink'>{a.name}</span>
          <span className='price text-muted'>
            +{money(a.price)}
            {a.per ? ` / ${a.per}` : ""}
          </span>
        </li>
      ))}
    </motion.ul>
  </div>
), "addons", { tight: true });

const Cta = SectionWrapper(() => (
  <motion.div variants={fadeIn()} className='card flex flex-col items-start justify-between gap-6 p-8 sm:flex-row sm:items-center sm:p-10'>
    <div>
      <h2 className='text-[26px] font-semibold text-ink'>Not sure which fits?</h2>
      <p className='mt-2 text-muted'>Tell me about the project and I'll recommend one.</p>
    </div>
    <div className='flex flex-wrap gap-3'>
      <Link to={quoteLink({ package: "custom" })} className='btn-primary'>
        Get a custom quote
      </Link>
      <Link to='/contact?form=call' className='btn-ghost'>
        Book a free call
      </Link>
    </div>
  </motion.div>
));

const Packages = () => (
  <>
    <PageHeader eyebrow='Packages & pricing' title='Pick a package. Add care if you want it.' intro='One-time build prices in CAD. Every package includes hosting setup, SSL and a mobile-first design.' />
    <PackagesSection />
    <CareSection />
    <AddonsSection />
    <Process />
    <Faq />
    <Cta />
  </>
);

export default Packages;
