import { Link } from 'react-router-dom';
import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react';
import Logo, { LogoMark } from './Logo.jsx';
import { categories, company, navLinks, telHref } from '../data/site.js';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__blade" aria-hidden="true" />
      <LogoMark className="footer__mark" tone="green" />
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Logo size="lg" />
            <p className="footer__tagline">{company.tagline}</p>
            <p>{company.intro}</p>
          </div>

          <nav className="footer__col" aria-label="Footer">
            <h2>Quick Links</h2>
            {navLinks.map((l) => (
              <Link key={l.to} to={l.to}>{l.label}</Link>
            ))}
          </nav>

          <div className="footer__col">
            <h2>Products</h2>
            {categories.map((c) => (
              <Link key={c.slug} to={`/products/${c.slug}`}>{c.title}</Link>
            ))}
          </div>

          <div className="footer__col">
            <h2>Contact Us</h2>
            {company.phones.map((p) => (
              <a key={p} href={telHref(p)}><Phone size={15} /> {p}</a>
            ))}
            <a href={`mailto:${company.email}`}><Mail size={15} /> {company.email}</a>
            <span><MapPin size={15} /> {company.location}</span>
          </div>
        </div>

        <div className="footer__bottom">
          <span>&copy; {new Date().getFullYear()} {company.name}. All rights reserved.</span>
          <button type="button" className="footer__top-link" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            Back to top <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
