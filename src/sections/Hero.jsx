import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Icon from '../components/Icon.jsx';
import { Link } from 'react-router-dom';
import { company, heroSlides, highlights } from '../data/site.js';
import './Hero.css';

const ease = [0.22, 1, 0.36, 1];
const INTERVAL = 7000;
const pad = (n) => String(n).padStart(2, '0');

export default function Hero() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = heroSlides.length;

  const go = useCallback((dir) => setIndex((i) => (i + dir + count) % count), [count]);

  useEffect(() => {
    if (paused || reduce) return undefined;
    const t = setTimeout(() => go(1), INTERVAL);
    return () => clearTimeout(t);
  }, [index, paused, reduce, go]);

  const slide = heroSlides[index];
  const lastLine = slide.lines.length - 1;

  return (
    <section
      className="hero"
      id="top"
      aria-roledescription="carousel"
      aria-label="Welcome to Lufam"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="hero__media" aria-hidden="true">
        {heroSlides.map((s, i) => (
          <img
            key={s.image}
            src={s.image}
            alt=""
            className={`hero__img ${i === index ? 'is-active' : ''}`}
            style={{ objectPosition: s.position }}
            fetchpriority={i === 0 ? 'high' : 'low'}
            loading={i === 0 ? 'eager' : 'lazy'}
          />
        ))}
        <div className="hero__shade" />
        <div className="hero__blade" />
        <div className="hero__blade hero__blade--line" />
      </div>

      <div className="container hero__inner">
        <motion.span
          className="eyebrow"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease }}
        >
          Lufam Business Group PLC
        </motion.span>

        <AnimatePresence mode="wait">
          <motion.h1
            key={index}
            className="hero__title"
            aria-live="polite"
            initial={reduce ? false : 'hidden'}
            animate="show"
            exit={reduce ? undefined : 'exit'}
          >
            {slide.lines.map((line, i) => (
              <span className="hero__line" key={line}>
                <motion.span
                  className={i === lastLine ? 'accent' : undefined}
                  variants={{
                    hidden: { y: '110%' },
                    show: { y: 0, transition: { duration: 1.05, delay: 0.15 + i * 0.1, ease } },
                    exit: { y: '-110%', transition: { duration: 0.5, delay: i * 0.05, ease } },
                  }}
                >
                  {line}
                </motion.span>{' '}
              </span>
            ))}
          </motion.h1>
        </AnimatePresence>

        <motion.div
          className="hero__body"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.55, ease }}
        >
          <p className="hero__lead">{company.intro}</p>
          <div className="hero__actions">
            <Link to="/contact?type=quote" className="btn btn--primary">
              Get a Free Quote <ArrowRight size={16} />
            </Link>
            <Link to="/products" className="btn btn--ghost">
              View Products
            </Link>
          </div>
        </motion.div>

        <div className="hero__controls">
          <div className="hero__counter">
            <span className="hero__count">
              <strong>{pad(index + 1)}</strong> / {pad(count)}
            </span>
            <div className="hero__dots" role="tablist" aria-label="Choose slide">
              {heroSlides.map((s, i) => (
                <button
                  key={s.image}
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Slide ${i + 1} of ${count}: ${s.caption}`}
                  className={`hero__dot ${i === index ? 'is-active' : ''}`}
                  onClick={() => setIndex(i)}
                >
                  <span
                    className="hero__dot-fill"
                    style={{ animationDuration: `${INTERVAL}ms`, animationPlayState: paused ? 'paused' : 'running' }}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="hero__nav">
            <AnimatePresence mode="wait">
              <motion.span
                key={slide.caption}
                className="hero__caption"
                initial={reduce ? false : { opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.5, ease }}
              >
                {slide.caption}
              </motion.span>
            </AnimatePresence>
            <div className="hero__arrows">
              <button className="icon-btn" aria-label="Previous slide" onClick={() => go(-1)}>
                <ArrowLeft size={18} />
              </button>
              <button className="icon-btn" aria-label="Next slide" onClick={() => go(1)}>
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="hero__strip">
        <h2 className="sr-only">What Lufam offers</h2>
        <ul className="container hero__strip-list">
          {highlights.map((h) => (
            <li key={h.title} className="hero__strip-item">
              <span className="hero__strip-icon">
                <Icon name={h.icon} size={21} />
              </span>
              <span>
                <strong>{h.title}</strong>
                {h.sub}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
