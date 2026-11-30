import Reveal from '../components/Reveal.jsx';
import { brands } from '../data/site.js';
import './Brands.css';

/** "Our trusted brands" from the Lufam flyer, shown as names (brand logos are not reproduced). */
export default function Brands() {
  return (
    <section className="section brands" id="brands">
      <div className="container">
        <div className="brands__head">
          <Reveal>
            <span className="eyebrow">Our Trusted Brands</span>
            <h2 className="brands__title">
              A wide range of <span className="accent">trusted brands</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="brands__intro">
              We work with established manufacturers, so you can choose with confidence.
            </p>
          </Reveal>
        </div>

        <Reveal>
          <ul className="brands__list" aria-label="Brands we supply">
            {brands.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
