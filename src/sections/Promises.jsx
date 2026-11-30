import Icon from '../components/Icon.jsx';
import { promises } from '../data/site.js';
import './Promises.css';

/** Brand promise band from the Lufam flyer. */
export default function Promises() {
  return (
    <section className="promises" aria-label="Our promise">
      <ul className="container promises__list">
        {promises.map((p) => (
          <li key={p.title} className="promise">
            <span className="promise__icon">
              <Icon name={p.icon} size={24} />
            </span>
            <span>
              <strong>{p.title}</strong>
              <span>{p.sub}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
