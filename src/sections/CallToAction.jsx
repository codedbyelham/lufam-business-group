import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import { company, telHref } from '../data/site.js';
import './CallToAction.css';

export default function CallToAction() {
  return (
    <section className="cta" aria-labelledby="cta-title">
      <div className="cta__media media" aria-hidden="true">
        <img src="/images/cta-towers.jpg" alt="" loading="lazy" />
      </div>
      <div className="cta__blade" aria-hidden="true" />
      <div className="cta__blade cta__blade--thin" aria-hidden="true" />

      <div className="container cta__inner">
        <Reveal className="cta__content">
          <span className="eyebrow">Call Us Today</span>
          <h2 id="cta-title" className="cta__title">
            Let&rsquo;s build a stronger future, <span className="accent">together.</span>
          </h2>
          <p>
            Call{' '}
            {company.phones.map((p, i) => (
              <span key={p}>
                {i > 0 && ' or '}
                <a href={telHref(p)} className="cta__phone">{p}</a>
              </span>
            ))}
            , or send us your request online.
          </p>
        </Reveal>
        <Reveal delay={0.15} className="cta__actions">
          <Link to="/contact?type=quote" className="btn btn--primary cta__btn">
            Request a Quote <ArrowRight size={16} />
          </Link>
          <a href={telHref(company.phones[0])} className="btn btn--ghost cta__btn">
            <Phone size={16} /> Call Now
          </a>
        </Reveal>
      </div>
    </section>
  );
}
