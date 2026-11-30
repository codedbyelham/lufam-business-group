import Hero from '../sections/Hero.jsx';
import Marquee from '../components/Marquee.jsx';
import Products from '../sections/Products.jsx';
import About from '../sections/About.jsx';
import WhyChoose from '../sections/WhyChoose.jsx';
import Process from '../sections/Process.jsx';
import Sectors from '../sections/Sectors.jsx';
import Brands from '../sections/Brands.jsx';
import CallToAction from '../sections/CallToAction.jsx';
import usePageTitle from '../usePageTitle.js';

export default function Home() {
  usePageTitle();
  return (
    <>
      <Hero />
      <Marquee />
      <Products />
      <About />
      <WhyChoose />
      <Process />
      <Sectors />
      <Brands />
      <CallToAction />
    </>
  );
}
