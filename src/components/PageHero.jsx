import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import './PageHero.css';

const ease = [0.22, 1, 0.36, 1];

/** Banner at the top of inner pages: photo, breadcrumb, title and short introduction. */
export default function PageHero({ eyebrow, title, intro, image, imageAlt = '', crumbs = [], children }) {
  const reduce = useReducedMotion();
  const fade = (delay) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease },
  });

  return (
    <section className="page-hero">
      <div className="page-hero__media" aria-hidden={imageAlt ? undefined : 'true'}>
        <img src={image} alt={imageAlt} fetchpriority="high" />
        <div className="page-hero__shade" />
        <div className="page-hero__blade" />
      </div>

      <div className="container page-hero__inner">
        <nav aria-label="Breadcrumb">
          <ol className="page-hero__crumbs">
            <li><Link to="/">Home</Link></li>
            {crumbs.map((c) => (
              <li key={c.label}>
                <ChevronRight size={14} aria-hidden="true" />
                {c.to ? <Link to={c.to}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
              </li>
            ))}
          </ol>
        </nav>

        <motion.span className="eyebrow" {...fade(0.05)}>{eyebrow}</motion.span>
        <motion.h1 className="page-hero__title" {...fade(0.15)}>{title}</motion.h1>
        {intro && <motion.p className="page-hero__intro" {...fade(0.3)}>{intro}</motion.p>}
        {children && <motion.div className="page-hero__actions" {...fade(0.4)}>{children}</motion.div>}
      </div>
    </section>
  );
}
