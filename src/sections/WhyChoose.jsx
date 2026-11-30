import Icon from '../components/Icon.jsx';
import Reveal from '../components/Reveal.jsx';
import { reasons } from '../data/site.js';
import './WhyChoose.css';

/** "Why choose us?" points from the Lufam flyer. */
export default function WhyChoose() {
  return (
    <section className="section services" id="why-lufam">
      <div className="services__lines" aria-hidden="true" />
      <div className="services__sweep" aria-hidden="true" />
      <div className="container">
        <div className="services__head">
          <Reveal>
            <span className="eyebrow">Why Choose Us</span>
            <h2 className="services__title">
              Quality you can trust, <span className="accent">value you deserve</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="services__intro">
              Builders, contractors and homeowners rely on Lufam for the right materials, at the
              right price, delivered on time.
            </p>
          </Reveal>
        </div>

        <ul className="services__grid">
          {reasons.map((r, i) => (
            <Reveal as="li" key={r.title} delay={i * 0.08} className="service">
              <span className="service__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <span className="service__icon">
                <Icon name={r.icon} size={28} />
              </span>
              <h3 className="service__title">{r.title}</h3>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
