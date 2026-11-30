import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import { LogoMark } from '../components/Logo.jsx';
import { categories } from '../data/site.js';
import './About.css';

/** Company introduction (wording from the Lufam flyer). `showLink` adds a link to the About page. */
export default function About({ showLink = true }) {
  return (
    <section className="about" id="about">
      <div className="about__media">
        <Reveal className="about__frame media" variant="wipe">
          <img
            src="/images/about-stone.jpg"
            alt="Open-plan living space with a stone-clad wall, timber panelling and wooden flooring"
            loading="lazy"
          />
        </Reveal>
        <span className="about__tag">
          <small>One-stop solution</small>
          From foundation to finishing
        </span>
      </div>

      <div className="about__panel">
        <div className="about__glow" aria-hidden="true" />
        <LogoMark className="about__mark" tone="green" />

        <Reveal className="about__content">
          <span className="eyebrow">About Lufam</span>
          <h2 className="about__title">
            Building better spaces, <span className="accent">together</span>
          </h2>
          <p>
            At Lufam Business Group PLC, we provide high-quality building materials, reliable
            products and exceptional service to builders, contractors and homeowners.
          </p>
          <p>From foundation to finishing, we are your one-stop solution for all construction needs.</p>

          <ul className="about__list">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link to={`/products/${c.slug}`}>{c.title}</Link>
              </li>
            ))}
          </ul>

          {showLink ? (
            <Link to="/about" className="btn btn--primary">
              More About Us <ArrowRight size={16} />
            </Link>
          ) : (
            <Link to="/contact" className="btn btn--primary">
              Talk to Our Team <ArrowRight size={16} />
            </Link>
          )}
        </Reveal>
      </div>
    </section>
  );
}
