import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import './CategoryCard.css';

/** Catalogue card for one product category. */
export default function CategoryCard({ category, index, size = 'lg' }) {
  return (
    <Link to={`/products/${category.slug}`} className={`cat-card cat-card--${size}`}>
      <span className="cat-card__media media">
        <img src={category.image} alt={category.alt} loading="lazy" />
      </span>
      <span className="cat-card__body">
        <span className="cat-card__num">{String(index + 1).padStart(2, '0')}</span>
        <span className="cat-card__title">{category.title}</span>
        {size === 'lg' && <span className="cat-card__text">{category.text}</span>}
        <span className="cat-card__more">
          View category <ArrowUpRight size={16} />
        </span>
      </span>
    </Link>
  );
}
