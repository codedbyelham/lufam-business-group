import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageHero from '../components/PageHero.jsx';
import Sectors from '../sections/Sectors.jsx';
import Promises from '../sections/Promises.jsx';
import Process from '../sections/Process.jsx';
import CallToAction from '../sections/CallToAction.jsx';
import usePageTitle from '../usePageTitle.js';

export default function Projects() {
  usePageTitle('Projects');
  return (
    <>
      <PageHero
        eyebrow="Our Projects. Our Pride."
        title="Supplying projects of every size."
        intro="Proudly supplying quality materials for residential, commercial and industrial projects."
        image="/images/hero-towers.jpg"
        crumbs={[{ label: 'Projects' }]}
      >
        <Link to="/contact?type=quote" className="btn btn--primary">
          Discuss Your Project <ArrowRight size={16} />
        </Link>
      </PageHero>
      <Sectors showLink={false} />
      <Promises />
      <Process />
      <CallToAction />
    </>
  );
}
