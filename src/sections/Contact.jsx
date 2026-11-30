import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowRight, Check, Copy, Mail, MapPin, Phone } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import { categories, company, customerTypes, findCategory, telHref } from '../data/site.js';
import './Contact.css';

/*
 * No backend is connected, so the form does not claim to "send" anything.
 * On submit it opens the visitor's email app with the enquiry addressed to Lufam,
 * and offers a copy button and the phone numbers as alternatives.
 */
const TYPES = [
  { value: 'quote', label: 'Quote request' },
  { value: 'general', label: 'General enquiry' },
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(v, type) {
  const e = {};
  if (!v.name.trim()) e.name = 'Please enter your name.';
  const digits = v.phone.replace(/\D/g, '');
  if (!v.phone.trim()) e.phone = 'Please enter your phone number.';
  else if (digits.length < 9 || /[^\d\s+()-]/.test(v.phone)) e.phone = 'Please enter a valid phone number, e.g. 0911 234567.';
  if (v.email.trim() && !EMAIL_RE.test(v.email.trim())) e.email = 'Please enter a valid email address.';
  if (type === 'quote' && !v.products) e.products = 'Please choose a product category.';
  if (!v.message.trim()) e.message = type === 'quote' ? 'Please describe what you need.' : 'Please enter your message.';
  return e;
}

function buildEmail(v, type) {
  const product = findCategory(v.products)?.title ?? (v.products === 'several' ? 'Several categories' : '');
  const subject = type === 'quote'
    ? `Quote request${product ? `: ${product}` : ''} (${v.name.trim()})`
    : `Website enquiry (${v.name.trim()})`;
  const opt = (label, value) => (value && value.trim() ? `${label}: ${value.trim()}` : null);
  const details = [
    opt('Name', v.name),
    opt('Company', v.company),
    opt('Phone', v.phone),
    opt('Email', v.email),
    opt('I am a', v.customerType),
    type === 'quote' ? opt('Products needed', product) : null,
    type === 'quote' ? opt('Quantities', v.quantities) : null,
    type === 'quote' ? opt('Delivery location', v.delivery) : null,
  ].filter(Boolean);
  const greeting = type === 'quote' ? 'Hello Lufam, I would like a quote.' : 'Hello Lufam,';
  const body = [greeting, '', ...details, '', v.message.trim()].join('\n');
  return { subject, body };
}

const EMPTY = { name: '', company: '', phone: '', email: '', customerType: '', products: '', quantities: '', delivery: '', message: '' };

export default function Contact() {
  const [params] = useSearchParams();
  const [type, setType] = useState(params.get('type') === 'general' ? 'general' : 'quote');
  // A specific product (e.g. from the Sanitary Ware range) pre-fills the message.
  const itemMessage = (item) => (item ? `I'm interested in the ${item.slice(0, 120)}.` : '');
  const [values, setValues] = useState(() => ({
    ...EMPTY,
    products: findCategory(params.get('product')) ? params.get('product') : '',
    message: itemMessage(params.get('item')),
  }));
  const [errors, setErrors] = useState({});
  const [prepared, setPrepared] = useState(null);
  const [copied, setCopied] = useState(false);
  const formRef = useRef(null);

  // Follow links such as /contact?type=quote&product=sanitary-ware while already on the page.
  useEffect(() => {
    const t = params.get('type');
    if (t === 'quote' || t === 'general') setType(t);
    const p = params.get('product');
    if (findCategory(p)) setValues((v) => ({ ...v, products: p }));
    const item = params.get('item');
    if (item) setValues((v) => (v.message ? v : { ...v, message: itemMessage(item) }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params]);

  const set = (field) => (e) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
    if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate(values, type);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      formRef.current?.querySelector(`[name="${first}"]`)?.focus();
      return;
    }
    const mail = buildEmail(values, type);
    setPrepared(mail);
    setCopied(false);
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(mail.subject)}&body=${encodeURIComponent(mail.body)}`;
  };

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(`To: ${company.email}\nSubject: ${prepared.subject}\n\n${prepared.body}`);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const field = (name, label, input, { required = false, hint } = {}) => (
    <label className={`field ${errors[name] ? 'field--invalid' : ''}`}>
      <span>
        {label}
        {required && <em className="field__req" aria-hidden="true"> *</em>}
      </span>
      {input}
      {hint && !errors[name] && <small className="field__hint">{hint}</small>}
      {errors[name] && (
        <em className="field__error" id={`${name}-error`} role="alert">
          {errors[name]}
        </em>
      )}
    </label>
  );

  const attrs = (name, required) => ({
    name,
    value: values[name],
    onChange: set(name),
    'aria-invalid': errors[name] ? 'true' : undefined,
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
    'aria-required': required || undefined,
  });

  const isQuote = type === 'quote';

  return (
    <section className="section contact" id="contact">
      <div className="contact__glow" aria-hidden="true" />
      <div className="container contact__grid">
        <Reveal>
          <span className="eyebrow">Get in Touch</span>
          <h2 className="contact__title">
            Call us today or <span className="accent">send your request.</span>
          </h2>
          <p className="contact__lead">
            Tell us what you need and our team will get back to you with prices and product
            information. For the fastest answer, call us.
          </p>

          <ul className="contact__details">
            {company.phones.map((p) => (
              <li key={p}>
                <span className="contact__icon"><Phone size={18} strokeWidth={1.5} /></span>
                <span><small>Phone</small><a href={telHref(p)}>{p}</a></span>
              </li>
            ))}
            <li>
              <span className="contact__icon"><Mail size={18} strokeWidth={1.5} /></span>
              <span><small>Email</small><a href={`mailto:${company.email}`}>{company.email}</a></span>
            </li>
            <li>
              <span className="contact__icon"><MapPin size={18} strokeWidth={1.5} /></span>
              <span><small>Location</small>{company.location}</span>
            </li>
          </ul>
        </Reveal>

        <Reveal delay={0.15}>
          {prepared ? (
            <div className="contact__thanks" role="status">
              <h3>Your message is ready.</h3>
              <p>
                Your email app should now be open with your message to {company.email}. Please
                press <strong>Send</strong> in your email app to send it to our team.
              </p>
              <p>
                Email app didn&rsquo;t open? Copy the message and send it from your email account,
                or call us on{' '}
                {company.phones.map((p, i) => (
                  <span key={p}>
                    {i > 0 && ' or '}
                    <a href={telHref(p)}>{p}</a>
                  </span>
                ))}
                .
              </p>
              <div className="contact__thanks-actions">
                <button type="button" className="btn btn--ghost btn--sm" onClick={copyMessage}>
                  {copied ? <Check size={16} /> : <Copy size={16} />} {copied ? 'Copied' : 'Copy message'}
                </button>
                <button type="button" className="link-arrow" onClick={() => setPrepared(null)}>
                  Edit my message <ArrowRight size={16} />
                </button>
              </div>
            </div>
          ) : (
            <form className="contact__form" onSubmit={handleSubmit} ref={formRef} noValidate>
              <fieldset className="contact__types">
                <legend className="sr-only">Type of enquiry</legend>
                {TYPES.map((t) => (
                  <label key={t.value} className={`type-pill ${type === t.value ? 'is-active' : ''}`}>
                    <input
                      type="radio"
                      name="enquiryType"
                      value={t.value}
                      checked={type === t.value}
                      onChange={() => {
                        setType(t.value);
                        setErrors({});
                      }}
                    />
                    {t.label}
                  </label>
                ))}
              </fieldset>

              <div className="field-row">
                {field('name', 'Full name', <input type="text" autoComplete="name" {...attrs('name', true)} />, { required: true })}
                {field('company', 'Company', <input type="text" autoComplete="organization" {...attrs('company')} />)}
              </div>

              <div className="field-row">
                {field('phone', 'Phone', <input type="tel" autoComplete="tel" inputMode="tel" {...attrs('phone', true)} />, { required: true })}
                {field('email', 'Email', <input type="email" autoComplete="email" {...attrs('email')} />)}
              </div>

              {field(
                'customerType',
                'I am a',
                <select {...attrs('customerType')}>
                  <option value="">Select (optional)</option>
                  {customerTypes.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>,
              )}

              {isQuote && (
                <>
                  <div className="field-row">
                    {field(
                      'products',
                      'Products needed',
                      <select {...attrs('products', true)}>
                        <option value="">Select a category</option>
                        {categories.map((c) => (
                          <option key={c.slug} value={c.slug}>{c.title}</option>
                        ))}
                        <option value="several">Several categories</option>
                      </select>,
                      { required: true },
                    )}
                    {field('quantities', 'Quantities', <input type="text" placeholder="e.g. 250 m², 40 pieces" {...attrs('quantities')} />)}
                  </div>
                  {field('delivery', 'Delivery location', <input type="text" autoComplete="address-level2" {...attrs('delivery')} />)}
                </>
              )}

              {field(
                'message',
                isQuote ? 'What do you need?' : 'Message',
                <textarea rows={4} {...attrs('message', true)} />,
                { required: true, hint: isQuote ? 'Include product types, sizes or colours. Drawings can be attached in your email app.' : undefined },
              )}

              <p className="contact__note">
                Sending opens your email app with this message addressed to {company.email}.
              </p>

              <button type="submit" className="btn btn--primary">
                {isQuote ? 'Prepare My Quote Request' : 'Prepare My Message'} <ArrowRight size={16} />
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
