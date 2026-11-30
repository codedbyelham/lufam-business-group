import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import usePageTitle from '../usePageTitle.js';
import './Pages.css';

export default function NotFound() {
  usePageTitle('Page not found');
  return (
    <section className="section not-found">
      <div className="container not-found__inner">
        <span className="eyebrow">Error 404</span>
        <h1 className="not-found__title">This page could not be found.</h1>
        <p>The page may have moved. Try one of these instead:</p>
        <div className="not-found__actions">
          <Link to="/" className="btn btn--primary">
            Go to Home <ArrowRight size={16} />
          </Link>
          <Link to="/products" className="btn btn--ghost">View Products</Link>
          <Link to="/contact" className="btn btn--ghost">Contact Us</Link>
        </div>
      </div>
    </section>
  );
}
