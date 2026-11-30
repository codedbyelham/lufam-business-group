import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import { sectors } from '../data/site.js';
import './Sectors.css';

/** "Our projects. Our pride." The sectors Lufam supplies (from the flyer). */
export default function Sectors({ showLink = true }) {
  return (
    <section className="section spaces" id="projects">
      <span className="spaces__word outline" aria-hidden="true">Projects</span>
      <div className="container">
        <div className="section-head">
          <Reveal>
            <span className="eyebrow">Our Projects. Our Pride.</span>
            <h2 className="section-head__title">
              Quality materials for <span className="accent">every project</span>
            </h2>
            <p className="section-head__intro">
              Proudly supplying quality materials for residential, commercial and industrial projects.
            </p>
          </Reveal>
          {showLink && (
            <Reveal delay={0.1}>
              <Link to="/projects" className="link-arrow">
                View our projects <ArrowRight size={16} />
              </Link>
            </Reveal>
          )}
        </div>

        <div className="spaces__mosaic">
          {sectors.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.1} className={`space space--${i + 1}`} variant="wipe" from={i % 2 ? 'right' : 'left'}>
              <figure className="space__figure media">
                <img src={s.image} alt={s.alt} loading="lazy" />
                <figcaption className="space__caption">
                  <span className="space__index">{String(i + 1).padStart(2, '0')}</span>
                  <span className="space__label">
                    <strong>{s.title}</strong>
                    <span>{s.text}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
        <p className="spaces__note">Photographs are illustrative.</p>
      </div>
    </section>
  );
}
