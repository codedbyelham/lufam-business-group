import { categories } from '../data/site.js';
import './Marquee.css';

/** Slowly drifting band of the product categories: a quiet transition below the hero. */
export default function Marquee() {
  const items = categories.map((c) => c.title);
  const row = (hidden) => (
    <ul className="marquee__row" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <li key={t}>
          {t}
          <span className="marquee__slash" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );

  return (
    <div className="marquee" role="region" aria-label="Product categories">
      <div className="marquee__track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
