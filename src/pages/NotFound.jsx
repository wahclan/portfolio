import { Link } from "react-router-dom";

import PageHeader from "../components/ui/PageHeader";

const NotFound = () => (
  <PageHeader eyebrow='404' title='Lost in space.' intro="That page doesn't exist, or it drifted off.">
    <div className='mt-8 flex flex-wrap gap-3 pb-24'>
      <Link to='/' className='btn-primary'>
        Back home
      </Link>
      <Link to='/contact' className='btn-ghost'>
        Contact
      </Link>
    </div>
  </PageHeader>
);

export default NotFound;
