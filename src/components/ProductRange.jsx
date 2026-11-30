import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Reveal from './Reveal.jsx';
import './ProductRange.css';

const INITIAL_PER_GROUP = 8;

function ProductCard({ product, categorySlug, aspect, compact = false }) {
  const [active, setActive] = useState(0);
  const image = product.images[active];
  // Name used in the quote message; adds the brand when the product name does not already include it.
  const label =
    product.quoteName ??
    (product.brand && !product.name.includes(product.brand) ? `${product.brand} ${product.name}` : product.name);
  const quote = `/contact?type=quote&product=${categorySlug}&item=${encodeURIComponent(label)}`;

  return (
    <article className={`range-card ${compact ? 'range-card--compact' : ''}`}>
      <div className="range-card__media media" style={aspect ? { aspectRatio: aspect } : undefined}>
        <img src={image.src} alt={image.alt} loading="lazy" style={image.position ? { objectPosition: image.position } : undefined} />
        {product.brand && <span className="range-card__brand">{product.brand}</span>}
      </div>

      {product.images.length > 1 && (
        <div className="range-card__thumbs" role="group" aria-label={`${product.name} photos`}>
          {product.images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              className={`range-card__thumb ${i === active ? 'is-active' : ''}`}
              aria-label={`Show photo ${i + 1}: ${img.alt}`}
              aria-pressed={i === active}
              onClick={() => setActive(i)}
            >
              <img src={img.src} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      )}

      <div className="range-card__body">
        <h3 className="range-card__title">{product.name}</h3>
        <p className="range-card__text">{product.text}</p>
        <Link to={quote} className="btn btn--primary btn--sm range-card__btn">
          Ask for a Quote <ArrowRight size={15} />
        </Link>
      </div>
    </article>
  );
}

/** A large catalogue (e.g. tiles): filter by group, compact cards, "show all" per group. */
function GroupedRange({ category }) {
  const [filter, setFilter] = useState('all');
  const [expanded, setExpanded] = useState({});
  const groups = category.groups
    .map((g) => ({ ...g, items: category.products.filter((p) => p.group === g.id) }))
    .filter((g) => g.items.length);
  const visible = filter === 'all' ? groups : groups.filter((g) => g.id === filter);
  const filters = [
    { id: 'all', title: 'All', count: category.products.length },
    ...groups.map((g) => ({ id: g.id, title: g.title, count: g.items.length })),
  ];

  return (
    <>
      <div className="range__filters" role="group" aria-label="Filter products">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            className={`type-pill ${filter === f.id ? 'is-active' : ''}`}
            aria-pressed={filter === f.id}
            onClick={() => setFilter(f.id)}
          >
            {f.title} <span className="range__count">{f.count}</span>
          </button>
        ))}
      </div>

      {visible.map((g) => {
        const showAll = expanded[g.id] || filter === g.id;
        const items = showAll ? g.items : g.items.slice(0, INITIAL_PER_GROUP);
        return (
          <div key={g.id} className="range__group">
            <div className="range__group-head">
              <h3 className="range__group-title">{g.title}</h3>
              <span className="range__group-meta">
                {g.size} · {g.items.length} designs
              </span>
            </div>
            <ul className="range__grid range__grid--compact">
              {items.map((p) => (
                <li key={p.id}>
                  <ProductCard product={p} categorySlug={category.slug} aspect={g.aspect} compact />
                </li>
              ))}
            </ul>
            {!showAll && g.items.length > INITIAL_PER_GROUP && (
              <button
                type="button"
                className="btn btn--ghost range__more"
                onClick={() => setExpanded((e) => ({ ...e, [g.id]: true }))}
              >
                Show all {g.items.length} {g.title.toLowerCase()}
              </button>
            )}
          </div>
        );
      })}
    </>
  );
}

/** Product range for a category, built from Lufam's product photos. */
export default function ProductRange({ category }) {
  if (!category.products?.length) return null;
  return (
    <section className="section range" id="range" aria-labelledby="range-title">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <span className="eyebrow">Our Range</span>
            <h2 id="range-title" className="section-head__title">
              Featured <span className="accent">{category.title}</span>
            </h2>
            <p className="section-head__intro">
              A selection of what we supply. Contact us for the full range, sizes and prices.
            </p>
          </Reveal>
        </div>

        {category.groups ? (
          <GroupedRange category={category} />
        ) : (
          <ul className="range__grid">
            {category.products.map((p, i) => (
              <Reveal as="li" key={p.id} delay={i * 0.08}>
                <ProductCard product={p} categorySlug={category.slug} aspect={category.rangeAspect} />
              </Reveal>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
