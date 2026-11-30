import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Icon from '../components/Icon.jsx';
import Reveal from '../components/Reveal.jsx';
import { orderSteps } from '../data/site.js';
import './Process.css';

/** How to order: four simple steps from enquiry to delivery. */
export default function Process() {
  return (
    <section className="section process" id="process" aria-labelledby="process-title">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <span className="eyebrow">How to Order</span>
            <h2 id="process-title" className="section-head__title">
              From your list to delivery in <span className="accent">four steps</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Link to="/contact?type=quote" className="btn btn--primary">
              Request a Quote <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>

        <ol className="process__steps">
          {orderSteps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.1} className="step">
              <div className="step__top">
                <span className="step__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <span className="step__icon">
                  <Icon name={s.icon} size={24} />
                </span>
              </div>
              <h3 className="step__title">
                <span className="sr-only">Step {i + 1}: </span>
                {s.title}
              </h3>
              <p className="step__text">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
