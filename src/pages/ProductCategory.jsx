import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Check, Phone } from 'lucide-react';
import PageHero from '../components/PageHero.jsx';
import CategoryCard from '../components/CategoryCard.jsx';
import ProductRange from '../components/ProductRange.jsx';
import Reveal from '../components/Reveal.jsx';
import Brands from '../sections/Brands.jsx';
import CallToAction from '../sections/CallToAction.jsx';
import NotFound from './NotFound.jsx';
import { categories, company, findCategory, telHref } from '../data/site.js';
import usePageTitle from '../usePageTitle.js';
import './Pages.css';

export default function ProductCategory() {
  const { slug } = useParams();
  const category = findCategory(slug);
  usePageTitle(category?.title ?? 'Page not found', category ? `${category.title} from Lufam Business Group PLC. ${category.text}` : undefined);

  if (!category) return <NotFound />;

  const others = categories.filter((c) => c.slug !== slug);
  const quoteLink = `/contact?type=quote&product=${category.slug}`;

  return (
    <>
      <PageHero
        eyebrow="Products"
        title={category.title}
        intro={category.text}
        image={category.heroImage ?? category.image}
        imageAlt={category.heroAlt ?? category.alt}
        crumbs={[{ label: 'Products', to: '/products' }, { label: category.title }]}
      >
        <Link to={quoteLink} className="btn btn--primary">
          Request a Quote <ArrowRight size={16} />
        </Link>
        <a href={telHref(company.phones[0])} className="btn btn--ghost">
          <Phone size={16} /> Call {company.phones[0]}
        </a>
      </PageHero>

      <section className="section category">
        <div className="container category__grid">
          <Reveal className="category__text">
            <span className="eyebrow">{category.title}</span>
            <h2 className="category__title">
              {category.title} for <span className="accent">every project</span>
            </h2>
            <p>
              {category.text} Lufam supplies {category.title} for residential, commercial and
              industrial projects, from trusted brands and at direct factory prices.
            </p>
            <p>
              Contact our team for the current selection, sizes, colours, availability and
              prices.
            </p>
          </Reveal>

          <Reveal className="category__panel" delay={0.1}>
            <h3>Request a quote</h3>
            <p>To get an accurate price quickly, tell us:</p>
            <ul className="category__checks">
              <li><Check size={18} /> The products or types you need</li>
              <li><Check size={18} /> Quantities or sizes</li>
              <li><Check size={18} /> Your delivery location</li>
              <li><Check size={18} /> Any drawing or bill of quantities</li>
            </ul>
            <Link to={quoteLink} className="btn btn--primary">
              Request a Quote <ArrowRight size={16} />
            </Link>
            <p className="category__call">
              Or call{' '}
              {company.phones.map((p, i) => (
                <span key={p}>
                  {i > 0 && ' / '}
                  <a href={telHref(p)}>{p}</a>
                </span>
              ))}
            </p>
          </Reveal>
        </div>
      </section>

      <ProductRange category={category} />

      <section className="section category-others">
        <div className="container">
          <div className="section-head">
            <Reveal>
              <span className="eyebrow">More Products</span>
              <h2 className="section-head__title">Other categories</h2>
            </Reveal>
            <Reveal delay={0.1}>
              <Link to="/products" className="link-arrow">
                All products <ArrowRight size={16} />
              </Link>
            </Reveal>
          </div>
          <ul className="catalogue__grid catalogue__grid--4">
            {others.map((c) => (
              <Reveal as="li" key={c.slug}>
                <CategoryCard category={c} index={categories.indexOf(c)} size="sm" />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <Brands />
      <CallToAction />
    </>
  );
}
