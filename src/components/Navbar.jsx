import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, Menu, Phone, X } from 'lucide-react';
import Logo from './Logo.jsx';
import { company, navLinks, telHref } from '../data/site.js';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const phone = company.phones[0];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu whenever the page changes.
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''} ${open ? 'nav--open' : ''}`}>
      <div className="container nav__inner">
        <Logo onClick={close} />

        <nav className="nav__links" id="primary-menu" aria-label="Primary">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) => `nav__link ${isActive ? 'is-active' : ''}`}
              onClick={close}
            >
              {link.label}
            </NavLink>
          ))}
          <Link to="/contact?type=quote" className="btn btn--primary nav__cta nav__cta--mobile" onClick={close}>
            Get a Quote <ArrowRight size={16} />
          </Link>
          <a href={telHref(phone)} className="nav__phone nav__phone--mobile" onClick={close}>
            <Phone size={16} /> {phone}
          </a>
        </nav>

        <div className="nav__actions">
          <a href={telHref(phone)} className="nav__phone" aria-label={`Call ${phone}`}>
            <span className="nav__phone-icon"><Phone size={15} /></span>
            <span className="nav__phone-text">{phone}</span>
          </a>
          <Link to="/contact?type=quote" className="btn btn--primary btn--sm nav__cta">
            Get a Quote <ArrowRight size={15} />
          </Link>
          <button
            className="nav__toggle"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="primary-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
          </button>
        </div>
      </div>
    </header>
  );
}
