import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';
import { company, telHref } from '../data/site.js';
import './QuickActions.css';

/** On phones: a sticky bar with the two main actions, always within reach. */
export default function QuickActions() {
  return (
    <div className="mobile-bar">
      <Link to="/contact?type=quote" className="mobile-bar__btn mobile-bar__btn--quote">
        Get a Quote <ArrowRight size={16} />
      </Link>
      <a href={telHref(company.phones[0])} className="mobile-bar__btn mobile-bar__btn--call">
        <Phone size={17} /> Call Us
      </a>
    </div>
  );
}
