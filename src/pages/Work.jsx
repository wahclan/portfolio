import { Link } from "react-router-dom";

import PageHeader from "../components/ui/PageHeader";
import CaseStudy from "../components/CaseStudy";
import Projects from "../components/Projects";

const Work = () => (
  <>
    <PageHeader eyebrow='Work' title='Built to perform.' intro='Client sites, web apps and AI experiments.'>
      <Link to='/contact' className='btn-primary mt-8'>
        Start a project
      </Link>
    </PageHeader>
    <CaseStudy />
    <Projects />
  </>
);

export default Work;
