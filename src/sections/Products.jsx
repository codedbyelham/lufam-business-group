import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import { categories } from '../data/site.js';
import './Products.css';

export default function Products() {
  return (
    <section className="section products" id="products">
      <div className="products__glow" aria-hidden="true" />
      <div className="container products__grid">
        <Reveal className="products__intro">
          <span className="eyebrow">Our Product Categories</span>
          <h2 className="products__title">
            Complete solutions for every <span className="accent">building need</span>
          </h2>
          <p className="products__text">
            From plumbing to the final coat of paint, find quality materials for every stage of
            your project.
          </p>
          <Link to="/products" className="link-arrow">
            View all products <ArrowRight size={16} />
          </Link>
          <span className="products__count" aria-hidden="true">
            <strong>{String(categories.length).padStart(2, '0')}</strong>
            Product categories
          </span>
        </Reveal>

        <div className="products__rail">
          {categories.map((c, i) => (
            <Reveal key={c.slug} delay={0.1 + i * 0.09} className="product" variant="wipe" from="bottom">
              <Link to={`/products/${c.slug}`} className="product__link">
                <span className="product__media media">
                  <img src={c.image} alt={c.alt} loading="lazy" />
                </span>
                <span className="product__num">{String(i + 1).padStart(2, '0')}</span>
                <span className="product__body">
                  <span className="product__title">{c.title}</span>
                  <span className="product__text">{c.text}</span>
                </span>
                <span className="product__arrow" aria-hidden="true">
                  <ArrowUpRight size={18} />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
