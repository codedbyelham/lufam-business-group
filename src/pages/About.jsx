import PageHero from '../components/PageHero.jsx';
import AboutSection from '../sections/About.jsx';
import Promises from '../sections/Promises.jsx';
import WhyChoose from '../sections/WhyChoose.jsx';
import Brands from '../sections/Brands.jsx';
import CallToAction from '../sections/CallToAction.jsx';
import { company } from '../data/site.js';
import usePageTitle from '../usePageTitle.js';

export default function About() {
  usePageTitle('About Us');
  return (
    <>
      <PageHero
        eyebrow="About Lufam"
        title="Building better spaces, together."
        intro={company.intro}
        image="/images/space-residential.jpg"
        crumbs={[{ label: 'About' }]}
      />
      <AboutSection showLink={false} />
      <Promises />
      <WhyChoose />
      <Brands />
      <CallToAction />
    </>
  );
}
