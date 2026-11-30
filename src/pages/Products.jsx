import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageHero from '../components/PageHero.jsx';
import CategoryCard from '../components/CategoryCard.jsx';
import Reveal from '../components/Reveal.jsx';
import Process from '../sections/Process.jsx';
import Brands from '../sections/Brands.jsx';
import CallToAction from '../sections/CallToAction.jsx';
import { categories } from '../data/site.js';
import usePageTitle from '../usePageTitle.js';
import './Pages.css';

export default function Products() {
  usePageTitle('Products');
  return (
    <>
      <PageHero
        eyebrow="Our Product Categories"
        title="Complete solutions for every building need."
        intro="Quality building materials from trusted brands, all from one supplier."
        image="/images/hero-stone-bath.jpg"
        crumbs={[{ label: 'Products' }]}
      >
        <Link to="/contact?type=quote" className="btn btn--primary">
          Request a Quote <ArrowRight size={16} />
        </Link>
      </PageHero>

      <section className="section catalogue">
        <div className="container">
          <div className="section-head">
            <Reveal>
              <span className="eyebrow">Catalogue</span>
              <h2 className="section-head__title">
                Browse by <span className="accent">category</span>
              </h2>
              <p className="section-head__intro">
                Choose a category to learn more, then ask our team for the current range, sizes,
                colours and prices.
              </p>
            </Reveal>
          </div>

          <ul className="catalogue__grid catalogue__grid--5">
            {categories.map((c, i) => (
              <Reveal as="li" key={c.slug} delay={i * 0.06}>
                <CategoryCard category={c} index={i} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <Process />
      <Brands />
      <CallToAction />
    </>
  );
}
